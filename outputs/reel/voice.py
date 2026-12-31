from backend.core import OUT
from backend.schema import Line
from audio_engine.voice import synth
from video_engine.media import ff
import numpy as np, json, wave
from pathlib import Path

D = OUT / "reel"
lines = [
    "मालिक! आईफ़ोन दिला दे!",
    "पहले दूध तो दे!",
    "दूध नहीं, कंटेंट देती हूँ!",
    "मालिक, मेरा लैपटॉप?",
    "हे भगवान!",
    "हा हा हा हा!",
]
rate = 48000
mix = np.zeros(rate * 10)


def read(p):
    with wave.open(str(p)) as f:
        return (
            np.frombuffer(f.readframes(f.getnframes()), dtype="<i2").astype(float)
            / 32768
        )


for i, (text, pitch, length, start) in enumerate(
    zip(
        lines,
        [0.94, 1.03, 0.94, 1.3, 1.12, 1.13],
        [1.86, 1.64, 1.92, 1.74, 1.02, 1.02],
        [0.02, 2.12, 4.01, 6.14, 8, 8.96],
    )
):
    raw = D / f"line{i}.wav"
    if not raw.exists():
        synth(Line(text=text, voice="hi-m" if i in (1, 4) else "hi-f"), raw)
    with wave.open(str(raw)) as f:
        sr = f.getframerate()
    v = read(raw)
    idx = np.where(abs(v) > 0.012)[0]
    a = max(0, idx[0] / sr - 0.035)
    b = idx[-1] / sr + 0.045
    ff(
        "-i",
        raw,
        "-af",
        f"atrim=start={a}:end={b},asetpts=PTS-STARTPTS,asetrate={int(sr * pitch)},aresample=48000,atempo={max(0.8, (b - a) / length / pitch)}",
        "-ac",
        1,
        D / "temp.wav",
    )
    v = read(D / "temp.wav")[: int(length * rate)]
    v *= 0.72 / max(0.02, max(abs(v)))
    v[-800:] *= np.linspace(1, 0, 800)
    t = round(start * rate)
    mix[t : t + len(v)] += v
    if i == 5:
        v = np.interp(np.arange(0, len(v), 1.28), np.arange(len(v)), v)
        t += 5300
        mix[t : t + len(v)] += v * 0.62
    print(i, len(v) / rate)
env = np.sqrt(np.mean(mix.reshape(240, -1) ** 2, axis=1))
(D / "env.json").write_text(json.dumps(np.clip(env * 9, 0, 1).tolist()))


def sound(start, dur, freq, end, amp, noise=0):
    t = np.arange(int(rate * dur)) / rate
    y = np.sin(
        2 * np.pi * (freq * t + (end - freq) * t * t / (2 * dur))
    ) + noise * np.random.default_rng(1).normal(size=len(t))
    j = int(start * rate)
    mix[j : j + len(t)] += amp * y * np.sin(np.pi * t / dur) ** 0.6


for t in [0.28, 0.45, 0.62, 0.79, 1.85, 4.32, 6.02, 6.19]:
    sound(t, 0.09, 320, 980, 0.075, 0.15)
sound(2, 0.22, 240, 80, 0.12)
sound(8.62, 0.57, 1050, 160, 0.09)
sound(9.14, 0.25, 95, 35, 0.19, 0.6)
with wave.open(str(D / "voice.wav"), "wb") as f:
    f.setparams((1, 2, rate, 0, "NONE", "NONE"))
    f.writeframes((mix.clip(-0.98, 0.98) * 32767).astype("<i2").tobytes())
