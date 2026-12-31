# Vikas Vision AI

A single-user React and FastAPI studio for generating short Wan clips, assembling storyboards, editing uploaded media and exporting MP4. Local jobs run serially in isolated Python processes. SQLite holds the queue, project history and current draft. Each process releases its model memory when it exits.

## Upload Multiple Photos

Open **Upload Multiple Photos** in Simple mode. Drop or browse for JPG, PNG and WebP images. Drag cards to reorder them or use the arrows. Replace and delete affect the current selection. The server keeps earlier files for project history. The library uses ordered batches with no photo-count ceiling. Existing per-upload size, pixel, request-rate and available storage limits apply. Keep the tab open while uploading.

Write each named dialogue on its own line. Brackets denote silent action. Plain narration is read aloud when Voiceover is enabled.

    [Tara looks towards the window.]
    Tara: बारिश शुरू हो गई!
    The rain taps against the glass.

The original spoken text feeds Piper and captions directly. Photo Studio accepts 4,000 characters, up to 60 shots and five minutes per video. Use **Projects** to reopen completed jobs. Regenerate selects a new diffusion seed. The browser saves the current selection and script for this tab.

### Rendering machine

Use the same Studio version on the GPU worker and desktop. Install the project's AI requirements and CUDA-enabled PyTorch on the rendering machine. Provide complete local model directories including tokenizers and processors. See .env.example for absolute path overrides. The photo mode loads these two models from disk only.

* PHOTO_VISION_MODEL defaults to models/photo-vision. Use Qwen2.5-VL-3B-Instruct in Transformers format. The model captions the uploads, then compares candidates with each shot and the original script. A missing match fails the job.
* PHOTO_VIDEO_MODEL defaults to models/photo-wan. Use Wan-AI/Wan2.1-I2V-14B-480P-Diffusers. Each scene starts from a selected uploaded image. Longer shots continue from the previous generated frame. Results can drift in appearance, movement and detail. Review the preview and scene assignments before use.
* Install the Piper voices on the worker for narration. For optional named-speaker lip-sync, configure a compatible Wav2Lip installation with its own Python environment, checkpoint, face_detection/detection/sfd/s3fd.pth, writable temp folder and ffmpeg on PATH. Use one visible speaking face per shot. Narration stays off camera.
* For remote rendering configure WORKER_URL and WORKER_TOKEN on the desktop and VISION_TOKEN on the worker as described below. The worker receives the full selected gallery and script when you submit. Check **/api/photo-support** for prerequisites. The check does not run inference or measure GPU capacity.

Tests include python -m tests.photo_smoke for the encoder with model test doubles and python -m tests.mp4_flow for the UI. Real GPU inference and lip-sync require the above environment.

## Start here

On this Windows checkout, after setup, double-click **start.bat** and open http://127.0.0.1:8000. Keep the terminal open. Stop with Ctrl+C. If the server is already running, open the address directly.

For a fresh installation use 64-bit Python 3.11 or 3.12 and Node.js 22 with npm. Install Git and a system FFmpeg build including libx264 and libass if the bundled imageio binary lacks these filters. Install a font supporting Devanagari for Hindi captions. Put model caches and private footage outside synchronized folders when possible. Copy .env.example to .env and set absolute paths for HF_HOME and VISION_DATA before starting. SQLite initializes automatically.

| Environment | Editor only | Editor and AI libraries |
| --- | --- | --- |
| Windows | setup.bat | setup.bat -AI |
| Linux | bash setup.sh | bash setup.sh --ai |

These commands install dependencies, build the interface and start the local server. No paid API key is required. For NVIDIA, install a compatible driver and CUDA build of torch and torchvision in the virtual environment using the [PyTorch selector](https://pytorch.org/get-started/locally/) before installing ai_engine/requirements.txt. Check torch.cuda.is_available() in that environment. Windows may require the Microsoft Visual C++ runtime. A CPU build cannot use CUDA.

For manual installation run from the repository root.

~~~sh
python -m venv .venv
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
# Linux instead
# source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pip install -r ai_engine/requirements.txt
npm ci
npm run build
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
~~~

Use one Uvicorn process per data directory. For development, run npm run dev in a second terminal. Rebuild and restart after frontend changes if serving the static build.

## Using the studio

Simple mode runs local procedural 3D cartoons with Three.js, Node 22, Playwright Core and Microsoft Edge. Install the AI dependencies for Piper speech. The Windows portable Node runtime is autodetected, or install Node on PATH. Set BROWSER_CHANNEL for a different installed Chromium channel. The packaged music and ambience were created with Sound. No external video service is used by this mode.

Write one action or speaker line per row. No timestamps are needed.
Expand **Script mein photo lagayein** to attach a JPG, PNG or WebP to each selected line. Each selected line becomes a single continuous shot with a slow camera zoom over the photo. Speech still controls timing. Photos stay on the local Studio server for reuse. Removing a photo from the script detaches it. This effect does not animate faces or bodies. Other lines use the local cartoon renderer.

    Meera waves outside a school.
    Meera: Good morning!
    Ravi: इतनी जल्दी?

The storyboard estimates time from speech and action. Generation measures each recorded line, adds pauses, then sets each scene to whole seconds. Unlabelled directions are visual cues. Use a speaker label such as Narrator for voiceover. Limits are 4,000 script characters, 600 characters per dialogue line, 60 scenes, 60 seconds per scene and five minutes total. Split longer scripts into parts.

In Editor choose 3D Cartoon and Plan story. Edit the resulting scenes and dialogue, then generate. Use Regenerate for a previously rendered scene after changing its script. Local planning uses keyword and timing rules with a small cast and five settings. It cannot depict arbitrary objects, deliver a guaranteed accent or infer every unquoted conversation. Auto enhance uses Qwen when installed. For Hindi, Hinglish and Haryanvi try Devanagari spellings and review the selected voice. The mouth shapes follow recorded audio energy and frequency bands. Pitch and tempo approximate emotion. Imported cuts keep their lengths. Extend a cut if the new dialogue needs more time. Music from an upload replaces the default music. Wan and VACE require separate model setup.

Every submission in simple mode starts a new text-to-video job. Video generation, scene regeneration and MP4 export in the editor also download the completed MP4 automatically. Keep the tab open. Refreshing the same tab resumes the pending download. The preview offers a manual download if the browser blocks automatic saving. Imported and previous projects stay in Projects and are never substituted for new prompts. Script and voice jobs do not trigger MP4 downloads. New AI footage requires a configured inference environment. The Editor can export your own media locally without model downloads.

1. To edit without AI, open Scenes, add a scene and attach a PNG, JPEG, WebP or MP4. Add more scenes, set durations, change order, trim from a start time, and choose speed. To remove a middle section use two scenes with the same source and different start times. The output holds the last frame if a clip is shorter than requested. Choose cut or a fade through black.
2. In Audio, add dialogue in speaking order and pick a voice for every line. Add a music bed and an optional effect timed from project start. Use only authorized assets. Dialogue mode burns in captions and exports SRT. Whisper mode transcribes the mixed track instead, including uploaded speech. Music can reduce recognition quality.
3. Confirm rights and consent. Export MP4 renders attached scenes locally. Set output FPS, size and native generation size in Settings. The export fits the selected ratio by center cropping. Higher resolutions use Lanczos scaling. The 480, 720 and 1080 labels indicate the short edge. Diffusion dimensions round to multiples of 16. Uploads are limited to 100 MiB including multipart overhead and five minutes.
4. For AI, enter a visual prompt or use Plan story with a Hindi, English or Hinglish idea. Qwen writes editable visual instructions, timings, sound cues, dialogue, camera notes and a shared character description. Review all generated instructions. Auto enhance replans from the main prompt. Turn it off to preserve your storyboard. Audio cues are notes for choosing your own effects.
5. Pick Wan for text or VACE for reference images and video edits. VACE can condition on source edges for restyling or original frames for closer structure. Adjust conditioning strength. A shared image and description can improve continuity. Neither identity, lip movement, background replacement nor exact physics is guaranteed. Use Regenerate on a scene to drop its previous source. Generate fills all missing sources and reuses attached clips. Clear a scene source to generate a new one from its edited prompt.
6. Projects restores prior requests and successful results. Save draft persists one working copy. Generated files and uploads remain in VISION_DATA until removed by the operator. Back up this directory before maintenance.

## Models and compute

Plan story and Auto enhance use a local Qwen installation only. To avoid large automatic downloads, install it explicitly when ready with `python -m scripts.download qwen` (about 6 GB for the default checkpoint). The installer and studio share HF_HOME. If a download is interrupted, rerun the same command. A local QWEN_MODEL directory can also point to an existing complete checkpoint. Manual scene editing and Export MP4 work without Qwen. For AI video, the worker checks CUDA availability before planning scenes. Disabling Auto enhance alone does not enable Wan on a CPU-only machine.

The local AI install loads weights lazily and may need substantial network access, disk, RAM and VRAM. Check available storage before downloading any checkpoint. Large caches can consume tens of GB. Download only what you need. In an activated environment run one or more of these commands.

~~~sh
python -m tests.check_ai
python -m scripts.download en-f en-m hi-f hi-m
python -m scripts.download wan
python -m scripts.download vace
python -m scripts.download qwen
python -m scripts.download whisper
~~~

See the [Wan integration](https://huggingface.co/docs/diffusers/api/pipelines/wan), [Wan weights](https://huggingface.co/Wan-AI/Wan2.1-T2V-1.3B-Diffusers), [VACE](https://huggingface.co/Wan-AI/Wan2.1-VACE-1.3B-diffusers), [Qwen](https://huggingface.co/Qwen/Qwen2.5-3B-Instruct), [Piper voices](https://huggingface.co/rhasspy/piper-voices) and [Whisper](https://huggingface.co/Systran/faster-whisper-small). Review individual model, voice, code and dataset licenses before use or distribution. No voice cloning is provided.

For an initial CUDA smoke test choose 240, 17 frames, 10 steps and a one-second scene. Sequential offloading minimizes GPU memory at a speed cost. Disabling it uses model-level offload. VAE tiling is enabled. Set ALLOW_CPU=1 only if prepared for extremely slow float32 inference and high memory use. QWEN_MODEL can select another compatible instruction checkpoint. QWEN_4BIT=1 requires a supported bitsandbytes installation. Video quantization is not implemented.

Wan generates at 16 FPS with up to 81 sampled frames per clip. The extra end frame is discarded to make exact whole seconds. Longer requests stitch successive clips. A 300-second project needs at least 60 diffusion calls. Each scene is limited to 60 seconds. Seeds vary per clip. No native five-minute inference or guaranteed seamless motion. Progress comes from completed diffusion steps and media stages. Model downloads can pause progress.

Blender mode is an explicitly labeled procedural cube test. Install Blender on PATH or set BLENDER to the executable. This mode ignores visual prompts and runs Cycles on CPU. It is never used as a fallback for a failed AI job.

## Private remote worker

Run this same backend with AI dependencies and CUDA on a trusted GPU host. Set VISION_TOKEN to a long random secret there, leave WORKER_URL unset and keep port 8000 private. Use an authenticated SSH tunnel or a TLS proxy. For example, forward a remote loopback server using ssh -N -L 9000:127.0.0.1:8000 user@gpu-host. On the desktop set WORKER_URL=http://127.0.0.1:9000 and WORKER_TOKEN to the same secret. Leave desktop VISION_TOKEN empty. For HTTPS configure VISION_HOSTS on the worker with its exact host name, comma-separated with localhost and 127.0.0.1. Restart both processes.

The desktop transmits project text and media for AI jobs, including voice and story requests. Output and input copies persist on both machines. Render stays local and needs local speech dependencies for dialogue. Worker authentication uses Bearer headers. Cancellation of a remote job is best effort after the worker has returned an ID. Verify the upstream queue if connectivity fails. The optional notebooks/wan.ipynb runs a standalone Colab test. GPU allocation, session lifetime and free capacity are not guaranteed.

## API and testing

See /docs on the running server for schemas. POST multipart field file to /api/upload, then use the returned file identifier. Send JSON to /api/generate, /api/image-to-video, /api/edit-video, /api/generate-script, /api/generate-voice or /api/render. Example for a consenting user with a GPU configured:

~~~json
{"prompt":"A kingfisher flying over a river at dawn","auto_timing":true,"seed":42,"model":"wan","consent":true}
~~~

Follow job_id via GET /api/status/{id} or /api/events/{id} (SSE). POST the job_id object to /api/cancel. Fetch result.file or result.srt from /api/download/{filename}. GET /api/models, /api/hardware and /api/projects list configuration, local hardware and history. Model IDs describe configured sources, not downloaded weights. Use GET and PUT /api/draft for the current project.

~~~sh
python -m unittest discover -s tests -v
python -m tests.check_ai
python -m tests.voice_smoke
npm run build
node tests/browser.mjs
~~~

The browser check uses an already running server and Edge, with BROWSER_CHANNEL configurable. It writes desktop and narrow screenshots under outputs. Core tests use temporary synthetic media solely as editor test inputs.

## Optional LoRA

Use only licensed and consented, consistently framed MP4 clips paired with matching UTF-8 .txt captions. The last file in alphabetical order is held out. Provide at least two clips. Edit training/config.json for spatial multiples of 16 and frame counts of 4n+1. Run python -m training.train DATASET --licensed to validate and prepare a manifest. Add --train for experimental single-GPU BF16 Wan adapter training. This requires substantial GPU and CPU memory. No foundation training is attempted. Use --resume DATASET/checkpoint-25 with the same configuration to restore optimizer and adapter state. Each checkpoint contains a validation flow loss, adapter and resume file. For inference testing set WAN_LORA to the checkpoint directory and restart. Compare a held-out prompt with the same seed before and after enabling it. A single validation loss is insufficient to judge motion or safety.

## Docker and operating limits

Build with docker build -t vision . or add --build-arg AI=1. Run docker run --rm -p 127.0.0.1:8000:8000 -v vision-data:/studio/outputs -v vision-models:/studio/models vision. GPU containers also require compatible CUDA PyTorch, NVIDIA Container Toolkit and --gpus all. Never include secrets in the build context.

Keep the desktop server on loopback. This is a trusted single-user tool. Origin and host checks, bounded inputs, consent flags, basic text filtering, upload decoding, generated filenames, a per-process rate limit and shell-free subprocesses provide partial protection. There is no comprehensive visual moderation, identity verification, tenant isolation, malware scanning or public account management. Do not expose it as a public service. Do not upload private or untrusted assets. Stop jobs before shutdown. Abrupt cancellation can leave temporary files. Review server logs locally for errors. Model-generated JSON may fail validation. Retry with a shorter brief. Emotional voice synthesis and lip sync are not integrated.

## Restored cartoon source

The separate animation example lives in outputs/reel. The original finished Buffalo-Reel.mp4 stays in the workspace root, outside the code backup. Its separate score and voice tracks were deleted. To rerender the example with the preserved soundtrack, keep that original in the root, install the AI libraries for PyAV, then run the commands below with Edge installed. The first step estimates the mouth animation from mixed audio, so timing may differ from the original. The resulting MP4 goes in outputs.

~~~sh
python -m outputs.reel.envelope
node outputs/reel/render.mjs full
python -m outputs.reel.export
~~~

To run the isolated browser download tests after building the UI, run python -m tests.mp4_flow with Node.js on PATH. The tests supply an image to exercise the video renderer without downloading weights.
