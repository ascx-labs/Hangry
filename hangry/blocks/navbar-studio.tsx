"use client";
import { memo, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";
import { Play, Pause } from "lucide-react";
const bars = [7, 12, 19, 9, 24, 15, 8, 18, 10, 5].map((height, key) => ({ height, key }));
export const StudioNavbar = memo(function StudioNavbar({
  brand = "Hangry UI",
  title = "Daybreak",
  src = "/daybreak.wav",
}: Readonly<{ brand?: string; title?: string; src?: string }>) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useReducedMotion();
  async function toggle() {
    const el = audio.current;
    if (!el) return;
    if (!el.paused) {
      el.pause();
      return;
    }
    setFailed(false);
    try {
      await el.play();
    } catch {
      setFailed(true);
    }
  }
  return (
    <nav
      aria-label="Studio"
      className="flex flex-wrap items-center justify-between gap-3 w-full max-w-5xl rounded-2xl border bg-card p-3 pl-5"
    >
      <SiteWordmark brand={brand} />
      <div className="flex flex-wrap gap-4 text-sm font-medium">
        <Link href="/blocks">Library</Link>
        <Link href="/templates">Collections</Link>
      </div>
      <div className="flex max-w-full items-center gap-3 rounded-full border bg-background p-1 pr-3">
        <audio
          ref={audio}
          src={src}
          preload="none"
          loop
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
        <Button
          variant="secondary"
          size="icon"
          className="rounded-full!"
          aria-label={playing ? "Pause soundtrack" : "Play soundtrack"}
          onClick={toggle}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </Button>
        <span className="truncate text-sm">{failed ? "Audio unavailable" : title}</span>
        <span aria-hidden className="flex h-6 items-center gap-0.5">
          {bars.map(({ key, height }) => (
            <motion.span
              key={key}
              className="w-0.5 rounded-full bg-lime-600 dark:bg-lime-400"
              style={{ height }}
              animate={{ scaleY: playing && !reduced ? [0.4, 1, 0.35] : 0.75 }}
              transition={
                playing && !reduced
                  ? { duration: 0.45 + key * 0.035, repeat: Infinity }
                  : { duration: 0 }
              }
            />
          ))}
        </span>
      </div>
    </nav>
  );
});
