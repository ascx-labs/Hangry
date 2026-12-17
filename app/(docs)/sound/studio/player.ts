"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { trackAction } from "@/lib/analytics-consent";
import { toast } from "@/hangry/components/toast";
import { recordPlay } from "../history";
import sounds from "../sounds.json";

export const bySlug = new Map(sounds.map((sound) => [sound.slug, sound]));
export type Step = { slug: string; delay: number };
export function usePlayer() {
  const active = useRef(new Set<HTMLAudioElement>());
  const pending = useRef(new Set<number>());
  const [playing, setPlaying] = useState(false);

  const stop = useCallback(() => {
    pending.current.forEach((id) => window.clearTimeout(id));
    pending.current.clear();
    active.current.forEach((audio) => audio.pause());
    active.current.clear();
    setPlaying(false);
  }, []);
  useEffect(() => stop, [stop]);

  async function start(slug: string) {
    const sound = bySlug.get(slug);
    if (!sound) return;
    const { name } = sound;
    const audio = new Audio();

    active.current.add(audio);
    function finish() {
      if (!active.current.delete(audio)) return;
      if (!pending.current.size && !active.current.size) setPlaying(false);
    }
    function failed() {
      if (!active.current.has(audio)) return;
      finish();
      trackAction("sound_playback_failed", { slug, code: audio.error?.code ?? 0 });
      toast.error("Could not play " + name);
    }
    audio.onplaying = () => {
      if (active.current.has(audio)) recordPlay(slug);
    };
    audio.onended = finish;
    audio.onerror = failed;
    try {
      audio.src = sound.src;
      audio.volume = 0.75;
      await audio.play();
    } catch {
      failed();
    }
  }

  function run(steps: Step[]) {
    stop();
    const valid = steps.filter(({ slug }) => bySlug.has(slug));
    if (!valid.length) return;
    let offset = 0;
    for (const { slug, delay } of valid) {
      offset += delay;
      if (!offset) {
        void start(slug);
        continue;
      }
      const timer = window.setTimeout(() => {
        pending.current.delete(timer);
        void start(slug);
      }, offset);
      pending.current.add(timer);
    }
    setPlaying(Boolean(pending.current.size || active.current.size));
  }
  return { run, stop, playing, play: (slug: string) => run([{ slug, delay: 0 }]) };
}
