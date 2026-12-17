"use client";
import { memo, useRef, useState, useEffect } from "react";
import { useAnimate } from "motion/react";
import { Button } from "@/hangry/components/button";
import { useReducedMotion } from "motion/react";
import { Asterisk } from "lucide-react";

export const Marquee = memo(function Marquee({
  items = ["Typography", "Motion", "Components", "Shaders", "Templates", "Icons"],
  seconds = 22,
}: Readonly<{ items?: string[]; seconds?: number }>) {
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [scope, animate] = useAnimate();
  useEffect(() => {
    if (!track.current || reduced || paused) return;
    const run = animate(
      track.current,
      { x: ["0%", "-50%"] },
      { duration: Math.max(1, seconds), ease: "linear", repeat: Infinity },
    );
    return () => run.stop();
  }, [animate, reduced, paused, seconds]);
  return (
    <section
      ref={scope}
      aria-label="Highlights"
      className="grid w-full grid-cols-1 justify-items-center gap-4 overflow-hidden"
    >
      <div
        ref={track}
        className={
          reduced ? "flex w-full flex-wrap justify-center" : "flex w-max justify-self-start"
        }
      >
        {(reduced ? [0] : [0, 1]).map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className={"flex items-center gap-9 pr-9 " + (reduced ? "flex-wrap" : "")}
          >
            {items.map((t) => (
              <li key={t} className="inline-flex items-center gap-4 text-xl font-semibold">
                <Asterisk aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        ))}
      </div>
      {!reduced && (
        <Button variant="outline" size="compact" onClick={() => setPaused(!paused)}>
          {paused ? "Resume" : "Pause"}
        </Button>
      )}
    </section>
  );
});
