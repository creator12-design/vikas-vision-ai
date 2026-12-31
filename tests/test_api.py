import os
import tempfile
import time
import unittest

tmp = tempfile.TemporaryDirectory()
os.environ.update(VISION_DATA=tmp.name, VISION_TOKEN="", WORKER_URL="")
from fastapi.testclient import TestClient
from PIL import Image

from ai_engine.wan import plan
from backend.core import OUT
from backend.main import app
from video_engine.media import cv2, ff


class Studio(unittest.TestCase):
    def test_plan(self):
        self.assertEqual(list(plan(8, 81)), [81, 49])
        self.assertEqual(sum(x - 1 for x in plan(300, 33)), 4800)

    def test_validation(self):
        c = TestClient(app)
        self.assertEqual(
            c.post("/api/generate", json={"prompt": "Sky"}).status_code, 422
        )
        self.assertEqual(
            c.post("/api/upload", files={"file": ("bad.png", b"junk")}).status_code, 422
        )
        self.assertEqual(
            c.post(
                "/api/render", json={"scenes": [{"source": "../bad.mp4"}]}
            ).status_code,
            422,
        )
        r = c.post("/api/generate", json={"prompt": "Sky", "consent": True}).json()
        self.assertEqual(c.post("/api/cancel", json=r).json()["state"], "cancelled")

    def test_api(self):
        c = TestClient(app)
        self.assertIn("ram_gb", c.get("/api/hardware").json())
        self.assertIn("vace", c.get("/api/models").json())
        self.assertEqual(
            c.post(
                "/api/image-to-video", json={"prompt": "Morning", "consent": True}
            ).status_code,
            422,
        )
        self.assertEqual(
            c.post(
                "/api/edit-video", json={"prompt": "Morning", "consent": True}
            ).status_code,
            422,
        )
        self.assertEqual(c.put("/api/draft", json={"title": "Trial"}).status_code, 200)
        self.assertEqual(c.get("/api/draft").json()["title"], "Trial")
        self.assertEqual(
            c.get(
                "/api/projects", headers={"Origin": "https://example.org"}
            ).status_code,
            403,
        )
        self.assertEqual(c.get("/api/download/vision.sqlite").status_code, 404)

    def test_render(self):
        with TestClient(app) as c:

            def upload(name):
                r = c.post(
                    "/api/upload", files={"file": (name, (OUT / name).read_bytes())}
                )
                self.assertEqual(r.status_code, 200, r.text)
                return r.json()["file"]

            Image.new("RGB", (320, 240), "teal").save(OUT / "image.png")
            ff("-f", "lavfi", "-i", "anullsrc", "-t", 1, OUT / "silence.wav")
            ff(
                "-f",
                "lavfi",
                "-i",
                "color=red:s=160x160:d=2",
                "-i",
                OUT / "silence.wav",
                OUT / "cut.mp4",
            )
            img = upload("image.png")
            sound = upload("silence.wav")
            data = dict(
                consent=True,
                transition="fade",
                music=sound,
                effect=sound,
                overlay=img,
                ratio="9:16",
                scenes=[
                    dict(seconds=1, source=img, caption="Hello"),
                    dict(seconds=1, source=upload("cut.mp4"), trim=0.1, speed=1.5),
                ],
            )
            key = c.post("/api/render", json=data).json()["job_id"]
            for _ in range(200):
                r = c.get("/api/status/" + key).json()
                if r["state"] not in ("running", "queued"):
                    break
                time.sleep(0.2)
            self.assertEqual(r["state"], "done", r["message"])
            name = r["result"]["file"]
            self.assertEqual(c.get("/api/download/" + name).status_code, 200)
            self.assertIn("100", c.get("/api/events/" + key).text)
            cap = cv2.VideoCapture(str(OUT / name))
            self.assertTrue(cap.read()[0])
            self.assertEqual(cap.get(3), 480)
            self.assertAlmostEqual(cap.get(7) / cap.get(5), 2, delta=0.1)
            cap.release()
