"use client";

import { memo, useCallback, useRef, useState } from "react";
import { AudioLines, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Button } from "./button";
import { rangeStyles } from "../lib/range-styles";

type AudioPlayerProps = Readonly<{
  src: string;
  title: string;
  artist?: string;
  transcript?: string;
}>;

function time(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

export const AudioPlayer = memo(function AudioPlayer(props: AudioPlayerProps) {
  return <Track key={props.src} {...props} />;
});

const Track = memo(function Track({ src, title, artist, transcript }: AudioPlayerProps) {
  const {
    ref,
    playing,
    setPlaying,
    duration,
    setDuration,
    attachAudio,
    position,
    setPosition,
    volume,
    setVolume,
    muted,
    setMuted,
    failed,
    setFailed,
    silent,
    toggle,
  } = usePlayback();
  return (
    <figure
      aria-label={title}
      className="grid w-full min-w-0 gap-3 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm"
    >
      <figcaption className="flex min-w-0 items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-foreground">
          <AudioLines aria-hidden="true" />
        </span>
        <span className="grid min-w-0 flex-1">
          <strong className="truncate">{title}</strong>
          {artist ? <span className="truncate typography-caption">{artist}</span> : null}
        </span>
        <Button
          size="icon"
          className="shrink-0 rounded-full!"
          aria-label={playing ? "Pause" : "Play"}
          onClick={toggle}
        >
          {playing ? (
            <Pause size={18} fill="currentColor" />
          ) : (
            <Play size={18} fill="currentColor" />
          )}
        </Button>
      </figcaption>
      <audio
        ref={attachAudio}
        src={src}
        preload="metadata"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
        onDurationChange={({ currentTarget: a }) =>
          setDuration(Number.isFinite(a.duration) ? a.duration : 0)
        }
        onTimeUpdate={({ currentTarget: a }) => setPosition(a.currentTime)}
        onVolumeChange={({ currentTarget: a }) => {
          setVolume(a.volume);
          setMuted(a.muted);
        }}
      />
      <div className="relative flex h-11 items-center">
        <div aria-hidden="true" className="absolute inset-x-2 flex h-full items-center gap-0.5">
          {Array.from({ length: 60 }, (_, i) => (
            <span
              key={i}
              className={
                duration && i / 60 < position / duration
                  ? "flex-1 rounded-full bg-primary"
                  : "flex-1 rounded-full bg-muted-foreground/50"
              }
              style={{
                height: 6 + Math.round(31 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.19))),
              }}
            />
          ))}
        </div>
        <input
          type="range"
          aria-label="Seek"
          aria-valuetext={time(position) + " of " + time(duration)}
          disabled={!duration}
          max={duration}
          step={0.1}
          value={position}
          onChange={(e) => {
            if (ref.current) ref.current.currentTime = e.currentTarget.valueAsNumber;
          }}
          className={[rangeStyles, "relative w-full bg-none!"].join(" ")}
        />
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="shrink-0 font-mono text-xs tabular-nums">
          {time(position)} <span className="text-muted-foreground">/ {time(duration)}</span>
        </span>
        <div className="flex min-w-0 items-center">
          <Button
            size="icon"
            variant="ghost"
            aria-label={silent ? "Unmute" : "Mute"}
            onClick={() => {
              const audio = ref.current;
              if (!audio) return;
              if (volume === 0) audio.volume = 1;
              audio.muted = !silent;
            }}
          >
            {silent ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </Button>
          <input
            type="range"
            aria-label="Volume"
            className={[rangeStyles, "w-20"].join(" ")}
            style={{
              backgroundImage: `linear-gradient(to right,var(--primary) ${muted ? 0 : volume * 100}%,var(--muted) 0)`,
            }}
            value={muted ? 0 : Math.round(volume * 100)}
            onChange={(e) => {
              const audio = ref.current;
              if (audio) {
                audio.volume = e.currentTarget.valueAsNumber / 100;
                audio.muted = false;
              }
            }}
          />
        </div>
      </div>
      {failed ? (
        <output className="typography-caption">Playback failed. Press play to retry.</output>
      ) : null}
      {transcript ? (
        <a href={transcript} className="underline">
          Transcript
        </a>
      ) : null}
    </figure>
  );
});

function usePlayback() {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const attachAudio = useCallback((audio: HTMLAudioElement | null) => {
    ref.current = audio;
    // Metadata may already be available by the time React hydrates.
    if (audio && Number.isFinite(audio.duration)) setDuration(audio.duration);
  }, []);
  const [position, setPosition] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [failed, setFailed] = useState(false);
  const silent = muted || volume === 0;
  async function toggle() {
    const audio = ref.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setFailed(false);
    if (audio.error) audio.load();
    try {
      await audio.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
    }
  }
  return {
    ref,
    playing,
    setPlaying,
    duration,
    setDuration,
    attachAudio,
    position,
    setPosition,
    volume,
    setVolume,
    muted,
    setMuted,
    failed,
    setFailed,
    silent,
    toggle,
  };
}
