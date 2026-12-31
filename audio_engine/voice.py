import os
import wave
from functools import lru_cache
from pathlib import Path

from backend.core import OUT, uid
from backend.schema import Line

VOICES = {
    "hi-f": "hi_IN-priyamvada-medium",
    "hi-m": "hi_IN-pratham-medium",
    "en-f": "en_US-lessac-medium",
    "en-m": "en_US-ryan-medium",
}


def weights(key):
    from huggingface_hub import hf_hub_download

    name = VOICES[key]
    locale, speaker, quality = name.split("-")
    prefix = f"{locale[:2]}/{locale}/{speaker}/{quality}/{name}.onnx"
    local = Path(os.environ["HF_HOME"]) / "voices" / prefix
    if local.is_file() and local.with_suffix(".onnx.json").is_file():
        return str(local)
    for suffix in (".json", ""):
        file = hf_hub_download(
            "rhasspy/piper-voices",
            prefix + suffix,
            local_dir=Path(os.environ["HF_HOME"]) / "voices",
        )
    return file


@lru_cache(maxsize=4)
def voice(key):
    try:
        from piper_tts import PiperVoice
    except ImportError:
        from piper import PiperVoice
    return PiperVoice.load(weights(key))


def synth(line, path):
    with wave.open(str(path), "wb") as f:
        voice(line.voice).synthesize_wav(line.text, f)
    with wave.open(str(path)) as f:
        return f.getnframes() / f.getframerate()


def narrate(p):
    line = next((l for s in p.scenes for l in s.dialogue), None)
    file = uid() + ".wav"
    synth(line or Line(text=p.prompt), OUT / file)
    return file


def transcribe(path):
    from faster_whisper import WhisperModel

    model = WhisperModel("small", device="cpu", compute_type="int8")
    segments, _ = model.transcribe(str(path))
    return [(s.start, s.end, s.text) for s in segments]


def stamp(t):
    mins, ms = divmod(round(t * 1000), 60000)
    h, m = divmod(mins, 60)
    return f"{h:02}:{m:02}:{ms // 1000:02},{ms % 1000:03}"


def captions(lines, path):
    text = ""
    for i, (a, b, line) in enumerate(sorted(lines), 1):
        clean = " ".join(line.split()).replace("{", "(").replace("}", ")")
        text += f"{i}\n{stamp(a)} --> {stamp(b)}\n{clean}\n\n"
    path.write_text(text, encoding="utf8")
