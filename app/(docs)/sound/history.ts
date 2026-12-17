"use client";

import { trackAction } from "@/lib/analytics-consent";

import { useSyncExternalStore } from "react";

const key = "hangry.sound-history";
const updated = "hangry-sound-history-changed";
function read() {
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}
function subscribe(listener: () => void) {
  window.addEventListener(updated, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(updated, listener);
    window.removeEventListener("storage", listener);
  };
}

export function recordPlay(slug: string) {
  trackAction("sound_played", { slug });
  const recent = read()
    .split(",")
    .filter((item) => item && item !== slug);
  try {
    window.localStorage.setItem(key, [slug, ...recent].slice(0, 20).join(","));
    window.dispatchEvent(new Event(updated));
  } catch {
    // Playback remains available when browser storage is disabled.
  }
}
export function useRecentSounds() {
  return useSyncExternalStore(subscribe, read, () => "");
}
