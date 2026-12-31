import shutil
import subprocess
from pathlib import Path

import cv2
import imageio_ffmpeg
from PIL import Image, ImageOps

from backend.core import OUT

FF = shutil.which("ffmpeg") or imageio_ffmpeg.get_ffmpeg_exe()


def ff(*args, cwd=OUT):
    command = [
        FF,
        "-nostdin",
        "-v",
        "error",
        "-y",
        "-protocol_whitelist",
        "file,pipe",
        *map(str, args),
    ]
    p = subprocess.run(command, cwd=cwd, stderr=subprocess.PIPE, timeout=3600)
    if p.returncode:
        raise ValueError("FFmpeg: " + p.stderr.decode(errors="replace")[-500:])


def dimensions(ratio, short, unit=2):
    a, b = map(int, ratio.split(":"))
    return tuple(round(short * x / min(a, b) / unit) * unit for x in (a, b))


def frames(path, w, h, count, offset=0):
    cap = cv2.VideoCapture(str(path))
    try:
        rate = cap.get(cv2.CAP_PROP_FPS) or 16
        cap.set(cv2.CAP_PROP_POS_MSEC, offset * 1000)
        result = []
        index = -1
        for i in range(count):
            target = round(i * rate / 16)
            while index < target:
                ok, img = cap.read()
                if not ok:
                    if not result:
                        raise ValueError("Source video too short")
                    return result + [result[-1]] * (count - len(result))
                index += 1
            result.append(
                ImageOps.fit(
                    Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB)), (w, h)
                )
            )
        return result
    finally:
        cap.release()


def join(paths, target, folder):
    listing = folder / "concat.txt"
    listing.write_text(
        "".join("file '" + Path(p).name + "'\n" for p in paths), encoding="utf-8"
    )
    ff("-f", "concat", "-safe", 1, "-i", listing, "-c", "copy", target)
