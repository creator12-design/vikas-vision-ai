import tempfile
import unittest
from pathlib import Path

from audio_engine.voice import captions, stamp


class Subtitles(unittest.TestCase):
    def test_timestamps(self):
        self.assertEqual(stamp(60.125), "00:01:00,125")
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "lines.srt"
            captions([(1, 3, "नमस्ते"), (0, 0.8, "Hi")], path)
            self.assertTrue(path.read_text(encoding="utf8").endswith("नमस्ते\n\n"))
