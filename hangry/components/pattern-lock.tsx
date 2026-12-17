"use client";
import { memo, useRef, useState } from "react";

import { Button } from "@/hangry/components/button";
const dots = [0, 1, 2, 3, 4, 5, 6, 7, 8];
export const PatternLock = memo(function PatternLock({
  onComplete,
}: Readonly<{ onComplete?: (pattern: number[]) => void }>) {
  const [points, setPoints] = useState<number[]>([]);
  const dragging = useRef(false);
  const board = useRef<HTMLFieldSetElement>(null);
  function addPoint(n: number) {
    setPoints((p) => (p.includes(n) ? p : [...p, n]));
  }
  return (
    <div className="grid justify-items-center gap-5">
      <fieldset
        className="relative grid size-60 touch-none grid-cols-3 place-items-center rounded-3xl border border-border bg-card"
        ref={board}
        aria-label="Choose a pattern"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
            points={points
              .map((n) => 40 + (n % 3) * 80 + "," + (40 + Math.floor(n / 3) * 80))
              .join(" ")}
          />
        </svg>
        {dots.map((n) => (
          <button
            key={n}
            type="button"
            data-point={n}
            aria-label={"Point " + (n + 1)}
            aria-pressed={points.includes(n)}
            className="relative grid size-14 place-items-center rounded-full aria-pressed:bg-primary/15"
            onClick={() => addPoint(n)}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              dragging.current = true;
              addPoint(n);
            }}
            onPointerMove={(e) => {
              if (!dragging.current) return;
              const dot = document
                .elementFromPoint(e.clientX, e.clientY)
                ?.closest<HTMLElement>("[data-point]");
              if (dot && board.current?.contains(dot)) addPoint(Number(dot.dataset.point));
            }}
            onLostPointerCapture={() => {
              dragging.current = false;
            }}
          >
            <span className="size-4 rounded-full bg-primary" />
          </button>
        ))}
      </fieldset>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={() => setPoints([])}>
          Clear
        </Button>
        <Button
          disabled={points.length < 4}
          onClick={() => {
            onComplete?.(points);
            setPoints([]);
          }}
        >
          Use pattern
        </Button>
      </div>
      <output className="typography-caption">{points.length} points · minimum 4</output>
    </div>
  );
});
