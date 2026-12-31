import { VideoReview } from "./VideoReview";
import { useEffect, useState, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  RefreshCw,
  Trash2,
  Download,
  Clapperboard,
} from "lucide-react";
type Obj = Record<string, any>;
type Props = {
  busy: boolean;
  job: Obj;
  submit: (data: Obj) => Promise<void>;
  note: string;
  message: (s: string) => void;
  stop: () => void;
  back: () => void;
};
const media = (file: string) => "/api/download/" + file;
const accept = "image/png,image/jpeg,image/webp";
const draftKey = "vision.photoDraft";
async function request(url: string, body?: FormData | Obj): Promise<Obj> {
  const options =
    body instanceof FormData
      ? { method: "POST", body }
      : body
        ? {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          }
        : {};
  for (;;) {
    const response = await fetch("/api/" + url, options);
    if (response.status === 429) {
      await new Promise((resolve) =>
        setTimeout(
          resolve,
          1000 * Number(response.headers.get("Retry-After") || 60),
        ),
      );
      continue;
    }
    const data = await response.json();
    if (!response.ok)
      throw Error(
        typeof data.detail === "string"
          ? data.detail
          : "Please check the script and uploaded photos.",
      );
    return data;
  }
}

export function PhotoStudio({
  busy,
  job,
  submit,
  note,
  message,
  stop,
  back,
}: Props) {
  const [state, set] = useState<Obj>(
    () =>
      JSON.parse(sessionStorage.getItem(draftKey) || "null") || {
        prompt: "",
        voiceover: true,
        subtitles: true,
        lipsync: false,
        ratio: "16:9",
        album: null,
      },
  );
  const [support, check] = useState<Obj>();
  const [files, show] = useState<string[]>([]);
  const [consent, confirm] = useState(false);
  const [pending, wait] = useState(state.album ? "Restoring photos…" : "");
  const [over, hover] = useState(false);
  const drag = useRef<number | null>(null);
  const locked = busy || !!pending;
  const update = (data: Obj) => set((prev) => ({ ...prev, ...data }));
  useEffect(() => {
    sessionStorage.setItem(draftKey, JSON.stringify(state));
  }, [state]);
  function refresh() {
    request("photo-support")
      .then((data) => {
        check(data);
        if (!data.lip) update({ lipsync: false });
      })
      .catch((e) => message(e.message));
  }
  useEffect(() => {
    refresh();
    if (state.album)
      request("photo-batches/" + state.album)
        .then((data) => show(data.files))
        .catch((e) => {
          update({ album: null });
          message(e.message);
        })
        .finally(() => wait(""));
  }, []);
  async function save(next: string[], append = false) {
    let previous = append ? state.album : null;
    for (let i = append ? files.length : 0; i < next.length; i += 256) {
      const result = await request("photo-batches", {
        previous,
        files: next.slice(i, i + 256),
      });
      previous = result.album;
    }
    show(next);
    update({ album: previous });
  }
  async function change(next: string[]) {
    if (locked) return;
    wait("Saving order…");
    message("");
    try {
      await save(next);
    } catch (e) {
      message((e as Error).message);
    } finally {
      wait("");
    }
  }
  async function upload(list: File[], replace?: number) {
    if (locked || !list.length) return;
    const next = [...files];
    message("");
    const issues: string[] = [];
    try {
      for (const [i, file] of list.entries()) {
        wait("Uploading " + (i + 1) + " / " + list.length);
        try {
          if (!/image\/(png|jpeg|webp)$/.test(file.type))
            throw Error("Choose JPG, PNG or WebP.");
          const data = new FormData();
          data.append("file", file);
          const { file: id } = await request("upload", data);
          if (!id.endsWith(".png")) throw Error("Select a photo.");
          if (replace === undefined) next.push(id);
          else next[replace] = id;
        } catch (e) {
          issues.push(file.name + " — " + (e as Error).message);
        }
      }
      await save(next, replace === undefined);
      if (issues.length) message(issues.join(" · "));
    } catch (e) {
      message((e as Error).message);
    } finally {
      wait("");
    }
  }
  function move(from: number, to: number) {
    if (locked || from === to || to < 0 || to >= files.length) return;
    const order = [...files];
    order.splice(to, 0, ...order.splice(from, 1));
    change(order);
  }
  const result =
    job.kind === "photo-video" &&
    job.state === "done" &&
    Object.keys(state).every((k) => job.request?.[k] === state[k])
      ? job.result
      : null;
  return (
    <>
      <header>
        <strong>
          <em>V</em>Vikas Vision <span>AI</span>
        </strong>
        <button disabled={locked} onClick={back}>
          <ArrowLeft size={15} /> Back
        </button>
      </header>
      <main className="quick photoStudio">
        <section>
          {result?.file ? (
            <video controls src={media(result.file)} />
          ) : (
            <div className="scenery" aria-hidden="true" />
          )}
          {result?.file && (
            <VideoReview
              key={job.id}
              job={job}
              disabled={locked || !support?.ready}
              editScript={() =>
                document
                  .querySelector<HTMLTextAreaElement>(".photoStudio textarea")
                  ?.focus()
              }
              revise={(changes) => {
                const next = { ...state, ...changes };
                update(changes);
                submit({ ...next, consent: true, seed: job.request.seed });
              }}
            />
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (
                locked ||
                !consent ||
                !files.length ||
                !state.prompt.trim() ||
                !support?.ready
              )
                return;
              message("");
              submit({
                ...state,
                consent: true,
                seed: crypto.getRandomValues(new Uint32Array(1))[0] >>> 1,
              });
            }}
          >
            <fieldset disabled={locked}>
              <h1>Photo to AI video</h1>
              <label
                className={"dropPhotos" + (over ? " over" : "")}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (!locked) hover(true);
                }}
                onDragLeave={() => hover(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  hover(false);
                  upload(Array.from(e.dataTransfer.files));
                }}
              >
                <ImagePlus size={24} />
                <b>Upload Multiple Photos</b>
                <small>
                  Drop photos here or click to browse · JPG, PNG, WebP
                </small>
                <input
                  type="file"
                  multiple
                  accept={accept}
                  aria-label="Upload Multiple Photos"
                  onChange={(e) => {
                    upload(Array.from(e.target.files || []));
                    e.target.value = "";
                  }}
                />
              </label>
              {files.length > 0 && (
                <>
                  <div className="row">
                    <b>{files.length} photos</b>
                    <small>Drag to reorder · AI matches by content</small>
                  </div>
                  <div className="gallery">
                    {files.map((file, i) => (
                      <div
                        className="photoCard"
                        key={file}
                        draggable={!locked}
                        onDragStart={(e) => {
                          drag.current = i;
                          e.dataTransfer.setData("text/plain", file);
                        }}
                        onDragEnd={() => (drag.current = null)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          if (drag.current !== null) move(drag.current, i);
                          else upload(Array.from(e.dataTransfer.files));
                          drag.current = null;
                        }}
                      >
                        <img
                          draggable={false}
                          loading="lazy"
                          alt={"Reference " + (i + 1)}
                          src={media(file)}
                        />
                        <span>{i + 1}</span>
                        <div>
                          <button
                            type="button"
                            aria-label={"Move left " + (i + 1)}
                            disabled={i === 0}
                            onClick={() => move(i, i - 1)}
                          >
                            <ArrowLeft />
                          </button>
                          <button
                            type="button"
                            aria-label={"Move right " + (i + 1)}
                            disabled={i === files.length - 1}
                            onClick={() => move(i, i + 1)}
                          >
                            <ArrowRight />
                          </button>
                          <label title="Replace">
                            <RefreshCw />
                            <input
                              type="file"
                              aria-label={"Replace photo " + (i + 1)}
                              accept={accept}
                              onChange={(e) => {
                                upload(Array.from(e.target.files || []), i);
                                e.target.value = "";
                              }}
                            />
                          </label>
                          <button
                            type="button"
                            aria-label={"Delete photo " + (i + 1)}
                            onClick={() =>
                              change(files.filter((_, j) => i !== j))
                            }
                          >
                            <Trash2 />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
              <label>
                Complete script
                <textarea
                  required
                  aria-label="Complete script"
                  maxLength={4000}
                  placeholder={
                    "[Tara turns towards the window.]\nTara: देखो, बारिश शुरू हो गई!\nRavi: Let's go outside!"
                  }
                  value={state.prompt}
                  onChange={(e) => update({ prompt: e.target.value })}
                />
              </label>
              <small>
                Use [brackets] for silent actions and Name: words for dialogue.
                Plain text is narration. {state.prompt.length}/4000
              </small>
              <label>
                Format
                <select
                  value={state.ratio}
                  onChange={(e) => update({ ratio: e.target.value })}
                >
                  <option>16:9</option>
                  <option>9:16</option>
                  <option>1:1</option>
                </select>
              </label>
              <div className="row">
                {[
                  ["voiceover", "Voiceover"],
                  ["lipsync", "Lip-sync"],
                  ["subtitles", "Subtitles"],
                ].map(([key, title]) => (
                  <label className="tick" key={key}>
                    <input
                      type="checkbox"
                      checked={state[key]}
                      disabled={
                        key === "lipsync" && (!state.voiceover || !support?.lip)
                      }
                      onChange={(e) =>
                        update({
                          [key]: e.target.checked,
                          ...(key === "voiceover" && !e.target.checked
                            ? { lipsync: false }
                            : {}),
                        })
                      }
                    />
                    {title}
                  </label>
                ))}
              </div>
              {support && (
                <div className="photoStatus">
                  {support.ready
                    ? support.remote
                      ? "Photos and script will be sent to your configured GPU worker."
                      : "Local AI rendering available."
                    : "AI rendering unavailable. Required — " +
                      support.missing.join(", ") +
                      ". You can still prepare your photos and script."}
                  {!support.lip
                    ? " Lip-sync needs Wav2Lip on the GPU worker."
                    : " Lip-sync is for named dialogue with one visible speaker."}
                  <button type="button" onClick={refresh}>
                    Check setup
                  </button>
                </div>
              )}
              <label className="tick">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => confirm(e.target.checked)}
                />
                I have permission to animate these photos and use this script.
              </label>
            </fieldset>
            {pending && <small role="status">{pending}</small>}
            {busy ? (
              <>
                <progress value={job.progress} max={100} />
                <span>{job.message}</span>
                <button type="button" onClick={stop}>
                  Stop
                </button>
              </>
            ) : (
              <button
                className="primary"
                disabled={
                  locked ||
                  !support?.ready ||
                  !files.length ||
                  !consent ||
                  !state.prompt.trim() ||
                  (state.lipsync && !support.lip)
                }
              >
                <Clapperboard />
                {result ? "Regenerate video" : "Generate AI video"}
              </button>
            )}
            {result?.file && (
              <>
                <a download="Vikas-Vision.mp4" href={media(result.file)}>
                  <Download />
                  Download MP4
                </a>
                <small>
                  {result.shots
                    ?.map(
                      (shot: Obj, i: number) =>
                        "Scene " +
                        (i + 1) +
                        " · Photo " +
                        shot.photo +
                        " · " +
                        shot.seconds +
                        "s",
                    )
                    .join(" / ")}
                </small>
              </>
            )}
            {note && (
              <div role="alert">
                {note}
                <button type="button" onClick={() => message("")}>
                  OK
                </button>
              </div>
            )}
          </form>
        </section>
      </main>
    </>
  );
}
