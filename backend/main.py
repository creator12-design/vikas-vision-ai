import asyncio
import hmac
import json
import logging
import os
import subprocess
import sys
import time
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from urllib.parse import urlsplit

import psutil
from fastapi import BackgroundTasks, FastAPI, HTTPException, Request, UploadFile
from fastapi.responses import FileResponse, JSONResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from starlette.middleware.trustedhost import TrustedHostMiddleware

from backend.core import MODELS, OUT, ROOT, db, hardware, job, uid
from backend.schema import Project
from backend import albums

app = FastAPI(title="Vikas Vision AI")
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=os.getenv("VISION_HOSTS", "localhost,127.0.0.1,testserver").split(
        ","
    ),
)
app.get("/api/hardware")(hardware)


@app.get("/api/models")
def models():
    return MODELS


@app.get("/api/projects")
def projects():
    return db("SELECT * FROM jobs ORDER BY rowid DESC LIMIT 100")


async def queue():
    while True:
        pending = db("SELECT id FROM jobs WHERE state='queued' ORDER BY rowid LIMIT 1")
        if not pending:
            await asyncio.sleep(0.4)
            continue
        key = pending[0]["id"]
        db(
            "UPDATE jobs SET state='running',message='Starting' WHERE id=? AND state='queued'",
            key,
        )
        if job(key)["state"] != "running":
            continue
        proc = None
        try:
            proc = subprocess.Popen(
                [sys.executable, "-m", "backend.worker", key], cwd=ROOT
            )
            while proc.poll() is None and job(key)["state"] == "running":
                await asyncio.sleep(0.35)
            if proc.poll() is None and job(key)["state"] != "cancelled":
                await asyncio.to_thread(proc.wait, 5)
        except Exception:
            logging.exception("Worker failure")
        finally:
            if proc and proc.poll() is None:
                try:
                    parent = psutil.Process(proc.pid)
                    for child in parent.children(recursive=True):
                        child.kill()
                    parent.kill()
                except psutil.NoSuchProcess:
                    pass
                proc.wait(timeout=5)
            db(
                "UPDATE jobs SET state='failed',message='Worker exited unexpectedly. Check memory and server logs.' WHERE id=? AND state='running'",
                key,
            )


@asynccontextmanager
async def lifespan(app):
    db(
        "UPDATE jobs SET state='failed',message='Server interrupted' WHERE state='running'"
    )
    task = asyncio.create_task(queue())
    yield
    task.cancel()
    await asyncio.gather(task, return_exceptions=True)


app.router.lifespan_context = lifespan
hits = defaultdict(deque)


@app.middleware("http")
async def protect(request: Request, call_next):
    token = os.getenv("VISION_TOKEN")
    origin = request.headers.get("origin")
    if token and not hmac.compare_digest(
        request.headers.get("authorization", ""), "Bearer " + token
    ):
        return JSONResponse({"detail": "Authentication required"}, 401)
    if origin and urlsplit(origin).netloc != request.headers.get("host"):
        return JSONResponse({"detail": "Cross-origin request blocked"}, 403)
    if request.method != "GET":
        bucket = hits[request.client.host]
        now = time.monotonic()
        while bucket and bucket[0] < now - 60:
            bucket.popleft()
        if len(bucket) >= 90:
            return JSONResponse(
                {"detail": "Please slow down"},
                429,
                headers={"Retry-After": str(max(1, int(61 - now + bucket[0])))},
            )
        bucket.append(now)
        limit = (100 if request.url.path == "/api/upload" else 1) * 1024**2
        size = request.headers.get("content-length", "")
        if not size.isdigit() or int(size) > limit:
            return JSONResponse({"detail": "Missing length or upload too large"}, 413)
    return await call_next(request)


@app.get("/api/status/{job_id}")
def status(job_id: str):
    row = job(job_id)
    if not row:
        raise HTTPException(404, "Unknown job")
    return row


@app.get("/api/events/{job_id}")
async def events(job_id: str):
    status(job_id)

    async def stream():
        last = None
        while True:
            row = job(job_id)
            if row != last:
                yield "data: " + json.dumps(row) + "\n\n"
                last = row
            if row["state"] not in ("queued", "running"):
                break
            await asyncio.sleep(0.5)

    return StreamingResponse(stream(), media_type="text/event-stream")


def remote_cancel(key):
    from backend.remote import client

    try:
        with client() as c:
            c.post("cancel", json={"job_id": key}, timeout=10).raise_for_status()
    except Exception:
        logging.exception("Could not stop upstream job %s", key)


@app.post("/api/cancel")
def cancel(payload: dict, background: BackgroundTasks):
    key = str(payload.get("job_id"))
    row = status(key)
    if (
        os.getenv("WORKER_URL")
        and row["state"] == "running"
        and row["message"].startswith("Remote job ")
    ):
        background.add_task(remote_cancel, row["message"].split()[2])
    db(
        "UPDATE jobs SET state='cancelled',message='Stopped' WHERE id=? AND state IN ('queued','running')",
        key,
    )
    return status(key)


@app.get("/api/download/{video_id}")
def download(video_id: str):
    import re

    if (
        not re.fullmatch(r"[a-f0-9]{32}\.(mp4|png|wav|mp3|srt)", video_id)
        or not (OUT / video_id).is_file()
    ):
        raise HTTPException(404, "Media unavailable")
    return FileResponse(OUT / video_id)


@app.put("/api/draft")
def save(p: Project):
    db("INSERT OR REPLACE INTO drafts VALUES('current',?)", p.model_dump_json())
    return {"saved": True}


@app.get("/api/draft")
def draft():
    rows = db("SELECT data FROM drafts WHERE id='current'")
    return json.loads(rows[0]["data"]) if rows else Project(model="cartoon")


def endpoint(kind):
    def submit(p: Project):
        if not p.consent:
            raise HTTPException(422, "Confirm rights and consent first")
        if (
            kind == "generate-script"
            or p.enhance
            and kind not in ("render", "generate-voice")
        ) and not p.prompt.strip():
            raise HTTPException(422, "Enter a story idea")
        if kind == "generate" and p.model == "wan" and (p.image or p.video):
            raise HTTPException(422, "Choose VACE to use reference inputs")
        for asset, ext in p.assets():
            if asset.split(".")[1] not in ext.split() or not (OUT / asset).is_file():
                raise HTTPException(422, "Invalid media for this track")
        if (
            kind == "image-to-video"
            and not p.image
            or kind == "edit-video"
            and not p.video
        ):
            raise HTTPException(422, "Upload source media first")
        if kind in ("image-to-video", "edit-video"):
            p.model = "vace"
        if kind == "generate" and p.model == "vace" and not (p.image or p.video):
            raise HTTPException(422, "VACE needs a reference or video")
        if kind == "render" and (not p.scenes or any(not s.source for s in p.scenes)):
            raise HTTPException(422, "Each scene needs a source for export")
        if kind != "render" and not (p.prompt.strip() or p.scenes):
            raise HTTPException(422, "Describe your scene")
        key = uid()
        db(
            "INSERT INTO jobs(id,kind,request,state) VALUES(?,?,?,'queued')",
            key,
            kind,
            p.model_dump_json(),
        )
        return {"job_id": key}

    return submit


for kind in (
    "generate",
    "image-to-video",
    "edit-video",
    "generate-script",
    "generate-voice",
    "render",
):
    app.post("/api/" + kind, status_code=202, name=kind)(endpoint(kind))


@app.get("/api/photo-support")
def photo_support():
    return albums.availability()


@app.post("/api/photo-batches")
def add_photos(batch: albums.Batch):
    try:
        return {"album": albums.append(batch)}
    except ValueError as exc:
        raise HTTPException(422, str(exc))


@app.get("/api/photo-batches/{album}")
def get_photos(album: str):
    try:
        return {"files": albums.files(album)}
    except ValueError as exc:
        raise HTTPException(404, str(exc))


@app.post("/api/photo-video", status_code=202)
def photo_video(p: albums.PhotoJob):
    try:
        albums.files(p.album)
    except ValueError as exc:
        raise HTTPException(422, str(exc))
    support = albums.availability()
    if not support["ready"]:
        raise HTTPException(503, "AI rendering needs " + ", ".join(support["missing"]))
    if p.lipsync and not support["lip"]:
        raise HTTPException(503, "Lip-sync is not installed on the rendering machine.")
    key = uid()
    db(
        "INSERT INTO jobs(id,kind,request,state) VALUES(?,?,?,'queued')",
        key,
        "photo-video",
        p.model_dump_json(),
    )
    return {"job_id": key}


@app.post("/api/upload")
def upload(file: UploadFile):
    import shutil
    import tempfile

    import cv2
    from PIL import Image, ImageOps

    from video_engine.media import ff

    with tempfile.TemporaryDirectory(dir=OUT) as folder:
        from pathlib import Path

        raw = Path(folder) / "input"
        with raw.open("wb") as dst:
            shutil.copyfileobj(file.file, dst)
        with raw.open("rb") as stream:
            head = stream.read(16)
        key = uid()
        try:
            if head.startswith((b"\x89PNG", b"\xff\xd8")) or head[8:12] == b"WEBP":
                with Image.open(raw) as img:
                    if img.width * img.height > 20000000:
                        raise ValueError()
                    key += ".png"
                    ImageOps.exif_transpose(img).convert("RGBA").save(OUT / key)
            elif head[4:8] == b"ftyp":
                cap = cv2.VideoCapture(str(raw))
                valid = (
                    cap.isOpened()
                    and cap.get(3) * cap.get(4) <= 9000000
                    and cap.read()[0]
                )
                cap.release()
                if not valid:
                    raise ValueError()
                key += ".mp4"
                ff(
                    "-f",
                    "mov",
                    "-i",
                    raw,
                    "-t",
                    300,
                    "-map",
                    "0:v:0",
                    "-map",
                    "0:a:0?",
                    "-c",
                    "copy",
                    OUT / key,
                )
            elif head[8:12] == b"WAVE" or head.startswith((b"ID3", b"\xff")):
                key += ".wav"
                ff(
                    "-f",
                    "wav" if head[8:12] == b"WAVE" else "mp3",
                    "-i",
                    raw,
                    "-vn",
                    "-ac",
                    2,
                    "-ar",
                    44100,
                    "-t",
                    300,
                    OUT / key,
                )
            else:
                raise ValueError()
        except Exception:
            raise HTTPException(
                422,
                "Choose a valid PNG, JPEG, WebP, MP4, WAV or MP3 within size limits",
            )
    return {"file": key}


if (ROOT / "frontend/dist").exists():
    app.mount("/", StaticFiles(directory=ROOT / "frontend/dist", html=True))
