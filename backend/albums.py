"""Immutable ordered upload batches keep large libraries out of job payloads."""

import json
import os
from pathlib import Path
from typing import Annotated, Literal

import httpx
from pydantic import BaseModel, ConfigDict, Field, model_validator

from backend.core import OUT, ROOT, db, uid

Key = Annotated[str, Field(pattern=r"^[0-9a-f]{32}$")]
Photo = Annotated[str, Field(pattern=r"^[0-9a-f]{32}\.png$")]


class Batch(BaseModel):
    previous: Key | None = None
    files: list[Photo] = Field(min_length=1)


class PhotoJob(BaseModel):
    model_config = ConfigDict(extra="forbid")
    album: Key
    prompt: str = Field(min_length=1, max_length=4000)
    ratio: Literal["16:9", "9:16", "1:1"] = "16:9"
    voiceover: bool = True
    lipsync: bool = False
    subtitles: bool = True
    consent: Literal[True]
    seed: int = Field(default=42, ge=0, le=2147483647)

    @model_validator(mode="after")
    def validate_options(self):
        if not self.prompt.strip():
            raise ValueError("Enter your script")
        if self.lipsync and not self.voiceover:
            raise ValueError("Lip-sync requires a voice track.")
        from backend.schema import Project

        Project(prompt=self.prompt)
        return self


def append(batch):
    if batch.previous and not db("SELECT id FROM albums WHERE id=?", batch.previous):
        raise ValueError("Unknown photo batch")
    if any(not (OUT / name).is_file() for name in batch.files):
        raise ValueError("One of the photos is missing. Upload it again.")
    key = uid()
    db("INSERT INTO albums VALUES(?,?,?)", key, batch.previous, json.dumps(batch.files))
    return key


def files(key):
    chunks = []
    while key:
        rows = db("SELECT * FROM albums WHERE id=?", key)
        if not rows:
            raise ValueError("Unknown photo library")
        chunks.append(json.loads(rows[0]["files"]))
        key = rows[0]["previous"]
    result = [name for chunk in reversed(chunks) for name in chunk]
    if not result or any(not (OUT / name).is_file() for name in result):
        raise ValueError("Photo missing. Upload it again.")
    return result


def settings():
    return (
        Path(os.getenv("PHOTO_VISION_MODEL") or ROOT / "models" / "photo-vision"),
        Path(os.getenv("PHOTO_VIDEO_MODEL") or ROOT / "models" / "photo-wan"),
        Path(os.getenv("PHOTO_LIPSYNC_DIR") or ROOT / "models" / "Wav2Lip"),
        Path(os.getenv("PHOTO_LIPSYNC_CHECKPOINT") or ROOT / "models" / "wav2lip.pth"),
    )


def cuda_ready():
    try:
        import torch

        return torch.cuda.is_available()
    except (ImportError, OSError):
        return False


def availability():
    if os.getenv("WORKER_URL"):
        from backend.remote import client

        try:
            with client() as c:
                status = c.get("photo-support", timeout=5).raise_for_status().json()
                return dict(status, remote=True)
        except (httpx.HTTPError, ValueError, RuntimeError):
            return {
                "ready": False,
                "remote": True,
                "lip": False,
                "missing": ["GPU worker offline or outdated"],
            }
    import shutil

    from backend.core import hardware

    vision, video, lip, checkpoint = settings()
    missing = []
    if not hardware()["gpu"]:
        missing.append("NVIDIA CUDA GPU")
    elif not cuda_ready():
        missing.append("CUDA-enabled PyTorch")
    if not (vision / "config.json").is_file() or not any(vision.glob("*.safetensors")):
        missing.append("Qwen2.5-VL")
    if not (video / "model_index.json").is_file() or not all(
        any((video / sub).glob("*.safetensors"))
        for sub in ("transformer", "image_encoder", "vae", "text_encoder")
    ):
        missing.append("Wan image-to-video")
    return {
        "ready": not missing,
        "remote": False,
        "missing": missing,
        "lip": bool(
            (lip / "inference.py").is_file()
            and checkpoint.is_file()
            and (lip / "face_detection/detection/sfd/s3fd.pth").is_file()
            and shutil.which("ffmpeg")
        ),
    }
