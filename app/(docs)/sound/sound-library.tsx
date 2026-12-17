"use client";

import { trackAction } from "@/lib/analytics-consent";
import { memo, useEffect, useRef, useState } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { recordPlay } from "./history";
import { FavoriteButton } from "@/components/registry/favorites";
import { SpeedSelect, useSpeed } from "./sound-actions";
import { Button } from "@/components/ui/button";
import { Switch } from "@/hangry/components/switch";
import { toast } from "@/hangry/components/toast";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { AspectRatio } from "@/hangry/components/aspect-ratio";
import type sounds from "./sounds.json";

export type Sound = (typeof sounds)[number];

const Waveform = memo(function Waveform({
  sound,
  playing,
  loop,
}: Readonly<{ sound: Sound; playing: boolean; loop: boolean }>) {
  const reduced = useReducedMotion();
  const rate = useSpeed();
  const path = sound.peaks
    .map((height, i) => `M${i * 4 + 2} ${22 - height / 2}v${height}`)
    .join(" ");
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 192 44"
      className="w-full"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d={path} opacity={playing && !reduced ? 0.35 : 1} />
      {playing && !reduced ? (
        <motion.path
          d={path}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{
            duration: sound.ms / (1000 * rate),
            ease: "linear",
            repeat: loop ? Infinity : 0,
          }}
        />
      ) : null}
    </svg>
  );
});

export const SoundCard = memo(function SoundCard({ sound }: Readonly<{ sound: Sound }>) {
  return (
    <article className="relative isolate flex h-full flex-col">
      <AspectRatio
        ratio={16 / 9}
        className="flex items-center overflow-hidden rounded-lg border border-border bg-background px-6"
      >
        <WaveformPlayer sound={sound} />
      </AspectRatio>
      <div className="mt-5 flex items-center justify-between gap-2">
        <h3 className="typography-section-title">
          <Link
            href={`/sound/${sound.slug}`}
            className="after:absolute after:inset-0 hover:underline focus-visible:underline"
          >
            {sound.name}
          </Link>
        </h3>
        <FavoriteButton category="sound" slug={sound.slug} name={sound.name} />
      </div>
    </article>
  );
});

function useReplayShortcut(enabled: boolean, ref: React.RefObject<HTMLButtonElement | null>) {
  useEffect(() => {
    if (!enabled) return;
    function onKey(event: KeyboardEvent) {
      if (event.code !== "Space" || event.defaultPrevented || event.repeat || event.isComposing)
        return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target !== document.body && event.target !== document.documentElement) return;
      event.preventDefault();
      ref.current?.click();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled, ref]);
}

const SoundDemos = memo(function SoundDemos({
  play,
  sound,
}: Readonly<{ play: () => void; sound: Sound }>) {
  const switchId = `demo-${sound.slug}`;
  return (
    <div className="flex items-center justify-center gap-3 border-t border-border px-3 py-4 @sm:gap-6 @sm:px-6 @sm:py-5">
      <Button type="button" size="lg" onClick={play}>
        Try button
      </Button>
      <label htmlFor={switchId} className="flex items-center gap-2 text-sm">
        <Switch id={switchId} onChange={play} />
        <span className="sr-only @xs:not-sr-only">Switch</span>
      </label>
      <Button
        type="button"
        size="lg"
        variant="outline"
        onClick={() => {
          play();
          toast("New notification", { description: sound.name });
        }}
      >
        Notify
      </Button>
    </div>
  );
});

const WaveformPlayer = memo(function WaveformPlayer({
  sound,
  autoPlay = false,
}: Readonly<{ sound: Sound; autoPlay?: boolean }>) {
  const player = useRef<HTMLAudioElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const rate = useSpeed();
  useReplayShortcut(autoPlay, trigger);
  useEffect(() => {
    const audio = player.current;
    if (!audio) return;
    try {
      audio.preservesPitch = false;
      audio.playbackRate = rate;
    } catch {
      // Some mobile browsers restrict playback speed.
      trackAction("sound_speed_unsupported", { rate });
    }
  }, [rate]);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  const [loop, setLoop] = useState(false);

  useEffect(() => {
    const audio = player.current;
    if (!audio) return;

    if (autoPlay)
      void playAudio(audio).catch(() => {
        /* Manual playback remains available. */
      });
    return () => audio.pause();
  }, [autoPlay]);

  async function playAudio(audio: HTMLAudioElement) {
    audio.volume = 0.75;
    if (audio.currentTime > 0) audio.currentTime = 0;
    await audio.play();
  }

  function replay() {
    const audio = player.current;
    if (!audio) return;
    if (loop && !audio.paused) {
      audio.pause();
      return;
    }
    setError(false);
    void playAudio(audio).catch((reason: unknown) => {
      if (reason instanceof DOMException && reason.name === "AbortError") return;
      trackAction("sound_playback_failed", { slug: sound.slug, code: audio.error?.code ?? 0 });
      setPlaying(false);
      setError(true);
    });
  }

  const action = playing && loop ? "Stop" : "Play";
  return (
    <>
      <audio
        ref={player}
        src={sound.src}
        loop={loop}
        onPause={() => setPlaying(false)}
        preload={autoPlay ? "auto" : "none"}
        onPlaying={() => {
          setError(false);
          setPlaying(true);
          recordPlay(sound.slug);
        }}
        onEnded={() => setPlaying(false)}
      />
      <button
        ref={trigger}
        aria-keyshortcuts={autoPlay ? "Space" : undefined}
        type="button"
        aria-label={`${action} ${sound.name}`}
        title={`${action} sound`}
        onClick={replay}
        className={`relative z-10 flex w-full cursor-pointer items-center ${autoPlay ? "p-5 @sm:p-8" : ""} hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring ${playing ? "text-primary" : "text-muted-foreground"}`}
      >
        <Waveform sound={sound} playing={playing} loop={loop} />
      </button>
      {autoPlay && sound.slug === "loading" ? (
        <label className="mx-auto mb-5 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={loop}
            onChange={(e) => setLoop(e.currentTarget.checked)}
          />
          Loop playback
        </label>
      ) : null}
      {autoPlay ? <SoundDemos sound={sound} play={replay} /> : null}
      {error ? (
        <output className="p-4 text-destructive">Preview unavailable. Try again.</output>
      ) : null}
    </>
  );
});
const SoundLibrary = memo(function SoundLibrary({ detail }: Readonly<{ detail: Sound }>) {
  return (
    <>
      <Card className="@container gap-0 p-0">
        <WaveformPlayer sound={detail} autoPlay />
      </Card>
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <FavoriteButton category="sound" name={detail.name} slug={detail.slug} />
        <SpeedSelect />
      </div>
    </>
  );
});
export default SoundLibrary;
