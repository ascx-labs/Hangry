"use client";

import { memo, useSyncExternalStore, useMemo } from "react";
import type { RegistryCategory } from "@/lib/registry";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hangry/components/toast";

type FavoriteCategory = RegistryCategory | "sound";
const changeEvent = "catalog-favorites-changed";
function storageKey(category: FavoriteCategory) {
  return category === "sound" ? "hangry.favorite-sounds" : `hangry.favorite-${category}`;
}
function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(changeEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(changeEvent, listener);
  };
}

function saved(category: FavoriteCategory) {
  try {
    return localStorage.getItem(storageKey(category)) ?? "";
  } catch {
    return "";
  }
}
function readFavorites(category: FavoriteCategory) {
  return new Set(saved(category).split(",").filter(Boolean));
}
export function useFavorites(category: FavoriteCategory) {
  const value = useSyncExternalStore(
    subscribe,
    () => saved(category),
    () => "",
  );
  return useMemo(() => new Set(value.split(",").filter(Boolean)), [value]);
}
export const FavoriteButton = memo(function FavoriteButton({
  category,
  slug,
  name,
}: Readonly<{ category: FavoriteCategory; slug: string; name: string }>) {
  const active = useSyncExternalStore(
    subscribe,
    () => readFavorites(category).has(slug),
    () => false,
  );
  function toggle() {
    const next = readFavorites(category);
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    try {
      localStorage.setItem(storageKey(category), [...next].join(","));
      window.dispatchEvent(new Event(changeEvent));
    } catch {
      toast.error("Could not save favorites in this browser.");
    }
  }
  return (
    <Button
      className="relative z-10 shrink-0"
      type="button"
      size="icon-lg"
      variant="ghost"
      aria-pressed={active}
      aria-label={`Favorite ${name}`}
      onClick={toggle}
    >
      <Heart className={active ? "fill-current text-rose-500" : "text-muted-foreground"} />
    </Button>
  );
});
