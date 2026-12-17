"use client";
import { memo, useState, useEffect } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Star, Cloud, Moon } from "lucide-react";
const icons = [
  { name: "Star", Icon: Star },
  { name: "Cloud", Icon: Cloud },
  { name: "Moon", Icon: Moon },
];
const initial = [0, 1, 2, 1, 2, 0].map((n, i) => ({ ...icons[n], id: "tile-" + i }));
function shuffle() {
  const tiles = [...initial];
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}
export const MemoryMatch404 = memo(function MemoryMatch404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const [deck, setDeck] = useState(initial);
  const [turn, setTurn] = useState<string[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (turn.length !== 2) return;
    const timer = setTimeout(() => setTurn([]), 850);
    return () => clearTimeout(timer);
  }, [turn]);
  function flip(id: string) {
    if (turn.length > 1 || turn.includes(id)) return;
    const tile = deck.find((t) => t.id === id);
    if (!tile) return;
    const first = deck.find((t) => t.id === turn[0]);
    if (first?.name === tile.name) {
      setFound([...found, tile.name]);
      setTurn([]);
    } else setTurn([...turn, id]);
  }
  return (
    <section className="grid w-full max-w-sm min-w-0 justify-items-center gap-3 text-center">
      <h2 className="typography-section-title">404 · Lost and found</h2>
      <p className="typography-body">This page is missing. Can you find all three pairs?</p>
      <div className="grid w-full grid-cols-3 gap-2">
        {deck.map(({ id, name, Icon }, i) => {
          const shown = found.includes(name) || turn.includes(id);
          return (
            <motion.button
              type="button"
              key={id}
              disabled={shown || turn.length === 2}
              aria-label={"Tile " + (i + 1) + (shown ? " · " + name : "")}
              className={
                "grid aspect-square place-items-center rounded-xl border text-2xl font-bold focus-visible:outline-offset-2 " +
                (shown ? "bg-foreground text-background" : "bg-card hover:bg-muted")
              }
              onClick={() => flip(id)}
              animate={{ rotateY: shown ? 180 : 0 }}
              transition={{ duration: reduced ? 0 : 0.22 }}
            >
              {shown ? <Icon className="-scale-x-100" size={32} /> : <span>{i + 1}</span>}
            </motion.button>
          );
        })}
      </div>
      <output className="typography-caption">
        {found.length === 3 ? "All pairs found!" : found.length + " of 3 pairs"}
      </output>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="outline"
          onClick={() => {
            setTurn([]);
            setFound([]);
            setDeck(shuffle());
          }}
        >
          Shuffle
        </Button>
        <Button href={homeHref}>Back home</Button>
      </div>
    </section>
  );
});
