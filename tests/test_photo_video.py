import json
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient
from PIL import Image

from ai_engine.photo_video import choose, script_rows, storyboard
from backend import albums
from backend.core import OUT, uid
from backend.main import app


class PhotoVideo(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)
        self.names = []
        for color in ("red", "green"):
            name = uid() + ".png"
            Image.new("RGB", (64, 64), color).save(OUT / name)
            self.names.append(name)
            self.addCleanup((OUT / name).unlink, missing_ok=True)
        self.album = albums.append(albums.Batch(files=self.names))
        self.request = albums.PhotoJob(
            album=self.album,
            consent=True,
            prompt="Tara: नमस्ते! फिर कैसे हो?\n[She waves.]\nThe rain stops.",
        )

    def test_batched_gallery(self):
        c = self.client
        r = c.post(
            "/api/photo-batches",
            json={"previous": self.album, "files": self.names * 130},
        )
        self.assertEqual(r.status_code, 200)
        self.assertEqual(albums.files(r.json()["album"]), self.names * 131)
        self.assertEqual(albums.files(self.album), self.names)
        self.assertEqual(
            c.post("/api/photo-batches", json={"files": ["../bad.png"]}).status_code,
            422,
        )
        bad = self.request.model_dump()
        bad["album"] = "a" * 32
        self.assertEqual(c.post("/api/photo-video", json=bad).status_code, 422)
        with patch(
            "backend.albums.availability",
            return_value={"ready": False, "missing": ["GPU"]},
        ):
            self.assertEqual(
                c.post("/api/photo-video", json=self.request.model_dump()).status_code,
                503,
            )
        with patch(
            "backend.albums.availability", return_value={"ready": True, "lip": False}
        ):
            r = c.post("/api/photo-video", json=self.request.model_dump())
            self.assertEqual(r.status_code, 202)
            self.assertEqual(
                c.post("/api/cancel", json=r.json()).json()["kind"], "photo-video"
            )

    def test_script_and_match(self):
        def analyze(task, img=None):
            if img is not None:
                return "red" if img.getpixel((0, 0))[0] else "green"
            return json.dumps(
                {
                    "photo": 2,
                    "movement": "wave",
                    "camera": "close",
                    "expression": "happy",
                    "voice": "en-f",
                }
            )

        project, ids = storyboard(self.request, self.names, analyze, lambda *_: None)
        self.assertEqual(ids, [2, 2, 2])
        self.assertEqual(project.scenes[0].dialogue[0].text, "नमस्ते! फिर कैसे हो?")
        self.assertEqual(project.scenes[0].dialogue[0].voice, "hi-f")
        self.assertFalse(project.scenes[1].dialogue)
        self.assertEqual(project.scenes[2].dialogue[0].text, "The rain stops.")
        self.request.voiceover = False
        project, _ = storyboard(self.request, self.names, analyze, lambda *_: None)
        self.assertEqual(project.scenes[0].caption, "नमस्ते! फिर कैसे हो?")
        self.assertFalse(project.scenes[0].dialogue)
        with self.assertRaises(ValueError):
            choose(analyze, "story", "shot", {1: "only photo"}, {})
        with self.assertRaises(ValueError):
            choose(lambda _: '{"photo":0}', "story", "shot", {1: "only photo"}, {})
        self.assertEqual(len(script_rows("Hello. Goodbye.")), 2)


if __name__ == "__main__":
    unittest.main()
