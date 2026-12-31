import subprocess

from audio_engine.voice import captions, synth, transcribe
from backend.core import OUT, uid
from video_engine.media import FF, dimensions, ff, join


def photo_motion(w, h, fps, seconds, index):
    # Compose once at double resolution. Keep the whole picture inside the frame.
    frames = fps * seconds
    phase = f"(1-cos(PI*on/{frames - 1}))/2"
    if index % 2:
        phase = f"(1-{phase})"
    return (
        f"split=2[bg][fg];[bg]scale={w}:{h}:force_original_aspect_ratio=increase,"
        f"crop={w}:{h},gblur=sigma=22,eq=brightness=-0.19,scale={2 * w}:{2 * h}[back];"
        f"[fg]scale={int(w * 1.78)}:{int(h * 1.78)}:force_original_aspect_ratio=decrease:flags=lanczos[front];"
        "[back][front]overlay=(W-w)/2:(H-h)/2,format=yuv444p,"
        f"zoompan=z='1+0.105*{phase}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':"
        f"d={frames}:s={w}x{h}:fps={fps},setsar=1"
    )


def segment(p, s, w, h, path, index=0):
    src = OUT / s.source
    image = src.suffix == ".png"
    info = subprocess.run([FF, "-nostdin", "-i", str(src)], capture_output=True).stderr
    audio = b"Audio:" in info
    start = ["-loop", 1] if image else ["-ss", s.trim]
    args = [*start, "-i", src]
    if not audio:
        args += ["-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo"]
    vf = (
        f"setpts=(PTS-STARTPTS)/{s.speed},fps={p.fps},scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,"
        f"crop={w}:{h},setsar=1,tpad=stop_mode=clone:stop_duration={s.seconds}"
    )
    if image and s.animate_photo:
        vf = photo_motion(w, h, p.fps, s.seconds, index)
    if p.transition == "fade":
        vf += f",fade=in:d=0.22,fade=out:st={s.seconds - 0.22}:d=0.22"
    ff(
        *args,
        "-map",
        "0:v:0",
        "-map",
        "0:a:0" if audio else "1:a:0",
        "-vf",
        vf,
        "-af",
        f"atempo={s.speed**0.5},atempo={s.speed**0.5},apad",
        "-ar",
        44100,
        "-ac",
        2,
        "-t",
        s.seconds,
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        17,
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        path,
    )


def render(p, tmp, progress):
    w, h = dimensions(p.ratio, p.resolution)
    parts, tracks, lines = [], [], []
    t = 0
    for i, s in enumerate(p.scenes):
        progress(
            76 + i * 14 / len(p.scenes), f"Rendering scene {i + 1}/{len(p.scenes)}"
        )
        part = tmp / f"scene{i}.mp4"
        segment(p, s, w, h, part, i)
        parts.append(part)
        if s.caption:
            lines.append((t, t + s.seconds, s.caption))
        for j, line in enumerate(s.dialogue):
            wav = tmp / f"speech{i}_{j}.wav"
            if p.model == "cartoon" or p.auto_timing:
                import wave

                with wave.open(str(wav)) as recording:
                    duration = recording.getnframes() / recording.getframerate()
            else:
                duration = synth(line, wav)
            length = min(duration, s.seconds - line.start)
            tracks.append((wav, t + line.start, p.voice_volume, length))
            lines.append((t + line.start, t + line.start + length, line.text))
        t += s.seconds
    base = tmp / "base.mp4"
    join(parts, base, tmp)
    progress(91, "Mixing audio")
    args = ["-i", base]
    # Joined AAC segments can carry overlapping encoder padding at each cut.
    filters = [
        "[0:a]aresample=48000:async=1:min_hard_comp=0.005:first_pts=0,asettb=1/48000,asetpts=N[baseaudio]"
    ]
    labels = "[baseaudio]"
    if p.effect:
        tracks.append((OUT / p.effect, p.effect_start, p.effect_volume, t))
    if p.model == "cartoon":
        tracks.append((tmp / "bed.wav", 0, 1, t))
    elif p.music:
        tracks.append((OUT / p.music, 0, p.music_volume, t))
    for j, (asset, start, gain, length) in enumerate(tracks, 1):
        if p.music and asset == OUT / p.music:
            args += ["-stream_loop", -1]
        args += ["-i", asset]
        filters.append(
            f"[{j}:a]atrim=duration={length},volume={gain},adelay={round(start * 1000)}:all=1[a{j}]"
        )
        labels += f"[a{j}]"
    filters.append(
        labels
        + f"amix=inputs={len(tracks) + 1}:duration=first:normalize=0,alimiter=limit=0.95:latency=1,asettb=1/48000,asetpts=N[aout]"
    )
    video = "0:v"
    if p.overlay:
        args += ["-i", OUT / p.overlay]
        filters.append(
            f"[{len(tracks) + 1}:v]scale={w // 5}:-1[logo];[0:v][logo]overlay=W-w-18:18[vout]"
        )
        video = "[vout]"
    mixed = tmp / "mixed.mp4"
    ff(
        *args,
        "-filter_complex",
        ";".join(filters),
        "-map",
        video,
        "-map",
        "[aout]",
        "-t",
        t,
        "-c:v",
        "libx264" if p.overlay else "copy",
        "-c:a",
        "aac",
        "-ar",
        48000,
        "-ac",
        2,
        "-b:a",
        "192k",
        "-disposition:a:0",
        "default",
        "-movflags",
        "+faststart",
        mixed,
    )
    progress(95, "Preparing subtitles")
    if p.subtitles == "whisper":
        lines = transcribe(mixed)
    key = uid()
    target = OUT / (key + ".mp4")
    if p.subtitles != "off" and lines:
        captions(lines, OUT / (key + ".srt"))
        style = "Fontsize=21,Outline=1.5,Shadow=0,MarginV=12,Bold=1"
        ff(
            "-i",
            mixed,
            "-t",
            t,
            "-r",
            p.fps,
            "-vf",
            f"subtitles={key}.srt:force_style='{style}'",
            "-c:a",
            "copy",
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-movflags",
            "+faststart",
            target,
        )
        return {"file": target.name, "srt": key + ".srt"}
    mixed.replace(target)
    return {"file": target.name}
