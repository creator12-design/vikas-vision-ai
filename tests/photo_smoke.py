"""Exercise the actual media path with inference test doubles. No weight downloads."""

import os
import tempfile
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

with tempfile.TemporaryDirectory() as td:
    os.environ.update(VISION_DATA=td, WORKER_URL="", HF_HUB_OFFLINE="1")
    from backend import albums
    from backend.core import OUT, uid
    from backend.worker import execute
    from PIL import Image
    import cv2
    import numpy as np

    name = uid() + ".png"
    Image.new("RGB", (240, 240), "red").save(OUT / name)
    key = albums.append(albums.Batch(files=[name]))
    request = albums.PhotoJob(
        album=key, prompt="Tara: Hello there!\nRavi: नमस्ते!", consent=True, ratio="1:1"
    )

    def vision(task, image=None):
        return (
            "red"
            if image is not None
            else '{"photo":1,"movement":"wave","expression":"happy","camera":"close","voice":"en-f"}'
        )

    calls = []

    def pipeline(**kwargs):
        assert kwargs["image"].getpixel((0, 0)) == (255, 0, 0)
        n = kwargs["num_frames"]
        calls.append(n)
        frame = np.asarray(kwargs["image"], dtype=np.float32) / 255
        return SimpleNamespace(frames=[[frame] * n])

    with (
        patch("ai_engine.wan.check_device", return_value=True),
        patch("ai_engine.photo_video.Vision", return_value=vision),
        patch("ai_engine.wan.load_photo_pipeline", return_value=pipeline),
    ):
        temp = OUT / "work"
        temp.mkdir()
        result = execute("photo-video", request, temp, print)
    assert len(calls) == 2
    captions = (OUT / result["srt"]).read_text(encoding="utf8")
    assert "Hello there!" in captions and "नमस्ते!" in captions
    cap = cv2.VideoCapture(str(OUT / result["file"]))
    assert cap.isOpened() and cap.get(cv2.CAP_PROP_FRAME_COUNT) >= 96
    cap.release()
    print(
        "Passed photo routing, bilingual Piper, captions and MP4 with inference doubles."
    )
