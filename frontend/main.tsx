import React, { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  House,
  PanelsTopLeft,
  History,
  Settings2,
  Cpu,
  Plus,
  Clapperboard,
  WandSparkles,
  Download,
  Film,
  ImagePlus,
  Trash2,
  RotateCw,
  Save,
  AudioLines,
  Square,
  ChevronRight,
  MonitorPlay,
  Layers,
  ArrowUpRight,
  BookOpen,
  Play,
} from "lucide-react";
import "./style.css";
import { VideoReview } from "./VideoReview";
import { Quick, downloadMp4 } from "./Quick";

type Obj = Record<string, any>;
const media = (file: string) => "/api/download/" + file;
async function api(url: string, body?: any, method = "POST"): Promise<any> {
  const res = await fetch(
    "/api/" + url,
    body === undefined
      ? {}
      : body instanceof FormData
        ? { method, body }
        : {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          },
  );
  if (res.status===429 && url==="photo-video") {
    await new Promise(resolve=>setTimeout(resolve,1000*Number(res.headers.get("Retry-After")||60)));
    return api(url,body,method);
  }
  const data = await res.json();
  if (!res.ok)
    throw Error(
      typeof data.detail === "string"
        ? data.detail
        : JSON.stringify(data.detail),
    );
  return data;
}
const blank = (prompt = "", seconds = 5) => ({
  prompt,
  seconds,
  camera: "",
  sound: "",
  source: null,
  trim: 0,
  speed: 1,
  dialogue: [],
  caption: "",
});
const presets: Obj = {
  "YouTube Shorts": "9:16",
  "Instagram Reels": "9:16",
  YouTube: "16:9",
  Square: "1:1",
  Cinema: "21:9",
};
const voices = {
  "en-f": "English · Female",
  "en-m": "English · Male",
  "hi-f": "Hindi · Female",
  "hi-m": "Hindi · Male",
};
const pages = ["Home", "Studio", "Projects", "Hardware", "Settings"];
const pendingKey = "vision.pendingMp4";
const videoActions = new Set([
  "photo-video",
  "generate",
  "image-to-video",
  "edit-video",
  "render",
]);
function App() {
  const [simple, setSimple] = useState(true);
  const [page, go] = useState(1),
    [p, set] = useState<Obj>(),
    [hw, hardware] = useState<Obj>({}),
    [jobs, history] = useState<Obj[]>([]),
    [job, status] = useState<Obj>({}),
    [note, msg] = useState(""),
    [i, select] = useState(0),
    [tab, change] = useState(0),
    [file, preview] = useState(""),
    [mode, modeSet] = useState(0);
  const sending = useRef(false);
  const stream = useRef<EventSource | null>(null);
  function refresh() {
    api("projects").then(history).catch(report);
    api("hardware").then(hardware).catch(report);
  }
  function report(e: any) {
    msg(e.message);
  }
  useEffect(() => {
    refresh();
    api("draft").then(set).catch(report);
    const pending = sessionStorage.getItem(pendingKey);
    if (pending) watch(pending);
    else
      api("projects")
        .then((rows) => {
          const active = rows.find((r: Obj) =>
            ["running", "queued"].includes(r.state),
          );
          if (active && !stream.current) watch(active.id);
        })
        .catch(report);
    return () => stream.current?.close();
  }, []);
  function watch(id: string) {
    stream.current?.close();
    const ev = (stream.current = new EventSource("/api/events/" + id));
    ev.onerror = async () => {
      if (stream.current !== ev || ev.readyState !== EventSource.CLOSED) return;
      try {
        const row = await api("status/" + id);
        if (stream.current !== ev) return;
        if (["running", "queued"].includes(row.state)) {
          setTimeout(() => {
            if (stream.current === ev) watch(id);
          }, 1500);
        } else finish(row);
      } catch (e) {
        if (stream.current !== ev) return;
        if (sessionStorage.getItem(pendingKey) === id)
          sessionStorage.removeItem(pendingKey);
        status({});
        report(e);
      }
    };
    ev.onmessage = (e) => {
      const row = JSON.parse(e.data);
      finish(row);
    };
    function finish(row: Obj) {
      if (stream.current !== ev || row.id !== id) return;
      status(row);
      if (!["running", "queued"].includes(row.state)) {
        ev.close();
        stream.current = null;
        const download = sessionStorage.getItem(pendingKey) === id;
        if (download) sessionStorage.removeItem(pendingKey);
        refresh();
        if (row.kind === "generate-script") preview("");
        if (row.result?.file) preview(row.result.file);
        if (
          download &&
          row.state === "done" &&
          row.result?.file?.endsWith(".mp4")
        )
          downloadMp4(row.result.file);
        if (row.result?.project) {
          set(row.result.project);
          api("draft", row.result.project, "PUT").catch(report);
          select(0);
          change(1);
        }
        if (row.state === "failed") msg(row.message);
      }
    }
  }
  if (!p) return <main>{note || "Opening studio…"}</main>;
  const busy = ["running", "queued"].includes(job.state),
    scenes: Obj[] = p.scenes,
    s = scenes[i],
    duration = scenes.reduce((n, v) => n + v.seconds, 0) || p.seconds;
  const patch = (v: Obj) => set((old) => ({ ...old, ...v }));
  function edit(v: Obj) {
    patch({ scenes: scenes.map((a, j) => (j === i ? { ...a, ...v } : a)) });
  }
  async function run(kind: string, data = p!, quick = false) {
    if (sending.current || busy) return;
    if (kind !== "generate-voice" && kind !== "photo-video") data = { ...data, auto_timing: true };
    if (kind === "generate-script") data = { ...data, scenes: [] };
    sending.current = true;
    try {
      msg("");
      if (!quick) await api("draft", data, "PUT");
      const r = await api(kind, data);
      status({ id: r.job_id, state: "queued", message: "Queued", progress: 0 });
      if (videoActions.has(kind)) {
        preview("");
        sessionStorage.setItem(pendingKey, r.job_id);
      }
      watch(r.job_id);
    } catch (e) {
      report(e);
    } finally {
      sending.current = false;
    }
  }
  function field(
    label: string,
    k: string,
    opts?: any,
    obj: Obj = p!,
    update = patch,
  ) {
    let val = obj[k];
    return (
      <label>
        {label}
        {opts ? (
          <select
            value={val}
            onChange={(e) =>
              update({
                [k]: typeof val === "number" ? +e.target.value : e.target.value,
                ...(k === "model" && e.target.value !== "vace"
                  ? { image: null, video: null }
                  : {}),
              })
            }
          >
            {(Array.isArray(opts)
              ? opts.map((x) => [x, x])
              : Object.entries(opts)
            ).map(([v, t]: any) => (
              <option key={v} value={v}>
                {t}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={typeof val === "number" ? "number" : "text"}
            step="any"
            value={val ?? ""}
            onChange={(e) =>
              update({
                [k]: typeof val === "number" ? +e.target.value : e.target.value,
              })
            }
          />
        )}
      </label>
    );
  }
  function tick(label: string, k: string) {
    return (
      <label className="tick">
        <input
          type="checkbox"
          checked={p![k]}
          onChange={(e) => patch({ [k]: e.target.checked })}
        />
        {label}
      </label>
    );
  }
  function upload(
    label: string,
    k: string,
    accept: string,
    obj = p!,
    update = patch,
  ) {
    return (
      <div className="upload">
        <label>
          <ImagePlus size={16} />
          {obj[k] ? "Replace " + label : label}
          <input
            type="file"
            accept={accept}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                msg("Uploading…");
                const form = new FormData();
                form.append("file", f);
                const r = await api("upload", form);
                update({ [k]: r.file });
                msg("");
              } catch (e) {
                report(e);
              }
            }}
          />
        </label>
        {obj[k] && (
          <>
            <a href={media(obj[k])} target="_blank">
              View
            </a>
            <button
              aria-label="Remove file"
              onClick={() => update({ [k]: null })}
            >
              ×
            </button>
          </>
        )}
      </div>
    );
  }
  function reorder(delta: number) {
    const next = [...scenes];
    [next[i], next[i + delta]] = [next[i + delta], next[i]];
    patch({ scenes: next });
    select(i + delta);
  }
  function add() {
    select(scenes.length);
    patch({
      scenes: [
        ...scenes,
        blank(scenes.length ? "" : p!.prompt),
      ],
    });
    change(1);
  }
  function restore(row: Obj) {
    const result = JSON.parse(row.result || "null");
    if (row.kind==="photo-video") {
      if (busy) return;
      const request=JSON.parse(row.request);
      const {seed,consent,...draft}=request;
      sessionStorage.setItem("vision.photoMode","open");
      sessionStorage.setItem("vision.photoDraft",JSON.stringify(draft));
      status({...row,request,result});
      preview(result?.file || "");
      msg(row.state==="failed"?row.message:"");
      setSimple(true);
      return;
    }
    if(busy)return;
    status({...row,request:JSON.parse(row.request),result});
    set(result?.project || JSON.parse(row.request));
    preview(result?.file || "");
    select(0);
    go(1);
    msg("");
  }
  const timeline = (
    <section className="timeline">
      <div className="row">
        <b>
          <Layers />
          Timeline
        </b>
        <small>{scenes.length && scenes.every((a) => a.source) ? duration+"s total" : "Auto"}</small>
        <button onClick={add}>
          <Plus />
          Add scene
        </button>
      </div>
      <div className="strip">
        {(scenes.length ? scenes : [blank(p.prompt, p.seconds)]).map((a, j) => (
          <button
            key={j}
            className={i === j ? "chosen" : ""}
            onClick={() => {
              if (!scenes.length) return add();
              select(j);
              change(1);
            }}
          >
            <b>
              {String(j + 1).padStart(2, "0")} · {a.source ? a.seconds+"s" : "Auto"}
            </b>
            <span>{a.prompt || "Untitled scene"}</span>
            <small>
              {a.dialogue
                .map((l: Obj) => l.speaker + " " + l.start + "s")
                .join(" · ") || (a.source ? "Media attached" : "Draft")}
            </small>
          </button>
        ))}
      </div>
    </section>
  );
  const settings = (
    <section>
      <h2>Generation settings</h2>
      <div className="grid">
        {field("Seed", "seed")}
        {field("Inference steps", "steps")}
        {field("Clip frames", "frames", [17, 33, 49, 65, 81])}
        {field("Native short edge", "native", [240, 320, 480])}
        {field("Export FPS", "fps", [16, 24, 25, 30, 60])}
        {field("Export short edge", "resolution", [480, 720, 1080])}
      </div>
      <p>
        Exports above native size use Lanczos upscaling. Wan clips are stitched
        at 16 FPS.
      </p>
      {tick("Sequential CPU offload", "low_memory")}
      {tick("Start with a strong visual hook", "hook")}
      {field("Lighting and shadows", "light")}
      {field("Motion direction and intensity", "motion")}
      {field("Negative prompt", "negative")}
      <button onClick={() => go(1)}>Return to studio</button>
    </section>
  );
  const device = hw.remote ? "Remote worker" : hw.gpu?.[0]?.name || "Local CPU";
  // Re-export the completed clips so a feedback edit keeps the original shots.
  const review = job.state==="done" && job.result?.project && file.endsWith(".mp4") && file===job.result.file ?
    <VideoReview key={job.id} job={job} revise={changes=>run("render",{...job.result.project,...changes},true)}
      editScript={simple ? ()=>document.querySelector<HTMLTextAreaElement>('.quick textarea')?.focus() : undefined} /> : null;
  if (simple)
    return (
      <Quick
        review={review}
        submitPhotos={(data) => run("photo-video", data, true)}
        uploadPhoto={async (file) => {
          const form = new FormData();
          form.append("file", file);
          return (await api("upload", form)).file;
        }}
        project={p}
        patch={patch}
        hardware={hw}
        open={() => {
          go(1);
          setSimple(false);
        }}
        busy={busy}
        job={job}
        file={file}
        note={note}
        message={msg}
        submit={(data) => run("generate", data, true)}
        stop={() => api("cancel", { job_id: job.id }).catch(report)}
      />
    );
  return (
    <>
      <header>
        <strong>
          <em>V</em>Vikas Vision <span>AI</span>
        </strong>
        <nav>
          {[House, PanelsTopLeft, History, Cpu, Settings2].map((Icon, j) => (
            <button
              key={j}
              className={page === j ? "active" : ""}
              onClick={() => {
                go(j);
                refresh();
              }}
            >
              <Icon />
              {pages[j]}
            </button>
          ))}
        </nav>
        <button onClick={() => setSimple(true)}>Simple mode</button>
      </header>
      <main>
        <div className="row heading">
          <h1>
            {
              [
                "Welcome back",
                "Video studio",
                "Project history",
                "Hardware",
                "Settings",
              ][page]
            }
          </h1>
          <div className="row">
            <button
              onClick={() =>
                api("draft", p, "PUT")
                  .then(() => msg("Draft saved"))
                  .catch(report)
              }
            >
              <Save />
              Save draft
            </button>
            <button
              disabled={busy}
              onClick={() => {
                set({
                  ...p,
                  title: "Untitled",
                  prompt: "",
                  photos: {},
                  scenes: [],
                  video: null,
                  image: null,
                  overlay: null,
                  music: null,
                  effect: null,
                  consent: false,
                });
                preview("");
                select(0);
                change(0);
                modeSet(0);
                go(1);
                msg("");
              }}
            >
              <Plus />
              New project
            </button>
          </div>
        </div>
        {note && (
          <div role="alert">
            {note}
            <button onClick={() => msg("")}>Dismiss</button>
          </div>
        )}
        {page === 0 && (
          <section className="hero">
            <h1>Vikas Vision AI</h1>
            <p>Write a story. Direct each scene. Export your film.</p>
            <button className="primary" onClick={() => go(1)}>
              Open studio <ArrowUpRight />
            </button>
          </section>
        )}
        {page === 2 && (
          <section>
            {!jobs.length && (
              <p>Generated projects and exports will appear here.</p>
            )}
            {jobs.map((r) => (
              <button className="history" key={r.id} onClick={() => restore(r)}>
                {r.kind==="photo-video"?JSON.parse(r.request).prompt.slice(0,42):JSON.parse(r.request).title} · {r.kind}{" "}
                <small>
                  {r.created} UTC · {r.state}
                </small>
                <ChevronRight />
              </button>
            ))}
          </section>
        )}
        {page === 3 && (
          <section>
            <h2>{device}</h2>
            <p>
              {hw.cpu} · {hw.threads} threads · {hw.adapters?.join(", ")}
            </p>
            <h2>
              {hw.ram_gb} GiB RAM · {hw.disk_gb} GiB free disk
            </h2>
            {hw.gpu?.map((g: Obj) => (
              <p key={g.name}>
                {g.name} · {g.free_mb}/{g.vram_mb} MiB VRAM free
              </p>
            ))}
            <p>
              {hw.gpu?.length
                ? "NVIDIA detected"
                : "No local NVIDIA GPU detected. For Wan, configure a remote worker or explicitly enable slow CPU mode."}
            </p>
            <p>Blender {hw.blender ? "available" : "unavailable"}</p>
            <button onClick={refresh}>Refresh</button>
          </section>
        )}
        {page === 4 && settings}
        {page === 1 && (
          <div className="layout">
            <section className="tools">
              <div className="tabs">
                {[WandSparkles, Clapperboard, AudioLines].map((Icon, j) => (
                  <button
                    key={j}
                    className={tab === j ? "active" : ""}
                    onClick={() => change(j)}
                  >
                    <Icon />
                    {["Create", "Scenes", "Audio"][j]}
                  </button>
                ))}
              </div>
              <fieldset disabled={busy}>
                {tab === 0 && (
                  <>
                    <div className="row">
                      <b>Prompt</b>
                      <small>{p.prompt.length} / 4000</small>
                    </div>
                    <textarea
                      aria-label="Prompt"
                      maxLength={4000}
                      placeholder="Describe your scene, camera movement and mood… हिंदी और Hinglish भी लिखें"
                      value={p.prompt}
                      onChange={(e) => patch({ prompt: e.target.value })}
                    />
                    <div className="row">
                      {tick("Auto enhance", "enhance")}
                      <button onClick={() => run("generate-script")}>
                        <BookOpen />
                        Plan story
                      </button>
                    </div>
                    {field("Video model", "model", {
                      cartoon: "3D Cartoon · Local",
                      wan: "Wan 2.1 · Text to video",
                      vace: "Wan VACE · Reference / edit",
                      blender: "Blender · Cube test only",
                    })}
                    {p.model==="cartoon" && <>
                      {field("Genre","genre",{"":"Auto",comedy:"Comedy",horror:"Horror",education:"Education",action:"Action",motivation:"Motivation",story:"Story"})}
                      {tick("Background music and ambience","soundtrack")}
                    </>}
                    {p.model === "vace" && (
                      <>
                        {upload("Reference image", "image", "image/*")}
                        {upload("Source video", "video", "video/mp4")}
                        {field("Video control", "edit_control", [
                          "edges",
                          "source",
                        ])}
                        {field("Conditioning strength", "control_strength")}
                      </>
                    )}
                    <div className="grid">
                      {field("Aspect ratio", "ratio", [
                        "16:9",
                        "9:16",
                        "1:1",
                        "21:9",
                      ])}
                      {field("Visual style", "style", [
                        "Cinematic",
                        "Photorealistic",
                        "Anime",
                        "2D cartoon",
                        "3D animation",
                        "Documentary",
                      ])}
                      <label>
                        Social preset
                        <select
                          value={mode}
                          onChange={(e) => {
                            modeSet(+e.target.value);
                            patch({
                              ratio:
                                presets[
                                  Object.keys(presets)[+e.target.value - 1]
                                ] || p.ratio,
                              hook: true,
                            });
                          }}
                        >
                          <option value={0}>Custom</option>
                          {Object.keys(presets).map((v, j) => (
                            <option key={v} value={j + 1}>
                              {v}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <details>
                      <summary>Character & camera controls</summary>
                      {field("Shared character description", "characters")}
                      {field("Camera / motion", "motion")}
                      {field("Negative prompt", "negative")}
                    </details>
                    {scenes.length > 0 && (
                      <p>
                        Generate uses the current scenes. Choose Plan story to
                        rebuild them from the new script.
                      </p>
                    )}
                  </>
                )}
                {tab === 1 && (
                  <>
                    {field("Project title", "title")}
                    {s ? (
                      <>
                        <div className="row">
                          <b>Scene {i + 1}</b>
                          <button disabled={!i} onClick={() => reorder(-1)}>
                            Earlier
                          </button>
                          <button
                            disabled={i === scenes.length - 1}
                            onClick={() => reorder(1)}
                          >
                            Later
                          </button>
                        </div>
                        <textarea
                          aria-label="Scene prompt"
                          value={s.prompt}
                          onChange={(e) => edit({ prompt: e.target.value })}
                        />
                        {p.model==="cartoon" && <div className="grid">
                          {field("Character","actor",null,s,edit)}
                          {field("Action","action",["idle","wave","walk","run","dance","sit","fall"],s,edit)}
                          {field("Mood","emotion",["calm","angry","happy","surprised","laugh","scared"],s,edit)}
                          {field("Place","environment",["village","city","school","beach","forest"],s,edit)}
                        </div>}
                        {field("Camera", "camera", null, s, edit)}
                        {field("Sound cue", "sound", null, s, edit)}
                        <div className="grid">
                          {s.source && !(s.animate_photo && s.source.endsWith(".png")) && field("Clip length (s)", "seconds", null, s, edit)}
                          {field("Trim start (s)", "trim", null, s, edit)}
                          {field("Speed", "speed", null, s, edit)}
                          {field("Transition", "transition", ["cut", "fade"])}
                        </div>
                        {field("Caption", "caption", null, s, edit)}
                        {s.source?.endsWith(".png") && (
                          <label className="tick">
                            <input type="checkbox" checked={!!s.animate_photo}
                              onChange={e=>edit({animate_photo:e.target.checked})} />
                            Animate photo with automatic timing
                          </label>
                        )}
                        {upload(
                          "Scene media",
                          "source",
                          "video/mp4,image/*",
                          s,
                          edit,
                        )}
                        <div className="row">
                          <button
                            onClick={() =>
                              run("generate", {
                                ...p,
                                enhance: false,
                                scenes: scenes.map((v, j) =>
                                  j === i ? { ...v, source: null } : v,
                                ),
                              })
                            }
                          >
                            <RotateCw />
                            Regenerate
                          </button>
                          <button
                            onClick={() => {
                              patch({
                                scenes: scenes.filter((_, j) => i !== j),
                              });
                              select(0);
                            }}
                          >
                            <Trash2 />
                            Delete
                          </button>
                        </div>
                      </>
                    ) : (
                      <button onClick={add}>
                        <Plus />
                        Create first scene
                      </button>
                    )}
                    {upload("Corner overlay", "overlay", "image/*")}
                  </>
                )}
                {tab === 2 && (
                  <>
                    {!s ? (
                      <button onClick={add}>Create a scene for dialogue</button>
                    ) : (
                      <>
                        <b>Scene {i + 1} dialogue</b>
                        {s.dialogue.map((line: Obj, j: number) => {
                          const update = (o: Obj) =>
                            edit({
                              dialogue: s.dialogue.map((d: Obj, k: number) =>
                                k === j ? { ...d, ...o } : d,
                              ),
                            });
                          return (
                            <div key={j}>
                              {field("Speaker", "speaker", null, line, update)}
                              {field("Speech", "text", null, line, update)}
                              <div className="grid">
                                {field("Voice", "voice", voices, line, update)}
                                {p.model==="cartoon" && field("Delivery","emotion",{"":"Auto",happy:"Happy",angry:"Angry",surprised:"Surprised",scared:"Scared",laugh:"Laugh"},line,update)}
                              </div>
                              <button
                                onClick={() =>
                                  edit({
                                    dialogue: s.dialogue.filter(
                                      (_: any, k: number) => j !== k,
                                    ),
                                  })
                                }
                              >
                                Remove line
                              </button>
                            </div>
                          );
                        })}
                        <button
                          onClick={() =>
                            edit({
                              dialogue: [
                                ...s.dialogue,
                                {
                                  speaker: "Narrator",
                                  text: "",
                                  voice: "en-f",
                                  start: 0,
                                },
                              ],
                            })
                          }
                        >
                          + Dialogue
                        </button>
                        {s.dialogue.length > 0 && (
                          <button
                            onClick={() =>
                              run("generate-voice", { ...p, scenes: [s] })
                            }
                          >
                            Preview first line
                          </button>
                        )}
                      </>
                    )}
                    {field("Subtitles", "subtitles", [
                      "dialogue",
                      "whisper",
                      "off",
                    ])}
                    {upload("Music", "music", "audio/*")}
                    {upload("Sound effect", "effect", "audio/*")}
                    <div className="grid">
                      {field("Effect start (s)", "effect_start")}
                      {field("Effect volume", "effect_volume")}
                      {field("Voice volume", "voice_volume")}
                      {field("Music volume", "music_volume")}
                    </div>
                  </>
                )}
                {tick(
                  "I have rights to the media and consent from depicted people.",
                  "consent",
                )}
              </fieldset>
              {busy ? (
                <button
                  className="primary"
                  onClick={() =>
                    api("cancel", { job_id: job.id }).catch(report)
                  }
                >
                  <Square />
                  Stop generation
                </button>
              ) : (
                <button
                  className="primary"
                  onClick={() =>
                    run(
                      p.model === "vace"
                        ? p.video
                          ? "edit-video"
                          : "image-to-video"
                        : "generate",
                    )
                  }
                >
                  <WandSparkles />
                  Generate &amp; Download MP4
                </button>
              )}
            </section>
            <div className="work">
              <section>
                <div className="row">
                  <b>
                    <MonitorPlay />
                    Preview
                  </b>
                  <small>
                    {file ? "Latest output" : "Idle canvas"} · {p.ratio} ·{" "}
                    {p.fps} fps
                  </small>
                </div>
                <div className="screen">
                  {file.endsWith("mp4") ? (
                    <video controls src={media(file)} />
                  ) : file ? (
                    <audio controls src={media(file)} />
                  ) : (
                    <div className="empty">
                      <Film />
                      Your video will appear here
                    </div>
                  )}
                  {busy && (
                    <div className="progress" role="status">
                      {job.message}
                      <progress max="100" value={job.progress} />
                      {job.progress}%
                    </div>
                  )}
                </div>
                {review}
                <div className="row">
                  <button onClick={() => go(4)}>
                    <Settings2 />
                    {p.native}p → {p.resolution}p{" "}
                    {p.resolution > p.native ? "upscaled" : ""}
                  </button>
                  <div className="row">
                    {job.result?.srt && file === job.result.file && (
                      <a download href={media(job.result.srt)}>
                        SRT
                      </a>
                    )}
                    {file && (
                      <a download href={media(file)}>
                        <Download />
                        Download
                      </a>
                    )}
                    <button
                      disabled={busy || !scenes.length}
                      onClick={() => run("render")}
                    >
                      <Film />
                      Export &amp; Download MP4
                    </button>
                  </div>
                </div>
              </section>
              {timeline}
              {p.model!=="cartoon" && !hw.remote && !hw.gpu?.length && (
                <small>
                  CPU mode · Upload clips in Scenes to edit locally. Wan needs a
                  configured worker or CPU opt-in.
                </small>
              )}
            </div>
          </div>
        )}
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
