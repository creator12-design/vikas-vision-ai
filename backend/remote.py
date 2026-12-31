import os
import re
import time
from urllib.parse import urlsplit

import httpx

from backend.core import OUT, uid
from backend.schema import Project


def client():
    base = os.environ["WORKER_URL"].rstrip("/")
    if urlsplit(base).scheme != "https" and urlsplit(base).hostname not in (
        "127.0.0.1",
        "localhost",
    ):
        raise ValueError("Remote workers require HTTPS")
    token = os.getenv("WORKER_TOKEN")
    if not token:
        raise ValueError("Configure WORKER_TOKEN")
    return httpx.Client(
        base_url=base + "/api/",
        headers={"Authorization": "Bearer " + token},
        timeout=180,
    )


def transfer(p, mapper):
    p.photos = {i: mapper(photo) for i, photo in p.photos.items()}
    for k in ("image", "video", "music", "effect", "overlay"):
        if getattr(p, k):
            setattr(p, k, mapper(getattr(p, k)))
    for scene in p.scenes:
        if scene.source:
            scene.source = mapper(scene.source)


def relay(kind, p, progress):
    lookup = {}
    with client() as c:

        def post(route, **kwargs):
            import time

            for _ in range(4):
                response = c.post(route, **kwargs)
                if response.status_code != 429:
                    return response.raise_for_status().json()
                time.sleep(
                    min(61, max(1, int(response.headers.get("Retry-After", "60"))))
                )
                if "files" in kwargs:
                    kwargs["files"]["file"][1].seek(0)
            raise ValueError("Worker busy. Try again later.")

        def upload(name):
            with (OUT / name).open("rb") as f:
                remote = post("upload", files={"file": (name, f)})["file"]
            lookup[remote] = name
            return remote

        def fetch(name):
            if name in lookup:
                return lookup[name]
            if not re.fullmatch(r"[a-f0-9]{32}\.(wav|mp4|png|srt|mp3)", name):
                raise ValueError("Invalid remote asset")
            local = uid() + "." + name.split(".")[1]
            with c.stream("GET", "download/" + name) as response:
                response.raise_for_status()
                with (OUT / local).open("wb") as f:
                    for block in response.iter_bytes():
                        if f.tell() + len(block) > 2**31:
                            raise ValueError("Remote file exceeds 2 GiB")
                        f.write(block)
            lookup[name] = local
            return local

        progress(0, "Sending inputs to configured GPU worker")
        if kind == "photo-video":
            from backend.albums import files

            photos = files(p.album)
            previous = None
            for i in range(0, len(photos), 256):
                batch = [upload(name) for name in photos[i : i + 256]]
                previous = post(
                    "photo-batches", json={"previous": previous, "files": batch}
                )["album"]
                progress(0, f"Sent {min(i + 256, len(photos))}/{len(photos)} photos")
            p = p.model_copy(update={"album": previous})
        else:
            transfer(p, upload)
        key = post(kind, json=p.model_dump())["job_id"]
        if not re.fullmatch("[a-f0-9]{32}", key):
            raise ValueError("Invalid remote job")
        progress(0, "Remote job " + key)
        while True:
            row = c.get("status/" + key).raise_for_status().json()
            if row["state"] == "done":
                break
            if row["state"] in ("failed", "cancelled"):
                raise ValueError(row["message"])
            progress(row["progress"], "Remote job " + key + " · " + row["message"])
            time.sleep(2)
        result = row["result"]
        if "project" in result:
            project = Project(**result["project"])
            transfer(project, fetch)
            result["project"] = project.model_dump()
        for field in ("file", "srt"):
            if field in result:
                result[field] = fetch(result[field])
        return result
