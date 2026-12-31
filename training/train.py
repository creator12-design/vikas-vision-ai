"""Optional single-GPU Wan flow-matching LoRA trainer."""

import argparse
import json
import random
from pathlib import Path

from backend.core import MODELS
from video_engine.media import cv2, frames


def prepare(folder, c):
    data = []
    for video in sorted(folder.glob("*.mp4")):
        caption = " ".join(video.with_suffix(".txt").read_text(encoding="utf8").split())
        cap = cv2.VideoCapture(str(video))
        try:
            if (
                not caption
                or not cap.isOpened()
                or not cap.read()[0]
                or cap.get(7) / max(0.01, cap.get(5)) < c["frames"] / 16
            ):
                raise ValueError(f"Invalid caption or insufficient frames in {video}")
        finally:
            cap.release()
        data.append({"path": str(video.resolve()), "caption": caption})
    if len(data) < 2:
        raise ValueError(
            "Provide at least two licensed captioned videos including a validation clip"
        )
    (folder / "manifest.json").write_text(
        json.dumps(data, ensure_ascii=False), encoding="utf8"
    )
    return data


def train(folder, c, resume):
    import torch
    from diffusers import AutoencoderKLWan, WanPipeline
    from peft import LoraConfig, get_peft_model_state_dict, set_peft_model_state_dict

    data = prepare(folder, c)
    if not torch.cuda.is_available() or not torch.cuda.is_bf16_supported():
        raise ValueError("Training requires a BF16-capable CUDA GPU")
    torch.manual_seed(c["seed"])
    dtype = torch.bfloat16
    vae = AutoencoderKLWan.from_pretrained(
        MODELS["wan"], subfolder="vae", torch_dtype=torch.float32
    )
    pipe = WanPipeline.from_pretrained(MODELS["wan"], vae=vae, torch_dtype=dtype)
    net = pipe.transformer
    for module in (vae, net, pipe.text_encoder):
        module.requires_grad_(False)
    # Cache embeddings and posterior means before allocating GPU space to the transformer.
    pipe.text_encoder.to("cuda")
    with torch.no_grad():
        for item in data:
            item["embed"] = pipe.encode_prompt(
                prompt=item["caption"], device="cuda", do_classifier_free_guidance=False
            )[0].cpu()
        pipe.text_encoder.to("cpu")
        vae.to("cuda")
        mean = torch.tensor(vae.config.latents_mean, device="cuda").view(1, -1, 1, 1, 1)
        std = torch.tensor(vae.config.latents_std, device="cuda").view_as(mean)
        for item in data:
            video = frames(item["path"], c["width"], c["height"], c["frames"])
            pixels = pipe.video_processor.preprocess_video(
                video, height=c["height"], width=c["width"]
            )
            item["x"] = (
                (vae.encode(pixels.cuda()).latent_dist.mode() - mean) / std
            ).cpu()
        vae.to("cpu")
    net.add_adapter(
        LoraConfig(
            r=c["rank"],
            lora_alpha=c["rank"],
            target_modules=["to_q", "to_k", "to_v", "to_out.0"],
        )
    )
    net.to("cuda")
    net.enable_gradient_checkpointing()
    params = [v for v in net.parameters() if v.requires_grad]
    for v in params:
        v.data = v.data.float()
    optimizer = torch.optim.AdamW(params, lr=c["learning_rate"])
    start = 0
    if resume:
        state = torch.load(resume / "resume.pt", map_location="cpu", weights_only=True)
        set_peft_model_state_dict(net, state["adapter"])
        optimizer.load_state_dict(state["optimizer"])
        start = state["step"]

    def loss(item):
        x = item["x"].cuda()
        noise = torch.randn_like(x)
        sigma = torch.rand(1, device="cuda")
        with torch.autocast("cuda", dtype=dtype):
            pred = net(
                hidden_states=((1 - sigma) * x + sigma * noise).to(dtype),
                timestep=sigma * 1000,
                encoder_hidden_states=item["embed"].cuda(),
                return_dict=False,
            )[0]
        return (pred.float() - noise + x).square().mean()

    for step in range(start + 1, c["steps"] + 1):
        net.train()
        optimizer.zero_grad(set_to_none=True)
        value = loss(random.Random(c["seed"] + step).choice(data[:-1]))
        value.backward()
        torch.nn.utils.clip_grad_norm_(params, 1.0)
        optimizer.step()
        if step % c["save_every"] == 0 or step == c["steps"]:
            dest = folder / f"checkpoint-{step}"
            dest.mkdir(exist_ok=True)
            net.eval()
            with torch.no_grad(), torch.random.fork_rng():
                torch.manual_seed(c["seed"])
                val = loss(data[-1]).item()
            adapter = get_peft_model_state_dict(net)
            WanPipeline.save_lora_weights(str(dest), transformer_lora_layers=adapter)
            torch.save(
                dict(adapter=adapter, optimizer=optimizer.state_dict(), step=step),
                dest / "resume.pt",
            )
            (dest / "metrics.json").write_text(
                json.dumps(dict(train=value.item(), validation=val, config=c))
            )


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("folder", type=Path)
    parser.add_argument(
        "--config", type=Path, default=Path(__file__).with_name("config.json")
    )
    parser.add_argument("--licensed", action="store_true", required=True)
    parser.add_argument("--train", action="store_true")
    parser.add_argument("--resume", type=Path)
    args = parser.parse_args()
    c = json.loads(args.config.read_text())
    if args.train:
        train(args.folder, c, args.resume)
    else:
        print(len(prepare(args.folder, c)), "clips validated")
