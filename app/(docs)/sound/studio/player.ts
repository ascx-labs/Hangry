"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

  function start(slug: string) {
    const sound = bySlug.get(slug);
    if (!sound) return;
    const audio = new Audio(sound.src);
    audio.volume = 0.75;
    active.current.add(audio);
    function finish() {
      if (!active.current.delete(audio)) return;
      if (!pending.current.size && !active.current.size) setPlaying(false);
    }
    audio.onplaying = () => recordPlay(slug);
    audio.onended = finish;
    audio.play().catch(() => {
      if (active.current.has(audio)) toast.error("Could not play " + sound.name);
      finish();
    });
  }

  function run(steps: Step[]) {
    stop();
    setPlaying(true);
    let offset = 0;
    for (const { slug, delay } of steps) {
      offset += delay;
      if (!offset) {
        start(slug);
        continue;
      }
      const timer = window.setTimeout(() => {
        pending.current.delete(timer);
        start(slug);
      }, offset);
      pending.current.add(timer);
    }
  }
  return { run, stop, playing, play: (slug: string) => run([{ slug, delay: 0 }]) };
}
