import tempfile
import unittest
from pathlib import Path

from training.train import prepare
from video_engine.media import ff


class Data(unittest.TestCase):
    def test_prepare(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            for name in ("a", "b"):
                ff(
                    "-f",
                    "lavfi",
                    "-i",
                    "color=blue:s=160x160:d=2",
                    root / (name + ".mp4"),
                )
                (root / (name + ".txt")).write_text("Test   caption")
            self.assertEqual(
                prepare(root, {"frames": 17})[0]["caption"], "Test caption"
            )
            (root / "a.txt").write_text("")
            with self.assertRaises(ValueError):
                prepare(root, {"frames": 17})
