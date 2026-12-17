"use client";
import { memo, useRef, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
type Track = { name: string; src: string };
const bars = Array.from({ length: 20 }, (_, i) => i);
export const AudioMixer = memo(function AudioMixer({
  first = { name: "Daybreak", src: "/daybreak.wav" },
  second = { name: "Evening", src: "/evening.wav" },
}: Readonly<{ first?: Track; second?: Track }>) {
  const [mix, setMix] = useState(50);
  const [level, setLevel] = useState([70, 70]);
  const [muted, setMuted] = useState([false, false]);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const players = useRef<(HTMLAudioElement | null)[]>([]);
  const reduced = useReducedMotion();
  const tracks = [first, second];
  const gains = [
    level[0] * Math.cos((mix * Math.PI) / 200),
    level[1] * Math.sin((mix * Math.PI) / 200),
  ];
  async function toggle() {
    const nodes = players.current.filter((el): el is HTMLAudioElement => !!el);
    if (playing) {
      nodes.forEach((el) => el.pause());
      setPlaying(false);
      return;
    }
    setError("");
    try {
      await Promise.all(nodes.map((el) => el.play()));
      setPlaying(true);
    } catch {
      nodes.forEach((el) => el.pause());
      setPlaying(false);
      setError("Unable to play both tracks.");
    }
  }
  return (
    <Card className="@container w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Audio Mixer</h2>
        <div className="grid gap-4 @md:grid-cols-2">
          {tracks.map((track, i) => (
            <div key={i === 0 ? "A" : "B"} className="grid min-w-0 gap-3 rounded-xl bg-muted p-4">
              <audio
                muted={muted[i]}
                loop
                ref={(el) => {
                  players.current[i] = el;
                  if (el) el.volume = gains[i] / 100;
                }}
                src={track.src}
                preload="none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs">{i === 0 ? "CH 01" : "CH 02"}</span>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={"Mute " + track.name}
                  aria-pressed={muted[i]}
                  onClick={() => setMuted(muted.map((v, k) => (k === i ? !v : v)))}
                >
                  {!muted[i] ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </Button>
              </div>
              <div aria-hidden className="flex h-8 gap-1">
                {bars.map((n) => (
                  <motion.span
                    key={n}
                    className="flex-1 rounded-xs bg-lime-700 dark:bg-lime-400"
                    animate={{ opacity: !muted[i] && n < gains[i] / 5 ? 1 : 0.14 }}
                    transition={{ duration: reduced ? 0 : 0.12 }}
                  />
                ))}
              </div>
              <Slider
                label={track.name}
                min={0}
                max={100}
                value={level[i]}
                onValueChange={(v) => setLevel(level.map((x, k) => (k === i ? v : x)))}
              />
            </div>
          ))}
        </div>
        <Slider
          label="Crossfade · A to B"
          min={0}
          max={100}
          value={mix}
          onValueChange={(v) => setMix(v)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button onClick={toggle}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? "Pause mix" : "Play mix"}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setMix(50);
              setMuted([false, false]);
              setLevel([70, 70]);
            }}
          >
            Reset levels
          </Button>
        </div>
        <output className="typography-caption">{error}</output>
      </div>
    </Card>
  );
});
