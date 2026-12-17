"use client";
import { memo, useState, useId } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowUp, ArrowDown, ArrowRight, House } from "lucide-react";
const cells = ["...#...", "##.#.#.", "...#.#.", ".###.#.", ".....#.", "####.#.", ".....#."]
  .join("")
  .split("")
  .map((c, id) => ({ id, wall: c === "#" }));
const directions = [
  { key: "ArrowLeft", icon: ArrowLeft, step: -1 },
  { key: "ArrowUp", icon: ArrowUp, step: -7 },
  { key: "ArrowDown", icon: ArrowDown, step: 7 },
  { key: "ArrowRight", icon: ArrowRight, step: 1 },
];
export const Maze404 = memo(function Maze404({ homeHref = "/" }: Readonly<{ homeHref?: string }>) {
  const [position, setPosition] = useState(0);
  const marker = useId();
  const reduced = useReducedMotion();
  function move(step: number) {
    setPosition((p) => {
      const next = p + step;
      if (!cells[next] || cells[next].wall || Math.abs((next % 7) - (p % 7)) > 1) return p;
      return next;
    });
  }
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-3 py-2 text-center">
      <div className="grid min-w-0 justify-items-center gap-3">
        <strong className="text-4xl">404</strong>
        <div aria-hidden className="grid grid-cols-7 overflow-hidden rounded-lg border bg-muted">
          {cells.map(({ id, wall }) => (
            <div
              key={id}
              className={
                "grid size-7 place-items-center sm:size-8 " + (wall ? "bg-foreground" : "")
              }
            >
              {id === position ? (
                <motion.span
                  className="size-4 rounded-full bg-orange-500"
                  layoutId={marker}
                  transition={{ duration: reduced ? 0 : 0.09 }}
                />
              ) : null}
              {id === 48 && id !== position && <House size={16} />}
            </div>
          ))}
        </div>
        <div className="flex gap-1">
          {directions.map(({ key, icon: Icon, step }) => (
            <Button
              key={key}
              size="icon"
              variant="outline"
              aria-label={key}
              onClick={() => move(step)}
              onKeyDown={(e) => {
                const dir = directions.find((x) => x.key === e.key);
                if (dir) {
                  e.preventDefault();
                  move(dir.step);
                }
              }}
            >
              <Icon size={16} />
            </Button>
          ))}
        </div>
        <output className="typography-caption">
          {position === 48 ? "You found home!" : "Move the dot to the house"}
        </output>
        <Button variant="ghost" size="compact" onClick={() => setPosition(0)}>
          Restart
        </Button>
      </div>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">Take the shortcut back whenever you like.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
