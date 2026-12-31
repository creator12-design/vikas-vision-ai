import json
import os
import platform
import shutil
import sqlite3
import subprocess
import uuid
from contextlib import closing
from pathlib import Path

import psutil
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[1]
load_dotenv(ROOT / ".env")
OUT = Path(os.getenv("VISION_DATA") or ROOT / "outputs").resolve()
OUT.mkdir(exist_ok=True, parents=True)
os.environ.setdefault("HF_HOME", str(ROOT / "models"))
os.environ.setdefault("HF_HUB_ETAG_TIMEOUT", "30")
os.environ.setdefault("HF_HUB_DOWNLOAD_TIMEOUT", "120")
MODELS = {
    "wan": "Wan-AI/Wan2.1-T2V-1.3B-Diffusers",
    "vace": "Wan-AI/Wan2.1-VACE-1.3B-diffusers",
    "qwen": os.getenv("QWEN_MODEL") or "Qwen/Qwen2.5-3B-Instruct",
}


def uid():
    return uuid.uuid4().hex


def db(sql, *args):
    with closing(sqlite3.connect(OUT / "vision.sqlite", timeout=15)) as c, c:
        c.row_factory = sqlite3.Row
        return [dict(r) for r in c.execute(sql, args)]


with closing(sqlite3.connect(OUT / "vision.sqlite")) as c:
    c.executescript((ROOT / "database/schema.sql").read_text())


def job(key):
    rows = db("SELECT * FROM jobs WHERE id=?", key)
    if rows:
        row = rows[0]
        for field in ("request", "result"):
            row[field] = json.loads(row[field] or "null")
        return row


def hardware():
    gpu = []
    adapters = []
    if os.name == "nt":
        import winreg

        path = r"SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}"
        for index in range(16):
            try:
                with winreg.OpenKey(
                    winreg.HKEY_LOCAL_MACHINE, path + "\\" + f"{index:04}"
                ) as key:
                    adapters.append(winreg.QueryValueEx(key, "DriverDesc")[0])
            except OSError:
                continue
    if shutil.which("nvidia-smi"):
        try:
            query = [
                "nvidia-smi",
                "--query-gpu=name,memory.total,memory.free",
                "--format=csv,noheader,nounits",
            ]
            for line in subprocess.check_output(
                query, text=True, timeout=5
            ).splitlines():
                name, total, free = line.split(",")
                gpu.append(dict(name=name, vram_mb=int(total), free_mb=int(free)))
        except (ValueError, OSError, subprocess.SubprocessError):
            pass
    return dict(
        cpu=platform.processor() or platform.machine(),
        threads=os.cpu_count(),
        ram_gb=round(psutil.virtual_memory().total / 2**30, 1),
        disk_gb=round(shutil.disk_usage(OUT).free / 2**30, 1),
        gpu=gpu,
        adapters=adapters,
        remote=bool(os.getenv("WORKER_URL")),
        cpu_enabled=os.getenv("ALLOW_CPU") == "1",
        blender=bool(shutil.which(os.getenv("BLENDER", "blender"))),
    )
