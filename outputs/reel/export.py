from backend.core import OUT
from video_engine.media import ff, cv2
from pathlib import Path
import wave, numpy as np

folder = OUT / "reel"
assert all((folder / f"f{i:03d}.jpg").exists() for i in range(240))
if not (folder / "score.wav").exists():
    original = Path("Buffalo-Reel.mp4").resolve()
    if not original.exists():
        raise FileNotFoundError(
            "Place the preserved Buffalo-Reel.mp4 in the repository root to reuse its audio"
        )
    ff(
        "-framerate",
        24,
        "-i",
        "reel/f%03d.jpg",
        "-i",
        original,
        "-map",
        "0:v",
        "-map",
        "1:a:0",
        "-c:v",
        "libx264",
        "-preset",
        "fast",
        "-crf",
        17,
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "copy",
        "-t",
        "10",
        "-movflags",
        "+faststart",
        OUT / "Buffalo-Reel.mp4",
    )
else:
    with wave.open(str(folder / "score.wav")) as f:
        samples = (
            np.frombuffer(f.readframes(f.getnframes()), "<i2")
            .reshape(-1, 2)
            .astype(float)
        )
    music = np.vstack((samples[115200:], samples[115200:158400], samples[:72000]))
    for j in [0, 364800, 408000]:
        music[j : j + 600] *= np.linspace(0, 1, 600)[:, None]
        if j:
            music[j - 600 : j] *= np.linspace(1, 0, 600)[:, None]
    music[-9600:] *= np.linspace(1, 0, 9600)[:, None]
    with wave.open(str(folder / "music.wav"), "wb") as f:
        f.setparams((2, 2, 48000, 0, "NONE", "NONE"))
        f.writeframes(music.astype("<i2").tobytes())
    target = OUT / "Buffalo-Reel.mp4"
    ff(
        "-framerate",
        24,
        "-i",
        "reel/f%03d.jpg",
        "-i",
        "reel/voice.wav",
        "-i",
        "reel/music.wav",
        "-filter_complex",
        "[2:a]volume=0.63[m];[1:a][m]amix=inputs=2:normalize=0,alimiter=limit=0.95:level=false:latency=true[a]",
        "-map",
        "0:v",
        "-map",
        "[a]",
        "-c:v",
        "libx264",
        "-preset",
        "fast",
        "-crf",
        17,
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-ar",
        48000,
        "-ac",
        2,
        "-t",
        "10",
        "-movflags",
        "+faststart",
        target,
    )
target = OUT / "Buffalo-Reel.mp4"
import av

with av.open(str(target)) as media:
    print(target, media.duration, media.streams.audio[0].codec_context.name)
    frames = list((x.width, x.height) for x in media.decode(video=0))
    assert (
        len(frames) == 240
        and set(frames) == {(1080, 1920)}
        and media.duration == 10000000
    )
with av.open(str(target)) as media:
    assert sum(f.samples for f in media.decode(audio=0)) >= 480000
print("Decoded OK", target.stat().st_size)
