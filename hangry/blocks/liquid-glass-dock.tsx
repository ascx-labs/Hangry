"use client";
import { memo, useRef, useState } from "react";

import { Button } from "@/hangry/components/button";
import { MagneticDock } from "@/hangry/components/magnetic-dock";
import { Play, Pause } from "lucide-react";
import { Linear, Spotify, Gmail, Notion, Slack } from "@ridemountainpig/svgl-react";
const destinations = [
  { label: "Linear", href: "https://linear.app", icon: <Linear className="size-7" /> },
  { label: "Spotify", href: "https://open.spotify.com", icon: <Spotify className="size-7" /> },
  { label: "Gmail", href: "https://mail.google.com", icon: <Gmail className="size-7" /> },
  { label: "Notion", href: "https://www.notion.com", icon: <Notion className="size-7" /> },
  { label: "Slack", href: "https://slack.com", icon: <Slack className="size-7" /> },
];
export const LiquidGlassDock = memo(function LiquidGlassDock({
  links = destinations,
  wallpaper = "/3.webp",
}: Readonly<{ links?: typeof destinations; wallpaper?: string }>) {
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  return (
    <div
      className="grid min-h-80 w-full content-end justify-items-center gap-3 rounded-3xl bg-zinc-800 bg-cover bg-center p-4 pb-8 [&_a]:bg-background/80 [&_nav]:border-white/30 [&_nav]:bg-white/15 [&_nav]:backdrop-blur-xl [&_nav]:backdrop-saturate-150"
      style={{ backgroundImage: 'url("' + wallpaper + '")' }}
    >
      <div className="flex max-w-full items-center gap-4 rounded-2xl border border-white/25 bg-black/40 p-3 text-white backdrop-blur-xl">
        <audio
          ref={audio}
          src="/daybreak.wav"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <span aria-hidden="true" className="size-10 rounded-lg bg-[url(/1.webp)] bg-cover" />
        <div className="text-sm">
          Daybreak<p className="text-xs text-white/80">Studio</p>
        </div>
        <Button
          variant="secondary"
          size="icon"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => {
            const a = audio.current;
            if (!a) return;
            if (a.paused) void a.play();
            else a.pause();
          }}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </Button>
      </div>
      <MagneticDock links={links} />
    </div>
  );
});
