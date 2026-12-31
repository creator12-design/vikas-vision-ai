import math, re, wave
import numpy as np
from backend.core import ROOT, OUT
from video_engine.media import ff
from audio_engine.voice import synth

RATE = 24000
BANK = ROOT / "cartoon" / "sounds"


def pcm(path):
    with wave.open(str(path)) as f:
        return (
            np.frombuffer(f.readframes(f.getnframes()), "<i2").astype(np.float32)
            / 32768
        )


def write(path, data):
    with wave.open(str(path), "wb") as f:
        f.setparams((1, 2, RATE, 0, "NONE", "NONE"))
        f.writeframes((np.clip(data, -0.99, 0.99) * 32767).astype("<i2").tobytes())


def read(asset, tmp):
    ff("-i", asset, "-vn", "-ac", 1, "-ar", RATE, tmp / "decode.wav")
    return pcm(tmp / "decode.wav")


def visemes(data, fps):
    # Energy, low-frequency rounding and fricative energy at video-frame centers.
    out = []
    for i in range(math.ceil(len(data) * fps / RATE)):
        c = round((i + 0.5) * RATE / fps)
        samples = data[max(0, c - 650) : c + 650]
        if not len(samples):
            out.append([0, 0, 0])
            continue
        spectrum = abs(np.fft.rfft(samples * np.hanning(len(samples)), 2048))
        total = spectrum.sum() + 0.001
        out.append(
            [
                round(float(x), 3)
                for x in (
                    min(1, max(0, np.std(samples) * 8 - 0.035)),
                    min(1, spectrum[15:65].sum() / total * 1.4),
                    min(1, spectrum[250:].sum() / total * 3),
                )
            ]
        )
    return out


def schedule(scene, durations):
    gap = 0.065
    available = scene.seconds - 0.04 - gap * max(0, len(durations) - 1)
    speed = max(1, sum(durations) / max(0.01, available))
    if speed > 1.42:
        minimum = math.ceil(sum(durations) / 1.42 + 0.04 + gap * (len(durations) - 1))
        raise ValueError(
            f"Dialogue needs at least {minimum}s. Increase scene duration or shorten the lines."
        )
    cursor = 0
    for j, (line, duration) in enumerate(zip(scene.dialogue, durations)):
        last = (
            scene.seconds
            - 0.04
            - sum(durations[j:]) / speed
            - gap * (len(durations) - j - 1)
        )
        start = max(cursor, min(line.start, last))
        yield start, duration / speed
        cursor = start + duration / speed + gap


def prepare(p, tmp, cast, progress):
    recordings = {}
    lengths = {}
    samples_total = 0
    for i, s in enumerate(p.scenes):
        progress(2 + 10 * i / len(p.scenes), f"Timing dialogue {i + 1}/{len(p.scenes)}")
        if not p.auto_timing:
            s.dialogue.sort(key=lambda line: line.start)
        voices = []
        for j, line in enumerate(s.dialogue):
            idx = cast.index(line.speaker)
            emotion = line.emotion
            tempo = {
                "angry": 1.09,
                "happy": 1.04,
                "scared": 0.91,
                "surprised": 1.07,
                "laugh": 1.09,
            }.get(emotion, 1)
            pitch = [1, 0.91, 1.12, 0.85, 1.17, 0.96][idx] * {
                "angry": 1.04,
                "happy": 1.065,
                "scared": 1.1,
                "surprised": 1.14,
                "laugh": 1.12,
            }.get(emotion, 1)
            raw = tmp / "raw.wav"
            synth(line, raw)
            data = read(raw, tmp)
            audible = np.where(abs(data) > 0.008)[0]
            if not len(audible):
                raise ValueError("Empty speech. Try Devanagari spelling for Hindi.")
            data = data[max(0, audible[0] - 720) : audible[-1] + 1440]
            write(tmp / "trim.wav", data)
            ff(
                "-i",
                tmp / "trim.wav",
                "-af",
                f"asetrate={round(RATE * pitch)},aresample={RATE},atempo={tempo / pitch}",
                tmp / "prosody.wav",
            )
            voices.append(pcm(tmp / "prosody.wav"))
            lengths[i, j] = len(voices[-1]) / RATE
            samples_total += len(voices[-1])
            if p.auto_timing and samples_total > 300 * RATE:
                raise ValueError(
                    "Speech exceeds five minutes. Split the script into separate videos."
                )
        recordings[i] = voices
    if p.auto_timing:
        from cartoon.timing import set_timing

        set_timing(p, lengths)
    total = sum(s.seconds for s in p.scenes)
    score = np.zeros(total * RATE, np.float32)
    duck = np.ones_like(score)
    cursor = 0
    rng = np.random.default_rng(p.seed)

    def mix(data, t, gain):
        i = max(0, round(t * RATE))
        count = min(len(data), len(score) - i)
        if count > 0:
            score[i : i + count] += data[:count] * gain

    def hit(t, freq, duration, level, noise):
        x = np.arange(round(duration * RATE)) / RATE
        y = np.sin(2 * np.pi * freq * x * (1 - 0.42 * x / duration))
        y += noise * rng.normal(size=len(x))
        mix(
            y * np.exp(-5 * x / duration) * np.minimum(x * 260, 1),
            t,
            level * p.effect_volume,
        )

    speech_tracks = {}
    for i, s in enumerate(p.scenes):
        voices = recordings.pop(i)
        if p.auto_timing:
            slots = [(line.start, lengths[i, j]) for j, line in enumerate(s.dialogue)]
        else:
            slots = schedule(s, [len(x) / RATE for x in voices])
        for j, (start, length) in enumerate(slots):
            samples = voices[j]
            if len(samples) > round(length * RATE):
                write(tmp / "timed.wav", samples)
                ff(
                    "-i",
                    tmp / "timed.wav",
                    "-af",
                    f"atempo={len(samples) / RATE / length}",
                    tmp / "fast.wav",
                )
                samples = pcm(tmp / "fast.wav")
                if len(samples) > round(length * RATE):
                    samples = np.interp(
                        np.linspace(0, len(samples) - 1, round(length * RATE)),
                        np.arange(len(samples)),
                        samples,
                    )
            samples = samples * (0.84 / max(0.01, max(abs(samples))))
            fade = min(140, len(samples) // 2)
            samples[:fade] *= np.linspace(0, 1, fade)
            samples[-fade:] *= np.linspace(1, 0, fade)
            path = tmp / f"speech{i}_{j}.wav"
            write(path, samples)
            line = s.dialogue[j]
            line.start = start
            end = start + len(samples) / RATE
            speech_tracks[i, j] = dict(
                start=start,
                end=end,
                actor=cast.index(line.speaker),
                emotion=line.emotion,
                mouth=visemes(samples, p.fps),
            )
            a = int((cursor + start) * RATE)
            b = int((cursor + end) * RATE)
            l = max(0, a - 2400)
            r = min(len(score), b + 4800)
            duck[l:a] = np.minimum(duck[l:a], np.linspace(1, 0.23, a - l))
            duck[a:b] = 0.23
            duck[b:r] = np.minimum(duck[b:r], np.linspace(0.23, 1, r - b))
        cue = s.sound.lower()
        if s.action in ("walk", "run", "dance") or "step" in cue:
            for t in np.arange(
                0.0, s.seconds, {"run": 0.27, "dance": 0.31}.get(s.action, 0.45)
            ):
                hit(cursor + t, 106, 0.13, 0.14, 0.38)
        if s.action == "fall" or "thump" in cue:
            hit(cursor + 0.72 * s.seconds, 86, 0.38, 0.38, 0.43)
        if "laugh" in cue or s.emotion == "laugh":
            sample = read(BANK / "laugh.wav", tmp)
            mix(
                sample[: s.seconds * RATE],
                cursor + s.seconds * 0.54,
                p.effect_volume * 0.45,
            )
        if s.camera == "reaction" or "comedy" in cue:
            hit(cursor + 0.08, 600, 0.21, 0.11, 0)
        cursor += s.seconds
    if p.soundtrack:
        if p.genre != "horror" and any(s.environment != "city" for s in p.scenes):
            mix(
                np.resize(read(BANK / "wind.wav", tmp), score.shape) * duck,
                0,
                0.27 * p.effect_volume,
            )
        if not p.music:
            track = {
                "horror": "night",
                "comedy": "bright",
                "action": "rise",
                "motivation": "rise",
            }.get(p.genre, "bright")
            mix(
                np.resize(read(BANK / (track + ".wav"), tmp), score.shape) * duck,
                0,
                p.music_volume,
            )
    if p.music:
        mix(np.resize(read(OUT / p.music, tmp), score.shape) * duck, 0, p.music_volume)
    score[-4800:] *= np.linspace(1, 0, 4800)
    write(tmp / "bed.wav", score)
    return speech_tracks
