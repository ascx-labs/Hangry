"use client";

import { useCallback, useEffect, useRef } from "react";

const source = "data:audio/wav;base64,__AUDIO__";

export type SoundOptions = {
  volume?: number;
  playbackRate?: number;
  muted?: boolean;
  loop?: boolean;
};

function configure(audio: HTMLAudioElement, options: SoundOptions) {
  audio.volume = Math.max(0, Math.min(1, options.volume ?? 1));
  audio.preservesPitch = false;
  audio.playbackRate = Math.max(0.25, Math.min(4, options.playbackRate ?? 1));
  audio.muted = options.muted ?? false;
  audio.loop = options.loop ?? false;
}

function restart(audio: HTMLAudioElement) {
  audio.currentTime = 0;
  void audio.play().catch(() => {
    // Rapid clicks and browser autoplay policies can interrupt playback.
  });
}

let single: HTMLAudioElement | undefined;

export function playSound() {
  if (typeof Audio === "undefined") return;
  single ??= new Audio(source);
  restart(single);
}

export function useSound({
  volume = 1,
  playbackRate = 1,
  muted = false,
  loop = false,
}: SoundOptions = {}) {
  const player = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(source);
    player.current = audio;
    return () => {
      audio.pause();
      player.current = null;
    };
  }, []);

  useEffect(() => {
    if (player.current) configure(player.current, { volume, playbackRate, muted, loop });
  }, [volume, playbackRate, muted, loop]);

  const play = useCallback(() => {
    if (player.current) restart(player.current);
  }, []);

  const stop = useCallback(() => {
    const audio = player.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }, []);

  return { play, stop };
}
