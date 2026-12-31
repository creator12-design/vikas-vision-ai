import sys
import tempfile
from pathlib import Path

from audio_engine.voice import synth
from backend.core import OUT
from backend.schema import Line

for key in ("en-m", "hi-m", "en-f", "hi-f"):
    text = (
        "Welcome to Vikas Vision."
        if key.startswith("en")
        else "विकास विज़न में आपका स्वागत है।"
    )
    if len(sys.argv) > 1 and key not in sys.argv[1:]:
        continue
    with tempfile.TemporaryDirectory(dir=OUT) as folder:
        duration = synth(Line(text=text, voice=key), Path(folder) / "test.wav")
        assert duration > 0.2
        print(key, round(duration, 2), "seconds")
