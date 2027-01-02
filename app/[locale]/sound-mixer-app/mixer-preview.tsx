"use client";

import { useEffect, useRef, useState } from "react";
import { FaPlay, FaStop } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { PRODUCT } from "@/app/utils/product";

const sounds = [
  "leaves", "creek", "morning", "woods", "drizzle",
  "fireplace", "winter", "snow", "thunder", "city", "rain", "sea", "window",
  "cicadas", "ocean", "lake", "crickets", "meadow",
] as const;
type Sound = typeof sounds[number];
const presets = {
  forestMix: { tracks: ["leaves", "creek", "morning"], levels: [42, 26, 16] },
  cabinMix: { tracks: ["fireplace", "winter", "snow"], levels: [48, 14, 24] },
  stormMix: { tracks: ["rain", "thunder", "city"], levels: [38, 22, 16] },
  coastMix: { tracks: ["ocean", "drizzle", "sea"], levels: [43, 19, 13] },
} satisfies Record<string, { tracks: Sound[]; levels: number[] }>;
type Preset = keyof typeof presets;

type Channel = { source: AudioBufferSourceNode; fade: GainNode };

type Session = {
  context: AudioContext;
  request: AbortController;
  gains: GainNode[];
  channels: Channel[];
};

async function loadSound(session: Session, sound: Sound) {
  const response = await fetch(`/mixer/${sound}.mp3`, { signal: session.request.signal });
  if (!response.ok) throw new Error("Audio unavailable");
  return session.context.decodeAudioData(await response.arrayBuffer());
}

function playChannel(session: Session, index: number, buffer: AudioBuffer) {
  const { context, channels, gains } = session;
  const source = context.createBufferSource();
  const fade = context.createGain();
  source.buffer = buffer;
  source.loop = true;
  // Each whole-second loop is padded with 250 ms of cyclic audio at both ends.
  source.loopStart = 0.25;
  source.loopEnd = source.loopStart + Math.round(buffer.duration - 0.5);
  source.connect(fade).connect(gains[index]);
  const now = context.currentTime;
  const previous = channels[index];
  if (previous) {
    previous.fade.gain.cancelScheduledValues(now);
    previous.fade.gain.setValueAtTime(previous.fade.gain.value, now);
    previous.fade.gain.linearRampToValueAtTime(0, now + 0.25);
    previous.source.stop(now + 0.26);
  }
  fade.gain.setValueAtTime(0, now);
  fade.gain.linearRampToValueAtTime(1, now + 0.25);
  source.start(now, source.loopStart);
  channels[index] = { source, fade };
}

function dispose(session: Session | null) {
  if (!session) return;
  session.request.abort();
  void session.context.close();
}

function track(action: string, selection?: string) {
  window.gtag?.("event", action, { page_path: window.location.pathname, ...(selection && { selection }) });
}

export default function MixerPreview({ initial = "forestMix" }: { initial?: Preset }) {
  const t = useTranslations("MixerPreview");
  const download = useTranslations("Download");
  const active = useRef<Session | null>(null);
  const adjusted = useRef(false);
  const [tracks, setTracks] = useState<Sound[]>(presets[initial].tracks);
  const [levels, setLevels] = useState(presets[initial].levels);
  const [state, setState] = useState<"idle" | "loading" | "playing" | "error">("idle");

  useEffect(() => {
    function stop() {
      dispose(active.current);
      active.current = null;
      setState("idle");
    }
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      dispose(active.current);
      active.current = null;
    };
  }, []);

  async function toggle() {
    if (active.current) {
      dispose(active.current);
      active.current = null;
      setState("idle");
      track("mixer_stop");
      return;
    }

    setState("loading");
    const request = new AbortController();
    try {
      // Start the audio context in the user gesture, including on mobile Safari.
      const context = new AudioContext();
      const master = context.createDynamicsCompressor();
      master.threshold.value = -6;
      master.knee.value = 3;
      master.connect(context.destination);
      const gains = levels.map(level => {
        const gain = context.createGain();
        gain.gain.value = level / 100;
        gain.connect(master);
        return gain;
      });
      const session: Session = { context, request, gains, channels: [] };
      active.current = session;
      await context.resume();
      const buffers = await Promise.all(tracks.map(sound => loadSound(session, sound)));
      if (request.signal.aborted) return;
      buffers.forEach((buffer, i) => playChannel(session, i, buffer));
      adjusted.current = false;
      setState("playing");
      track("mixer_start", tracks.join(","));
    } catch {
      if (request.signal.aborted) return;
      dispose(active.current);
      active.current = null;
      setState("error");
    }
  }

  async function changeMix(next: Sound[], volumes: number[]) {
    setTracks(next);
    setLevels(volumes);
    const session = active.current;
    if (!session) {
      setState("idle");
      return;
    }
    setState("loading");
    try {
      const buffers = await Promise.all(next.map((sound, i) =>
        sound === tracks[i] ? null : loadSound(session, sound)
      ));
      if (session !== active.current) return;
      buffers.forEach((buffer, i) => {
        if (buffer) playChannel(session, i, buffer);
        session.gains[i].gain.setTargetAtTime(volumes[i] / 100, session.context.currentTime, 0.05);
      });
      setState("playing");
    } catch {
      if (session !== active.current) return;
      dispose(session);
      active.current = null;
      setState("error");
    }
  }

  function choose(index: number, sound: Sound) {
    track("mixer_sound", sound);
    void changeMix(tracks.map((item, i) => i === index ? sound : item), levels);
  }

  function adjust(index: number, value: number) {
    setLevels(previous => previous.map((level, i) => i === index ? value : level));
    const session = active.current;
    if (!session || state !== "playing") return;
    session.gains[index].gain.setTargetAtTime(value / 100, session.context.currentTime, 0.02);
    if (!adjusted.current) {
      adjusted.current = true;
      track("mixer_adjust");
    }
  }

  return (
    <section id="try-mixer" aria-labelledby="preview-title" className="mx-auto max-w-3xl px-5 pb-8 pt-2 text-white">
      <div className="rounded-3xl border border-emerald-200/20 bg-gradient-to-br from-emerald-950/60 to-slate-900 p-6 sm:p-9">
        <h2 id="preview-title" className="text-2xl font-semibold">{t("title")}</h2>
        <p className="mt-2 leading-7 text-white/75">{t("intro", { count: sounds.length })}</p>
        <button type="button" onClick={toggle} className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-full bg-emerald-300 px-6 font-semibold text-slate-950">
          {state === "playing" || state === "loading" ? <FaStop aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          {state === "loading" ? t("cancel") : state === "playing" ? t("stop") : t("play")}
        </button>
        <p role="status" className="mt-3 text-sm text-white/75">
          {state === "error" && t("error")}
          {state === "loading" && t("loading")}
          {state === "playing" && t("playing")}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {(Object.keys(presets) as Preset[]).map(name => {
            const preset = presets[name];
            const selected = tracks.every((sound, i) => sound === preset.tracks[i] && levels[i] === preset.levels[i]);
            return (
              <button key={name} type="button" disabled={state === "loading"} aria-pressed={selected}
                onClick={() => {
                  track("mixer_preset", name);
                  void changeMix(preset.tracks, preset.levels);
                }}
                className="min-h-11 rounded-2xl border border-white/20 px-3 text-sm hover:border-emerald-300 aria-pressed:bg-emerald-200 aria-pressed:text-slate-950">
                {t(name)}
              </button>
            );
          })}
        </div>
        <div className="my-6 space-y-3">
          {tracks.map((title, index) => (
            <div key={index}>
              <div className="flex items-center justify-between gap-2">
                <select aria-label={t("sound") + " " + (index + 1)} value={title}
                  disabled={state === "loading"} onChange={event => choose(index, event.target.value as Sound)}
                  className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/20 bg-slate-900 px-3 text-white">
                  {sounds.map(sound => (
                    <option key={sound} value={sound} disabled={sound !== title && tracks.includes(sound)}>
                      {t(sound)}
                    </option>
                  ))}
                </select>
                <span aria-hidden="true" className="w-12 text-right tabular-nums text-emerald-200">{levels[index]}%</span>
              </div>
              <input aria-label={t(title)} type="range" min="0" max="100" value={levels[index]} disabled={state === "loading"}
                aria-valuetext={levels[index] + "%"} onChange={event => adjust(index, event.target.valueAsNumber)}
                className="h-10 w-full cursor-pointer accent-emerald-300" />
            </div>
          ))}
        </div>
        <p className="mt-6 border-t border-white/10 pt-5 text-white/80">{t("save")}</p>
        <div className="mt-4 flex flex-wrap gap-4">
          {PRODUCT.stores.map((href, i) => (
            <a key={href} href={href} data-cta-location="mixer_preview" target="_blank" rel="noopener noreferrer"
              className="rounded-xl border border-white/30 px-4 py-3 font-medium hover:bg-white/10">
              {i === 0 ? download("googlePlay") : download("appStore")}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
