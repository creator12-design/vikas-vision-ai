"""Plan dialogue in script order, then refine each shot with measured speech."""

import math
import re

GAP = 0.16
ACTION_SECONDS = {"walk": 3, "dance": 4, "run": 3, "fall": 2, "sit": 2, "wave": 2}
STAMP = re.compile(r"\b\d+\s*[-–—]\s*\d+\s*(?:seconds?|secs?|s|सेकंड)?\s*:", re.I)
LABEL = re.compile(r"^([\w\u0900-\u097f-]+)\s*[:：]\s*(.+)$")
QUOTED = re.compile(r'["“][^"”]*["”]')


def script_parts(brief):
    parts = []
    for raw in STAMP.sub("\n", brief).splitlines():
        raw = raw.strip()
        if not raw:
            continue
        named = LABEL.match(raw)
        if named and not QUOTED.search(raw):
            name, text = named.groups()
            if name.lower() in ("scene", "action", "camera", "setting", "दृश्य"):
                raw = text
            else:
                raw = f'{name}: "{text}"'
        # Keep punctuation and words such as "then" inside dialogue intact.
        quotes = []

        def protect(m):
            quotes.append(m[0])
            return f"\x00{len(quotes) - 1}\x00"

        safe = QUOTED.sub(protect, raw.replace("\x00", ""))
        for part in re.split(
            r"\s*(?:;|\bthen\b|\bphir\b|फिर|(?<=[.!?।])\s+)\s*", safe, flags=re.I
        ):
            part = re.sub(r"\x00(\d+)\x00", lambda m: quotes[int(m[1])], part).strip()
            if part:
                parts.append((part, 1))
    if not parts or len(parts) > 60:
        raise ValueError(
            "Use 1 to 60 scenes. Split longer scripts into separate projects."
        )
    return parts


def set_timing(project, recorded=None):
    total = 0
    for i, scene in enumerate(project.scenes):
        cursor = 0.0
        for j, line in enumerate(scene.dialogue):
            line.start = round(cursor, 4)
            if recorded is None:
                length = max(
                    0.5,
                    len(line.text.split()) / 2.65
                    + 0.13 * len(re.findall(r"[,!?।]", line.text)),
                )
            else:
                length = recorded[i, j]
            cursor += length + GAP
        spoken = math.ceil(cursor + 0.12) if scene.dialogue else 0
        moving_photo = (
            scene.animate_photo and scene.source and scene.source.endswith(".png")
        )
        if scene.source and not moving_photo:
            # Keep imported cuts intact. Never silently truncate new speech.
            if recorded is not None and cursor - GAP > scene.seconds:
                raise ValueError(
                    f"Scene {i + 1} needs a longer clip. Regenerate the scene or shorten its dialogue."
                )
        else:
            motion = ACTION_SECONDS.get(scene.action, 1 if spoken else 2)
            reading = math.ceil(len(scene.caption.split()) / 3)
            if not spoken:
                reading = max(reading, min(8, math.ceil(len(scene.prompt.split()) / 4)))
            scene.seconds = max(spoken, motion, reading)
            if moving_photo:
                scene.seconds = max(3, scene.seconds)
        if scene.seconds > 60:
            raise ValueError(
                f"Split scene {i + 1} into shorter lines. One scene supports up to 60 seconds."
            )
        total += scene.seconds
    if total > 300:
        raise ValueError("Script exceeds five minutes. Split it into separate videos.")
    project.seconds = total
