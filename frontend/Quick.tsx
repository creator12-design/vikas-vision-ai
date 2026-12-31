/// <reference types="vite/client" />
import { PhotoStudio } from "./PhotoStudio";
import { useState } from "react";
import { Download, Settings2, WandSparkles, ImagePlus, X } from "lucide-react";
type Obj = Record<string, any>;
type Props = {
  review: React.ReactNode;
  submitPhotos: (data: Obj) => Promise<void>;
  uploadPhoto: (file: File) => Promise<string>;
  project: Obj;
  patch: (data: Obj) => void;
  hardware: Obj;
  open: () => void;
  busy: boolean;
  job: Obj;
  file: string;

  note: string;
  message: (v: string) => void;
  submit: (data: Obj) => Promise<void>;
  stop: () => void;
};

export function downloadMp4(file: string) {
  const link = document.createElement("a");
  link.href = "/api/download/" + file;
  link.download = "Vikas-Vision.mp4";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

const rows = (text: string) =>
  text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

export function Quick({
  review,
  submitPhotos,
  uploadPhoto,
  project,
  patch,
  hardware,
  open,
  busy,
  job,
  file,

  note,
  message,
  submit,
  stop,
}: Props) {
  const [studio, showStudio] = useState(
    () => sessionStorage.getItem("vision.photoMode") === "open",
  );
  const [rights, confirm] = useState(false);
  const [uploading, setUploading] = useState(0);
  const lines = rows(project.prompt);
  const photos: Record<number, string> = project.photos || {};
  const count = Object.keys(photos).length;
  function editScript(prompt: string) {
    const next = rows(prompt);
    let first = 0,
      tail = 0;
    while (first < lines.length && lines[first] === next[first]) first++;
    while (
      tail < Math.min(lines.length, next.length) - first &&
      lines[lines.length - 1 - tail] === next[next.length - 1 - tail]
    )
      tail++;
    const mapped: Record<number, string> = {};
    for (const [key, file] of Object.entries(photos)) {
      const i = Number(key);
      if (i <= first) mapped[i] = file;
      else if (i > lines.length - tail)
        mapped[i + next.length - lines.length] = file;
      else if (lines.length === next.length) mapped[i] = file;
    }
    update({ prompt, photos: mapped });
  }
  async function attach(i: number, file: File) {
    setUploading(i);
    try {
      const id = await uploadPhoto(file);
      if (!id.endsWith(".png")) throw Error("JPG, PNG ya WebP photo chunein.");
      update({ photos: { ...photos, [i]: id } });
    } catch (error) {
      message(
        error instanceof Error ? error.message : "Photo upload nahi hui.",
      );
    } finally {
      setUploading(0);
    }
  }
  const format =
    project.ratio === "9:16"
      ? "Shorts"
      : project.ratio === "1:1"
        ? "Square"
        : "Wide";
  const update = (v: Obj) => {
    patch(v);

    message("");
  };
  const ratio =
    format === "Wide" ? "16:9" : format === "Shorts" ? "9:16" : "1:1";
  const current =
    job.state === "done" &&
    job.result?.file === file &&
    job.request?.prompt?.trim() === project.prompt.trim() &&
    job.request.auto_timing &&
    JSON.stringify(job.request.photos || {}) === JSON.stringify(photos) &&
    job.request.ratio === ratio;
  const video = current && file.endsWith(".mp4") ? "/api/download/" + file : "";
  if (studio)
    return (
      <PhotoStudio
        submit={submitPhotos}
        busy={busy}
        job={job}
        stop={stop}
        note={note}
        message={message}
        back={() => {
          sessionStorage.removeItem("vision.photoMode");
          showStudio(false);
          message("");
        }}
      />
    );
  return (
    <>
      <header>
        <strong>
          <em>V</em>Vikas Vision <span>AI</span>
        </strong>
        <button onClick={open} disabled={!!uploading}>
          <Settings2 />
          Editor
        </button>
      </header>
      <main className="quick">
        <section>
          {video ? (
            <video src={video} controls />
          ) : (
            <div className="scenery" aria-hidden="true" />
          )}
          {video && !uploading && review}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (busy || uploading || !rights || !project.prompt.trim())
                return;
              const prompt = project.prompt.trim();
              submit({
                prompt,
                photos,
                auto_timing: true,
                ratio,
                consent: true,
                model: "cartoon",
                native: 480,
                fps: 24,
              });
            }}
          >
            <fieldset disabled={busy || !!uploading}>
              <label>
                <h1>Apna video banayein</h1>
                <textarea
                  aria-label="Prompt"
                  placeholder={
                    "Apni script likhein…\nTara: नमस्ते! कैसी चल रही है तैयारी?\nRavi: बस एक मिनट और!"
                  }
                  maxLength={4000}
                  required
                  value={project.prompt}
                  onChange={(e) => editScript(e.target.value)}
                />
              </label>
              <small>
                Har dialogue nayi line par likhein. Video ki length script aur
                awaaz se apne aap tay hogi.
              </small>
              <button
                type="button"
                className="openPhotos"
                onClick={() => {
                  sessionStorage.setItem("vision.photoMode", "open");
                  showStudio(true);
                  message("");
                }}
              >
                <ImagePlus size={18} /> Upload Multiple Photos{" "}
                <span>AI Video</span>
              </button>
              <details className="photos">
                <summary>
                  Script mein photo lagayein{" "}
                  {count ? `(${count})` : "· Optional"}
                </summary>
                <p>
                  {lines.length
                    ? "Photo par slow zoom hoga. Baaki lines mein cartoon banega."
                    : "Pehle script likhein, phir har line ke liye photo chun sakte hain."}
                </p>
                {lines.slice(0, 60).map((line, index) => {
                  const i = index + 1;
                  return (
                    <div className="photoRow" key={i}>
                      {photos[i] && (
                        <img
                          alt={`Photo ${i}`}
                          src={"/api/download/" + photos[i]}
                        />
                      )}
                      <span>
                        {i}. {line}
                      </span>
                      <label>
                        <ImagePlus size={16} />
                        {uploading === i
                          ? "Upload…"
                          : photos[i]
                            ? "Badlein"
                            : "Photo"}
                        <input
                          type="file"
                          aria-label={`Photo for line ${i}`}
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            e.target.value = "";
                            if (file) attach(i, file);
                          }}
                        />
                      </label>
                      {photos[i] && (
                        <button
                          type="button"
                          aria-label={`Remove photo ${i}`}
                          onClick={() => {
                            const copy = { ...photos };
                            delete copy[i];
                            update({ photos: copy });
                          }}
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </details>
              <label>
                Format
                <select
                  value={format}
                  onChange={(e) =>
                    update({
                      ratio:
                        e.target.value === "Wide"
                          ? "16:9"
                          : e.target.value === "Shorts"
                            ? "9:16"
                            : "1:1",
                    })
                  }
                >
                  <option value="Wide">Wide · 16:9</option>
                  <option value="Shorts">Shorts · 9:16</option>
                  <option value="Square">Square · 1:1</option>
                </select>
              </label>
              <label className="tick">
                <input
                  type="checkbox"
                  required
                  checked={rights}
                  onChange={(e) => confirm(e.target.checked)}
                />
                Mere paas content aur dikhaye gaye logon ki permission hai.
              </label>
            </fieldset>
            {busy ? (
              <>
                <progress
                  aria-label="Progress"
                  value={job.progress}
                  max="100"
                />
                <span>{job.message}</span>
                <button type="button" onClick={stop}>
                  Stop
                </button>
              </>
            ) : (
              <button
                className="primary"
                disabled={!!uploading || !rights || !project.prompt.trim()}
              >
                <WandSparkles /> Generate &amp; Download MP4
              </button>
            )}
            {!busy && video && (
              <a download="Vikas-Vision.mp4" href={video}>
                <Download />
                MP4 dobara download karein
              </a>
            )}
            {!busy && (
              <small>
                Local 3D cartoon · Dialogue ke liye likhein — Tara: “नमस्ते!”
              </small>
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
