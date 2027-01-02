"use client";

import { useEffect, useRef, useState } from "react";
import { FaPlay, FaStop } from "react-icons/fa";
import { PRODUCT } from "@/app/utils/product";

const tracks = [
  { title: "Rain", file: "/rain.m4a" },
  { title: "Brown noise", file: "/brown_noise.m4a" },
];

type Session = {
  context: AudioContext;
  request: AbortController;
  gains: GainNode[];
};

function dispose(session: Session | null) {
  if (!session) return;
  session.request.abort();
  void session.context.close();
}

function track(action: string) {
  window.gtag?.("event", action, { page_path: window.location.pathname });
}

export default function MixerPreview() {
  const active = useRef<Session | null>(null);
  const adjusted = useRef(false);
  const [levels, setLevels] = useState([35, 18]);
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
      const session = { context, request, gains: tracks.map(() => context.createGain()) };
      active.current = session;
      await context.resume();
      const buffers = await Promise.all(tracks.map(async ({ file }) => {
        const response = await fetch(file, { signal: request.signal });
        if (!response.ok) throw new Error("Audio unavailable");
        return context.decodeAudioData(await response.arrayBuffer());
      }));
      if (request.signal.aborted) return;
      buffers.forEach((buffer, i) => {
        const source = context.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        const gain = session.gains[i];
        gain.gain.value = levels[i] / 100;
        source.connect(gain).connect(context.destination);
        source.start();
      });
      adjusted.current = false;
      setState("playing");
      track("mixer_start");
    } catch {
      if (request.signal.aborted) return;
      dispose(active.current);
      active.current = null;
      setState("error");
    }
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
    <section id="try-mixer" aria-labelledby="preview-title" className="mx-auto max-w-3xl scroll-mt-24 px-6">
      <div className="rounded-3xl border border-emerald-200/20 bg-gradient-to-br from-emerald-950/60 to-slate-900 p-6 sm:p-9">
        <h2 id="preview-title" className="text-2xl font-semibold">Mix rain and brown noise</h2>
        <p className="mt-2 leading-7 text-white/75">Start at a low volume. Bring up the brown noise until you can just hear it under the rain.</p>
        <div className="my-6 space-y-3">
          {tracks.map(({ title }, index) => (
            <label key={title} className="block">
              <span className="flex justify-between">{title}<span aria-hidden="true" className="tabular-nums text-emerald-200">{levels[index]}%</span></span>
              <input type="range" min="0" max="100" value={levels[index]} disabled={state === "loading"}
                aria-valuetext={levels[index] + "%"} onChange={event => adjust(index, event.target.valueAsNumber)}
                className="h-10 w-full cursor-pointer accent-emerald-300" />
            </label>
          ))}
        </div>
        <button type="button" onClick={toggle} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-emerald-300 px-6 font-semibold text-slate-950">
          {state === "playing" || state === "loading" ? <FaStop aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          {state === "loading" ? "Cancel loading" : state === "playing" ? "Stop mix" : "Play mix"}
        </button>
        <p role="status" className="mt-3 text-sm text-white/75">
          {state === "error" && "The preview couldn't load. Check your connection and try again."}
          {state === "loading" && "Loading two samples…"}
          {state === "playing" && "Playing on repeat until you stop the mix."}
        </p>
        <p className="mt-6 border-t border-white/10 pt-5 text-white/80">Recreate this mix in Calma, add a third sound, and save up to five mixes for free.</p>
        <div className="mt-4 flex flex-wrap gap-4">
          {PRODUCT.stores.map((href, i) => (
            <a key={href} href={href} data-cta-location="mixer_preview" target="_blank" rel="noopener noreferrer"
              className="rounded-xl border border-white/30 px-4 py-3 font-medium hover:bg-white/10">
              {i === 0 ? "Get it on Google Play" : "Download on the App Store"}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
