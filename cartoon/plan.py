"""Local direction parser for short scripted scenes. Qwen can supply richer plans."""

import re
from backend.schema import Scene, Line
from cartoon.timing import script_parts, set_timing

actions = {
    "fall": "fall|faint|trip[s ]|slip|गिर|बेहोश|girta|girti",
    "dance": "danc|नाच|naach|nachti",
    "sit": r"\bsit|बैठ|baith",
    "run": r"\brun|sprint|chase|दौड़|भाग|bhaag|daud",
    "walk": "walk|stroll|चल|enters|approach|chalta",
    "wave": "wave|greet|नमस्ते|hello|point",
}
moods = {
    "laugh": "laugh|giggl|haha|हँस|हंस|हाहा",
    "angry": "angr|furious|गुस्स|gussa|shout",
    "scared": "horror|fear|scared|डर|ghost|भूत",
    "surprised": "shock|surpris|stun|wow|अरे|चौंक|[?]",
    "happy": "happ|joy|smil|cheer|खुश|dance|comedy|मज़",
}
places = {
    "beach": "beach|sea shore|समुद्र",
    "school": "school|classroom|स्कूल|पाठशाला",
    "forest": "forest|jungle|park|woods|जंगल",
    "city": "city|street|town|शहर|traffic",
    "village": "village|farm|गाँव|गांव|खेत|gaon",
}
genres = {
    "horror": "horror|ghost|spooky|भूत",
    "comedy": "funny|comedy|joke|मजाक|हास्य",
    "education": "teach|school|learn|lesson|पढ़",
    "motivation": "motivat|inspir|जीत",
    "action": "action|chase|sprint|race",
}
roles = {
    "girl": r"\bgirl\b|लड़की",
    "boy": r"\bboy\b|लड़का",
    "farmer": "farmer|किसान",
    "teacher": "teacher|अध्यापक",
    "rabbit": "rabbit|bunny|खरगोश",
    "cat": r"\bcat\b|बिल्ली",
    "dog": r"\bdog\b|puppy|कुत्ता",
    "goat": "goat|बकरी",
    "buffalo": "buffalo|भैंस",
}


def pick(options, text, default=""):
    return next((k for k, v in options.items() if re.search(v, text, re.I)), default)


speech = re.compile(
    r"""(?:([\w\u0900-\u097f-]+)\s*(?:[:：]|says?|बोला|बोली)\s*)?["“]([^"”\n]+)["”]""",
    re.I,
)


def plan(p):
    brief = p.prompt.replace("*", "")
    p.genre = p.genre or pick(genres, brief, "story")
    base = pick(places, brief, "village")
    if not p.scenes:
        p.title = " ".join(brief.split()[:8])
        times = list(
            re.finditer(
                r"(\d+)\s*[-–—]\s*(\d+)\s*(?:seconds?|secs?|s|सेकंड)?\s*:", brief, re.I
            )
        )
        photos = {}
        if p.auto_timing and p.photos:
            rows = [row for row in p.prompt.splitlines() if row.strip()]
            if max(p.photos) > len(rows):
                raise ValueError("Choose a script line for each photo.")
            parts = []
            for number, row in enumerate(rows, 1):
                chunks = script_parts(row.replace("*", ""))
                if number in p.photos:
                    photos[len(parts)] = p.photos[number]
                    # Keep a continuous camera move across the entire selected line.
                    parts.append((" ".join(text for text, _ in chunks), 1))
                else:
                    parts.extend(chunks)
            if len(parts) > 60:
                raise ValueError("Use at most 60 scenes.")
        elif p.auto_timing:
            parts = script_parts(brief)
        elif times:
            parts = [
                (
                    brief[
                        m.end() : times[i + 1].start() if i + 1 < len(times) else None
                    ],
                    max(1, int(m[2]) - int(m[1])),
                )
                for i, m in enumerate(times)
            ]
        else:
            chunks = re.split(
                r"\s*(?:\n+|;|\bthen\b|\bphir\b|फिर|(?<=[.!।])\s+(?=[A-Z]))\s*",
                brief,
                flags=re.I,
            )
            chunks = [x for x in chunks if x.strip()] or [brief]
            parts = [(x, 1) for x in chunks]
        count = len(parts) if p.auto_timing else min(len(parts), p.seconds, 60)
        if len(parts) > count:
            parts = parts[: count - 1] + [
                (" ".join(t for t, _ in parts[count - 1 :]), 1)
            ]
        total = sum(n for _, n in parts)
        left = count if p.auto_timing else p.seconds
        for idx, (piece, weight) in enumerate(parts):
            n = max(1, min(left - len(parts) + idx + 1, round(weight * left / total)))
            left -= n
            total -= weight
            lines = []
            for m in speech.finditer(piece):
                name = m[1] or pick(roles, piece, "Narrator")
                text = m[2].strip()
                if not text:
                    continue
                lang = (
                    "hi"
                    if re.search(
                        r"[\u0900-\u097F]|\b(hai|kya|mera|meri|aap|kaise|yaar|nahi|kar|bhai|malik|mein|hoon|se|dila|tanne|ke)\b",
                        text,
                        re.I,
                    )
                    else "en"
                )
                gender = (
                    "f"
                    if re.search(
                        "girl|woman|mother|priya|rani|tara|meera|रिया|लड़की|goat|cat",
                        name,
                        re.I,
                    )
                    else "m"
                )
                lines.append(Line(text=text, speaker=name, voice=lang + "-" + gender))
            while n > 60:
                p.scenes.append(Scene(prompt=piece.strip(), seconds=60, dialogue=lines))
                lines = []
                n -= 60
            p.scenes.append(
                Scene(
                    prompt=piece.strip(),
                    seconds=n,
                    dialogue=lines,
                    source=photos.get(idx),
                    animate_photo=idx in photos,
                )
            )
    cast = []
    for s in p.scenes:
        desc = s.prompt or brief
        s.environment = s.environment or pick(places, desc, base)
        s.action = s.action or pick(actions, desc, "idle")
        s.emotion = s.emotion or pick(
            moods, desc, "scared" if p.genre == "horror" else "calm"
        )
        named = s.dialogue[0].speaker if s.dialogue else ""
        subject = next(
            (
                x
                for x in cast
                if re.search(r"(?<!\w)" + re.escape(x) + r"(?!\w)", desc, re.I)
            ),
            None,
        )
        name_match = re.search(
            r"\b([A-Z][a-z]+)\s+(?:walks|runs|dances|sits|waves|falls|laughs|looks|is)\b",
            desc,
        )
        s.actor = (
            s.actor
            or named
            or subject
            or (name_match[1] if name_match else pick(roles, desc))
            or (cast[0] if cast else "Lead")
        )
        s.camera = s.camera or (
            "reaction"
            if s.emotion in ("laugh", "surprised")
            else "track"
            if s.action in ("run", "walk")
            else "wide"
            if s.action in ("sit", "dance", "fall")
            else "close"
            if named
            else "wide"
        )
        s.sound = s.sound or (
            "laugh"
            if s.emotion == "laugh"
            else {
                "fall": "thump",
                "walk": "steps",
                "run": "steps",
                "dance": "steps",
            }.get(s.action, "ambience")
        )
        for name in [s.actor] + [l.speaker for l in s.dialogue]:
            if name not in cast:
                cast.append(name)
        for line in s.dialogue:
            line.emotion = line.emotion or pick(moods, line.text, s.emotion)
    if len(cast) > 6:
        raise ValueError("Use up to six named characters per cartoon.")
    if len(p.scenes) > 60:
        raise ValueError("Use at most 60 scenes.")
    if not p.characters:
        p.characters = ", ".join(cast)
    if p.auto_timing:
        set_timing(p)
    return cast
