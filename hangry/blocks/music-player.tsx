"use client";
import Image from "next/image";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { AudioPlayer } from "@/hangry/components/audio-player";
import { Music } from "lucide-react";
const playlist = [
  { src: "/daybreak.wav", cover: "/1.webp", title: "Daybreak", artist: "Studio" },
  { src: "/evening.wav", cover: "/5.webp", title: "Evening", artist: "Studio" },
];
export const MusicPlayer = memo(function MusicPlayer({
  tracks = playlist,
}: Readonly<{ tracks?: typeof playlist }>) {
  const [index, setIndex] = useState(0);
  const track = tracks[index] ?? tracks[0];
  if (!track) return <output>Empty playlist</output>;
  return (
    <section className="@container w-full max-w-3xl">
      <div className="grid items-center gap-5 @xl:grid-cols-2">
        <Image
          width={480}
          height={480}
          sizes="(max-width: 520px) 90vw, 420px"
          src={track.cover}
          alt={track.title + " cover"}
          className="aspect-square max-h-80 w-full rounded-2xl object-cover"
        />
        <div className="grid min-w-0 gap-3 grid-cols-1">
          <AudioPlayer key={track.src} src={track.src} artist={track.artist} title={track.title} />
          {tracks.map((t, i) => (
            <Button
              key={t.src}
              variant={t === track ? "secondary" : "ghost"}
              aria-pressed={t === track}
              className="justify-start!"
              onClick={() => setIndex(i)}
            >
              <Music size={16} />
              {t.title}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
});
