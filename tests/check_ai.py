import inspect

import torch
from diffusers import AutoencoderKLWan, WanPipeline, WanVACEPipeline
from faster_whisper import WhisperModel
from transformers import AutoModelForCausalLM

try:
    from piper_tts import PiperVoice
except ImportError:
    from piper import PiperVoice
assert hasattr(PiperVoice, "synthesize_wav")
assert hasattr(WhisperModel, "transcribe")
assert hasattr(AutoModelForCausalLM, "from_pretrained")
assert hasattr(AutoencoderKLWan, "enable_tiling")
assert hasattr(WanPipeline, "save_lora_weights")
assert "reference_images" in inspect.signature(WanVACEPipeline.__call__).parameters
assert "callback_on_step_end" in inspect.signature(WanPipeline.__call__).parameters
print("AI imports OK. Torch", torch.__version__, "CUDA", torch.cuda.is_available())
