"""Run the download UI against an isolated local server, without model access."""

import os
import subprocess
import sys
import tempfile
import threading
import time
from pathlib import Path

import uvicorn
from PIL import Image

with tempfile.TemporaryDirectory() as folder:
    os.environ.update(
        VISION_DATA=folder,
        WORKER_URL="",
        VISION_TOKEN="",
        HF_HUB_OFFLINE="1",
        ALLOW_CPU="0",
    )
    Image.new("RGB", (320, 240), "teal").save(Path(folder) / "fixture.png")
    server = uvicorn.Server(
        uvicorn.Config("backend.main:app", port=0, log_level="warning")
    )
    thread = threading.Thread(target=server.run, daemon=True)
    thread.start()
    try:
        for _ in range(150):
            if server.started:
                break
            time.sleep(0.1)
        assert server.started
        port = server.servers[0].sockets[0].getsockname()[1]
        subprocess.run(
            ["node", "tests/mp4_flow.mjs", str(port)], check=True, timeout=420
        )
    finally:
        server.should_exit = True
        thread.join(10)
