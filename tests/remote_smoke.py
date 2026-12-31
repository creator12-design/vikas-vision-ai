"""Exercise the worker protocol with a real in-process FastAPI server and Piper."""

import os
import tempfile
from unittest.mock import patch

folder = tempfile.TemporaryDirectory()
os.environ.update(VISION_DATA=folder.name, WORKER_URL="", VISION_TOKEN="")
from fastapi.testclient import TestClient
from PIL import Image

from backend.core import OUT, uid
from backend.main import app
from backend.remote import relay
from backend.schema import Line, Project, Scene
from video_engine.media import cv2

name = uid() + ".png"
Image.new("RGB", (480, 480), "navy").save(OUT / name)
project = Project(
    consent=True,
    ratio="1:1",
    scenes=[
        Scene(
            source=name,
            seconds=5,
            dialogue=[
                Line(text="Good morning.", voice="en-m"),
                Line(text="सुप्रभात।", voice="hi-f", start=2),
            ],
        )
    ],
)
with patch(
    "backend.remote.client", lambda: TestClient(app, base_url="http://testserver/api/")
):
    result = relay("render", project, print)
assert result["project"]["scenes"][0]["source"] == name
sub = (OUT / result["srt"]).read_text(encoding="utf8")
assert "00:00:02,000" in sub and "सुप्रभात" in sub
cap = cv2.VideoCapture(str(OUT / result["file"]))
assert cap.read()[0]
cap.release()
print("Worker transfer and bilingual render passed")
