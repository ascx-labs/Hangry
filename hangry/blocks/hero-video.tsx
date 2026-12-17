"use client";
import { memo, useRef, useState } from "react";

import { Button } from "@/hangry/components/button";
import { ArrowUpRight, Pause, Play } from "lucide-react";

export const HeroVideo = memo(function HeroVideo({
  title = "A closer look at our studio.",
  src = "/opengraph-video.mp4",
  href = "/blocks/team-showcase",
}: Readonly<{ title?: string; src?: string; href?: string }>) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  return (
    <section className="@container grid w-full gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        <Button href={href}>
          Meet the team <ArrowUpRight size={16} />
        </Button>
      </header>
      <div className="relative aspect-video max-h-96 overflow-hidden rounded-2xl bg-black">
        <video
          ref={video}
          className="size-full object-cover"
          muted
          playsInline
          src={src}
          poster="/1.webp"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <Button
          className="absolute bottom-4 left-4"
          onClick={async () => {
            if (playing) video.current?.pause();
            else
              try {
                await video.current?.play();
              } catch {
                setError(true);
              }
          }}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
          {playing ? "Pause" : "Play film"}
        </Button>
      </div>
      {error ? <output>Video unavailable</output> : null}
    </section>
  );
});
