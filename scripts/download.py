import argparse

# Set HF_HOME before huggingface_hub reads its cache settings at import time.
from backend.core import MODELS
from audio_engine.voice import VOICES, weights
from huggingface_hub import snapshot_download

parser = argparse.ArgumentParser()
parser.add_argument("models", nargs="+", choices=[*MODELS, *VOICES, "whisper"])
for key in parser.parse_args().models:
    if key in VOICES:
        print(weights(key))
    elif key == "whisper":
        from faster_whisper import WhisperModel

        WhisperModel("small", device="cpu", compute_type="int8")
    else:
        print(
            snapshot_download(MODELS[key], ignore_patterns=["*.bin", "*.pth", "*.ckpt"], max_workers=2)
        )
