import json
import os
from pathlib import Path

from backend.core import MODELS
from backend.schema import Scene


def local_qwen():
    name = MODELS["qwen"]
    missing = (
        "Qwen is not fully installed. Plan story and Auto enhance need its local files. "
        "For manual prompts turn off Auto enhance. To install later, see README.md under Models and compute."
    )
    folder = Path(name)
    if not folder.is_dir():
        from huggingface_hub import snapshot_download

        try:
            folder = Path(snapshot_download(name, local_files_only=True))
        except (OSError, ValueError) as exc:
            raise RuntimeError(missing) from exc
    files = ["config.json", "tokenizer_config.json"]
    if not (folder / "tokenizer.json").is_file():
        files.extend(["vocab.json", "merges.txt"])
    for weight in ("model.safetensors", "pytorch_model.bin"):
        index = folder / (weight + ".index.json")
        if index.is_file():
            files.extend(
                set(json.loads(index.read_text(encoding="utf8"))["weight_map"].values())
            )
            break
        if (folder / weight).is_file():
            files.append(weight)
            break
    else:
        raise RuntimeError(missing)
    if any(
        not (folder / f).is_file() or not (folder / f).stat().st_size for f in files
    ):
        raise RuntimeError(missing)
    return folder.resolve()


def story(p):
    name = local_qwen()
    import torch
    from transformers import AutoModelForCausalLM, AutoTokenizer

    tok = AutoTokenizer.from_pretrained(name, local_files_only=True)
    kwargs = {"device_map": "auto", "torch_dtype": "auto", "local_files_only": True}
    if os.getenv("QWEN_4BIT") == "1":
        from transformers import BitsAndBytesConfig

        kwargs["quantization_config"] = BitsAndBytesConfig(load_in_4bit=True)
    model = AutoModelForCausalLM.from_pretrained(name, **kwargs)
    rules = """Write a complete timed screenplay for this English, Hindi or Hinglish brief.
Return ONLY JSON with title, characters (one shared visual description string), scenes (array).
Each scene: prompt (detailed English visual direction), camera (close, wide, track or reaction), sound (SFX cue string),
actor (consistent speaker name), action (walk, run, dance, sit, fall, wave, idle), emotion (angry, happy, surprised, scared, laugh or calm), environment (village, city, school, forest, beach),
seconds (integer 1-60), dialogue (array of {speaker,text,start,voice}). Use dialogue only when
appropriate. Use Devanagari for spoken Hindi. Voice must be hi-m, hi-f, en-m or en-f.
start is seconds from scene start. Keep characters consistent. No markdown."""
    budget = "" if p.auto_timing else f"{p.seconds} seconds total. "
    brief = f"{budget}{p.style}. {p.characters}. {p.prompt}"
    if p.hook:
        brief += " Start with an immediate surprising visual hook."
    messages = [
        {"role": "system", "content": rules},
        {"role": "user", "content": brief},
    ]
    inputs = tok.apply_chat_template(
        messages, add_generation_prompt=True, return_tensors="pt"
    ).to(model.device)
    with torch.inference_mode():
        tokens = model.generate(inputs, max_new_tokens=6000, do_sample=False)
    answer = tok.decode(tokens[0, inputs.shape[1] :], skip_special_tokens=True)
    data = json.loads(answer[answer.index("{") : answer.rindex("}") + 1])
    scenes = []
    if p.auto_timing and len(data["scenes"]) > 60:
        raise ValueError("Split this story into projects of at most 60 scenes.")
    left = p.seconds
    for row in data["scenes"][:60]:
        if p.auto_timing:
            left = 60
        if left <= 0:
            break
        row = {
            k: v
            for k, v in row.items()
            if k
            in (
                "prompt",
                "camera",
                "seconds",
                "sound",
                "dialogue",
                "actor",
                "action",
                "emotion",
                "environment",
            )
        }
        row["seconds"] = min(left, 60, max(1, int(row.get("seconds", 5))))
        scene = Scene(**row)
        if not p.auto_timing:
            scene.dialogue = [l for l in scene.dialogue if l.start < scene.seconds]
        scenes.append(scene)
        left -= scene.seconds
    if not scenes:
        raise ValueError("No scenes returned by Qwen. Try a shorter story.")
    if p.auto_timing:
        from cartoon.timing import set_timing

        p.scenes = scenes
        set_timing(p)
        left = 0
    while left and len(scenes) < 60:
        scenes.append(Scene(prompt=scenes[-1].prompt, seconds=min(60, left)))
        left -= scenes[-1].seconds
    if left:
        raise ValueError("Too many short scenes")
    return type(p)(
        **{
            **p.model_dump(),
            "scenes": scenes,
            "title": data["title"],
            "characters": data["characters"],
            "enhance": False,
        }
    )
