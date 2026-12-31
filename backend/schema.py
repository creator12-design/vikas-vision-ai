import re
from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, model_validator

Asset = Annotated[str, Field(pattern=r"^[a-f0-9]{32}\.(mp4|png|wav|mp3)$")]


class Input(BaseModel):
    model_config = ConfigDict(extra="forbid", str_max_length=4000, allow_inf_nan=False)


class Line(Input):
    emotion: str = ""
    text: str = Field(min_length=1, max_length=600)
    voice: Literal["hi-f", "hi-m", "en-f", "en-m"] = "en-f"
    start: float = Field(0, ge=0, le=300)
    speaker: str = "Narrator"


class Scene(Input):
    animate_photo: bool = False
    actor: str = ""
    action: str = ""
    emotion: str = ""
    environment: str = ""
    prompt: str = ""
    camera: str = ""
    sound: str = ""
    seconds: int = Field(5, ge=1, le=60)
    source: Asset | None = None
    dialogue: list[Line] = Field(default_factory=list, max_length=30)
    trim: float = Field(0, ge=0, le=300)
    speed: float = Field(1, ge=0.25, le=4)
    caption: str = ""


class Project(Input):
    photos: dict[
        Annotated[int, Field(ge=1, le=60)],
        Annotated[str, Field(pattern=r"^[a-f0-9]{32}\.png$")],
    ] = Field(default_factory=dict, max_length=60)
    auto_timing: bool = False
    title: str = "Untitled"
    prompt: str = ""
    negative: str = "blurry, distorted, watermarks, text"
    characters: str = ""
    style: str = "Cinematic"
    light: str = "Natural light"
    motion: str = "Smooth motion"
    model: Literal["wan", "vace", "blender", "cartoon"] = "wan"
    genre: str = ""
    soundtrack: bool = True
    ratio: Literal["16:9", "9:16", "1:1", "21:9"] = "16:9"
    seconds: int = Field(5, ge=1, le=300)
    seed: int = Field(42, ge=0, le=2147483647)
    steps: int = Field(30, ge=1, le=80)
    frames: Literal[17, 33, 49, 65, 81] = 81
    native: Literal[240, 320, 480] = 480
    resolution: Literal[480, 720, 1080] = 480
    fps: Literal[16, 24, 25, 30, 60] = 24
    low_memory: bool = True
    control_strength: float = Field(0.75, ge=0, le=2)
    edit_control: Literal["edges", "source"] = "edges"
    enhance: bool = False
    hook: bool = False
    consent: bool = False
    transition: Literal["cut", "fade"] = "cut"
    subtitles: Literal["off", "dialogue", "whisper"] = "dialogue"
    image: Asset | None = None
    video: Asset | None = None
    overlay: Asset | None = None
    music: Asset | None = None
    effect: Asset | None = None
    effect_start: float = Field(0, ge=0, le=300)
    music_volume: float = Field(0.25, ge=0, le=2)
    voice_volume: float = Field(1, ge=0, le=2)
    effect_volume: float = Field(0.7, ge=0, le=2)
    scenes: list[Scene] = Field(default_factory=list, max_length=60)

    @model_validator(mode="before")
    @classmethod
    def default_timing(cls, data):
        if (
            isinstance(data, dict)
            and data.get("model") == "cartoon"
            and "seconds" not in data
        ):
            return {"auto_timing": True, **data}
        return data

    @model_validator(mode="after")
    def validate_project(self):
        if not self.auto_timing and sum(s.seconds for s in self.scenes) > 300:
            raise ValueError("Storyboard exceeds five minutes")
        for s in self.scenes:
            if not self.auto_timing and any(d.start >= s.seconds for d in s.dialogue):
                raise ValueError("Dialogue must start within its scene")
        if re.search(
            r"non.?consensual|deepfake|child porn|nude minor|revenge porn|बाल अश्लील",
            self.model_dump_json(),
            re.I,
        ):
            raise ValueError("Unsafe content blocked")
        return self

    def assets(self):
        return [
            (a, ext)
            for a, ext in [
                (self.image, "png"),
                (self.overlay, "png"),
                (self.video, "mp4"),
                (self.music, "wav mp3"),
                (self.effect, "wav mp3"),
            ]
            + [(s.source, "mp4 png") for s in self.scenes]
            + [(photo, "png") for photo in self.photos.values()]
            if a
        ]
