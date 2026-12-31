import os
import shutil
import subprocess

from PIL import Image, ImageOps

from backend.core import MODELS, OUT, ROOT, uid
from video_engine.media import dimensions, ff, frames, join


def plan(seconds, limit):
    remaining = seconds * 16
    while remaining:
        take = min(remaining, limit - 1)
        yield take + 1
        remaining -= take


def check_device():
    try:
        import torch
    except ImportError as exc:
        raise RuntimeError(
            "Wan requires PyTorch. Install the AI dependencies or configure a remote GPU worker."
        ) from exc

    cuda = torch.cuda.is_available()
    if not cuda and os.getenv("ALLOW_CPU") != "1":
        raise RuntimeError(
            "Wan needs a CUDA GPU in the current setup. Configure a remote GPU worker or see README.md for very slow CPU mode. "
            "For local editing, open Scenes, attach an image or video and choose Export MP4."
        )
    return cuda


def load(p):
    cuda = check_device()
    import torch
    from diffusers import AutoencoderKLWan, WanPipeline, WanVACEPipeline

    model = MODELS[p.model]
    vae = AutoencoderKLWan.from_pretrained(
        model, subfolder="vae", torch_dtype=torch.float32
    )
    cls = WanVACEPipeline if p.model == "vace" else WanPipeline
    dtype = (
        (torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16)
        if cuda
        else torch.float32
    )
    pipe = cls.from_pretrained(model, vae=vae, torch_dtype=dtype)
    if os.getenv("WAN_LORA") and p.model == "wan":
        pipe.load_lora_weights(os.environ["WAN_LORA"])
    pipe.vae.enable_tiling()
    if cuda and p.low_memory:
        pipe.enable_sequential_cpu_offload()
    elif cuda:
        pipe.enable_model_cpu_offload()
    return pipe


def load_photo_pipeline():
    from backend.albums import settings
    import torch
    from diffusers import WanImageToVideoPipeline, AutoencoderKLWan
    from transformers import CLIPVisionModel

    check_device()
    folder = settings()[1]
    vae = AutoencoderKLWan.from_pretrained(
        folder, subfolder="vae", torch_dtype=torch.float32, local_files_only=True
    )
    encoder = CLIPVisionModel.from_pretrained(
        folder,
        subfolder="image_encoder",
        torch_dtype=torch.float32,
        local_files_only=True,
    )
    pipe = WanImageToVideoPipeline.from_pretrained(
        folder,
        vae=vae,
        image_encoder=encoder,
        torch_dtype=torch.bfloat16 if torch.cuda.is_bf16_supported() else torch.float16,
        local_files_only=True,
    )
    pipe.vae.enable_tiling()
    pipe.enable_model_cpu_offload()
    return pipe


def generate(p, tmp, progress, references=None):
    pending = [s for s in p.scenes if not s.source]
    if not pending:
        return
    w, h = dimensions(p.ratio, p.native, 16)
    total = sum(len(list(plan(s.seconds, p.frames))) for s in pending)
    progress(3, "Loading " + p.model)
    if references is not None:
        if len(references) != len(p.scenes) or len(pending) != len(p.scenes):
            raise ValueError("Every AI shot must have one uploaded reference.")
        pipe = load_photo_pipeline()
    else:
        pipe = None if p.model == "blender" else load(p)
    done = 0
    for i, s in enumerate(p.scenes):
        if s.source:
            continue
        if references is not None:
            with Image.open(OUT / references[i]) as photo:
                anchor = ImageOps.fit(
                    photo.convert("RGB"), (w, h), method=Image.Resampling.LANCZOS
                )
        parts = []
        offset = 0
        for n in plan(s.seconds, p.frames):
            target = tmp / f"part{done}.mp4"

            def step(_, k, t, data, clip=done):
                progress(
                    5 + 70 * (clip + (k + 1) / p.steps) / total,
                    f"Clip {clip + 1}/{total} · step {k + 1}/{p.steps}",
                )
                return data

            if pipe is None:
                blender = shutil.which(os.getenv("BLENDER", "blender"))
                if not blender:
                    raise ValueError("Install Blender or set BLENDER to its executable")
                folder = tmp / str(done)
                folder.mkdir()
                subprocess.run(
                    [
                        blender,
                        "-b",
                        "-t",
                        "4",
                        "-P",
                        str(ROOT / "scripts/blender.py"),
                        "--",
                        str(folder),
                        str(w),
                        str(h),
                        str(n - 1),
                    ],
                    check=True,
                )
                ff(
                    "-framerate",
                    16,
                    "-i",
                    folder / "%04d.png",
                    "-pix_fmt",
                    "yuv420p",
                    target,
                )
            else:
                import imageio_ffmpeg
                import torch

                kwargs = {}
                if references is not None:
                    kwargs["image"] = anchor
                elif p.model == "vace":
                    if p.image:
                        kwargs["reference_images"] = [
                            ImageOps.fit(
                                Image.open(OUT / p.image).convert("RGB"), (w, h)
                            )
                        ]
                    if p.video:
                        video = frames(OUT / p.video, w, h, n, offset)
                        if p.edit_control == "edges":
                            import cv2
                            import numpy as np

                            video = [
                                Image.fromarray(
                                    cv2.Canny(np.asarray(f.convert("L")), 80, 160)
                                ).convert("RGB")
                                for f in video
                            ]
                        kwargs["video"] = video
                        kwargs["mask"] = [Image.new("L", (w, h), 0)] * n
                        kwargs["conditioning_scale"] = p.control_strength
                    if not kwargs:
                        raise ValueError("VACE requires an image or a video")
                prompt = ", ".join(
                    filter(
                        None,
                        [
                            s.prompt or p.prompt,
                            p.characters,
                            s.camera,
                            p.style,
                            p.light,
                            p.motion,
                            "immediate dramatic opening action"
                            if p.hook and i == 0
                            else "",
                        ],
                    )
                )
                output = pipe(
                    prompt=prompt,
                    negative_prompt=p.negative,
                    width=w,
                    height=h,
                    num_frames=n,
                    num_inference_steps=p.steps,
                    generator=torch.Generator("cpu").manual_seed(p.seed + done),
                    callback_on_step_end=step,
                    output_type="np",
                    **kwargs,
                ).frames[0]
                if references is not None:
                    if len(output) != n:
                        raise ValueError("The AI returned an incomplete shot.")
                    anchor = Image.fromarray(
                        (output[-1].clip(0, 1) * 255).astype("uint8")
                    )
                writer = imageio_ffmpeg.write_frames(
                    str(target), (w, h), fps=16, macro_block_size=1
                )
                writer.send(None)
                try:
                    for frame in output[: n - 1]:
                        writer.send((frame.clip(0, 1) * 255).astype("uint8").tobytes())
                finally:
                    writer.close()
            parts.append(target)
            done += 1
            offset += (n - 1) / 16
            progress(5 + 70 * done / total, f"Encoded clip {done}/{total}")
        s.source = uid() + ".mp4"
        join(parts, OUT / s.source, tmp)
