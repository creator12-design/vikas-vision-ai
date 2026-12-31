"""Recover approximate speech timing from the user's finished local reel."""

import json
import tempfile
import wave
from pathlib import Path

import numpy as np

from backend.core import ROOT
from video_engine.media import ff

with tempfile.TemporaryDirectory() as temp:
    wav = Path(temp) / "track.wav"
    ff("-i", ROOT / "Buffalo-Reel.mp4", "-vn", "-ar", 48000, "-ac", 1, wav)
    with wave.open(str(wav)) as audio:
        values = np.frombuffer(audio.readframes(480000), dtype="<i2") / 32768
    levels = np.sqrt(np.mean(values.reshape(240, -1) ** 2, axis=1))
    envelope = np.clip((levels - 0.035) * 8, 0, 1)
    Path(__file__).with_name("env.json").write_text(json.dumps(envelope.tolist()))
