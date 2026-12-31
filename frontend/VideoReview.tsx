import { useEffect, useRef, useState } from "react";
import { MessageCircle, WandSparkles } from "lucide-react";

type Obj = Record<string, any>;
type Props = {
  job: Obj;
  disabled?: boolean;
  revise: (data: Obj) => void;
  editScript?: () => void;
};

// Only offer edits that this render path can actually apply.
function commands(job: Obj) {
  const photo = job.kind === "photo-video";
  const source = photo ? job.request : job.result.project;
  const choices: { label: string; pattern: RegExp; patch: Obj }[] = [];
  function add(label: string, pattern: RegExp, patch: Obj) {
    choices.push({ label, pattern, patch });
  }
  const subs = photo ? source.subtitles : source.subtitles !== "off";
  if (subs)
    add(
      "Subtitles hatao",
      /^(?:subtitles?|captions?|सबटाइटल्स?) (?:off|hatao|hata do|band|हटाओ|बंद)$|^(?:remove|hide) (?:subtitles?|captions?)$/i,
      { subtitles: photo ? false : "off" },
    );
  else
    add(
      "Subtitles lagao",
      /^(?:subtitles?|captions?|सबटाइटल्स?) (?:on|lagao|laga do|add|लगाओ|चालू)$|^(?:add|show) (?:subtitles?|captions?)$/i,
      { subtitles: photo ? true : "dialogue" },
    );
  if (photo) {
    if (source.voiceover)
      add(
        "Voiceover band karo",
        /^(?:voiceover|voice|awaaz|आवाज़) (?:band|off|बंद)$/i,
        { voiceover: false, lipsync: false },
      );
    else
      add(
        "Voiceover chalu karo",
        /^(?:voiceover|voice|awaaz|आवाज़) (?:chalu|on|चालू)$/i,
        { voiceover: true },
      );
  } else {
    if (
      (source.music || (source.model === "cartoon" && source.soundtrack)) &&
      source.music_volume > 0
    ) {
      add(
        "Music kam karo",
        /^(?:(?:background |bg )?music|gaana|म्यूजिक|संगीत) (?:kam|km|low|कम)$|^(?:lower|reduce) (?:background )?music$/i,
        { music_volume: source.music_volume / 2 },
      );
      add(
        "Music band karo",
        /^(?:(?:background |bg )?music|gaana|म्यूजिक|संगीत) (?:off|band|hatao|बंद|हटाओ)$|^(?:remove|mute) music$/i,
        { music_volume: 0 },
      );
    } else if (source.music || source.model === "cartoon")
      add("Music chalu karo", /^(?:music|म्यूजिक|संगीत) (?:on|chalu|चालू)$/i, {
        music_volume: 0.25,
        soundtrack: true,
      });
    if (
      source.scenes.some((s: Obj) => s.dialogue.length) &&
      source.voice_volume < 2
    )
      add(
        "Awaaz badhao",
        /^(?:voice|awaaz|awaz|आवाज़|आवाज) (?:badhao|badao|tez|बढ़ाओ|तेज)$|^(?:raise|increase) voice$/i,
        { voice_volume: Math.min(2, source.voice_volume + 0.25) },
      );
  }
  if (source.ratio !== "9:16")
    add("Shorts banao", /^(?:9:16|shorts?|vertical|शॉर्ट्स)(?: mein)?$/i, {
      ratio: "9:16",
    });
  if (source.ratio !== "16:9")
    add("Wide banao", /^(?:16:9|wide|horizontal|वाइड)(?: mein)?$/i, {
      ratio: "16:9",
    });
  if (source.ratio !== "1:1")
    add("Square banao", /^(?:square|1:1)$/i, { ratio: "1:1" });
  return choices;
}

export function VideoReview({ job, revise, editScript, disabled }: Props) {
  const key = "vision.review." + job.id;
  const [mode, setMode] = useState(sessionStorage.getItem(key) || "ask");
  const [text, write] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (mode === "ask") panel.current?.scrollIntoView({ block: "nearest" });
  }, [mode]);
  if (mode === "done") return null;
  const choices = commands(job);
  const normalized = text
    .trim()
    .toLowerCase()
    .replace(/[.!।]+$/, "")
    .replace(/\s+/g, " ")
    .replace(/^(please|plz|thoda) /, "")
    .replace(/ (kar do|kr do|karo|kro|banao|bna do|करो|कर दो)$/, "");
  const selected = choices.find(
    (c) =>
      c.pattern.test(normalized) ||
      c.label.toLowerCase() === text.trim().toLowerCase(),
  );
  return (
    <div
      className="review"
      ref={panel}
      role="region"
      aria-label="Video feedback"
    >
      <div className="row">
        <b aria-live="polite">
          <MessageCircle /> Video tayyar hai! Kuch change karna hai?
        </b>
        {mode === "ask" && (
          <div className="row">
            <button
              type="button"
              disabled={disabled}
              onClick={() => setMode("edit")}
            >
              Haan, change karo
            </button>
            <button
              type="button"
              onClick={() => {
                sessionStorage.setItem(key, "done");
                setMode("done");
              }}
            >
              Nahi, theek hai
            </button>
          </div>
        )}
      </div>
      {mode === "edit" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (selected && !disabled) revise(selected.patch);
          }}
        >
          <label>
            Ek change likhein ya neeche se chunein
            <input
              autoFocus
              aria-label="Video mein kya badlein"
              value={text}
              onChange={(e) => write(e.target.value)}
              placeholder={choices[0].label}
            />
          </label>
          <div className="suggestions">
            {choices.map((c) => (
              <button
                key={c.label}
                type="button"
                aria-pressed={selected === c}
                onClick={() => write(c.label)}
              >
                {c.label}
              </button>
            ))}
            {editScript && (
              <button
                type="button"
                onClick={() => {
                  setMode("ask");
                  editScript();
                }}
              >
                Script badlein
              </button>
            )}
          </div>
          <small role="status">
            {text.trim() && !selected
              ? "Yeh command samajh nahi aayi. Upar diye gaye options mein se chunein."
              : job.kind === "photo-video"
                ? "Naya AI render banega. Original Projects mein rahega."
                : "Original video Projects mein rahega."}
          </small>
          <div className="row">
            <button
              type="button"
              onClick={() => {
                write("");
                setMode("ask");
              }}
            >
              Cancel
            </button>
            <button type="submit" disabled={disabled || !selected}>
              <WandSparkles />
              Naya version banayein
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
