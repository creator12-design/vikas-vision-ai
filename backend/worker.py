import gc
import json
import logging
import os
import sys
import tempfile
from pathlib import Path

from backend.core import OUT, db, job
from backend.schema import Project, Scene
from backend.albums import PhotoJob


def execute(kind, p, tmp, progress):
    if kind == "photo-video":
        if os.getenv("WORKER_URL"):
            from backend.remote import relay

            return relay(kind, p, progress)
        from ai_engine.photo_video import create

        return create(p, tmp, progress)
    if p.model == "cartoon" and kind in ("generate", "generate-script", "render"):
        from cartoon.engine import generate, plan
        from video_engine.render import render

        if p.enhance and kind != "render":
            from ai_engine.story import story

            p = story(p)
        plan(p)
        if kind == "generate-script":
            return {"project": p.model_dump()}
        generate(p, tmp, progress)
        return dict(project=p.model_dump(), **render(p, tmp, progress))
    if os.getenv("WORKER_URL") and kind != "render":
        from backend.remote import relay

        return relay(kind, p, progress)
    if (
        kind in ("generate", "image-to-video", "edit-video")
        and p.model in ("wan", "vace")
        and (p.enhance or not p.scenes or any(not s.source for s in p.scenes))
    ):
        from ai_engine.wan import check_device

        progress(0, "Checking local video hardware")
        check_device()
    if (
        kind == "generate-script"
        or p.enhance
        and kind not in ("render", "generate-voice")
    ):
        from ai_engine.story import story

        progress(1, "Planning scenes with Qwen")
        p = story(p)
        if kind == "generate-script":
            return {"project": p.model_dump()}
    if kind == "generate-voice":
        from audio_engine.voice import narrate

        return {"file": narrate(p)}
    if p.auto_timing:
        from cartoon.plan import plan
        from cartoon.timing import set_timing
        from audio_engine.voice import synth

        if not p.scenes:
            plan(p)
        lengths = {}
        for i, scene in enumerate(p.scenes):
            for j, line in enumerate(scene.dialogue):
                lengths[i, j] = synth(line, tmp / f"speech{i}_{j}.wav")
                if sum(lengths.values()) > 300:
                    raise ValueError(
                        "Speech exceeds five minutes. Split the script into separate videos."
                    )
        set_timing(p, lengths)
    elif not p.scenes:
        remaining = p.seconds
        while remaining:
            p.scenes.append(Scene(prompt=p.prompt, seconds=min(60, remaining)))
            remaining -= p.scenes[-1].seconds
    if kind != "render":
        from ai_engine.wan import generate

        generate(p, tmp, progress)
        gc.collect()
        if "torch" in sys.modules:
            sys.modules["torch"].cuda.empty_cache()
    from video_engine.render import render

    return dict(project=p.model_dump(), **render(p, tmp, progress))


def main(key):
    def progress(n, msg):
        db(
            "UPDATE jobs SET progress=?,message=? WHERE id=? AND state='running'",
            int(n),
            msg,
            key,
        )

    try:
        row = job(key)
        with tempfile.TemporaryDirectory(dir=OUT) as folder:
            result = execute(
                row["kind"],
                (PhotoJob if row["kind"] == "photo-video" else Project)(
                    **row["request"]
                ),
                Path(folder),
                progress,
            )
        db(
            "UPDATE jobs SET state='done',progress=100,message='Ready',result=? WHERE id=? AND state='running'",
            json.dumps(result),
            key,
        )
    except Exception as exc:
        logging.exception("Job failed %s", key)
        message = str(exc)[:600]
        for name in ("VISION_TOKEN", "WORKER_TOKEN", "HF_TOKEN"):
            if os.getenv(name):
                message = message.replace(os.environ[name], "[private]")
        db(
            "UPDATE jobs SET state='failed',message=? WHERE id=? AND state='running'",
            message,
            key,
        )


if __name__ == "__main__":
    main(sys.argv[1])
