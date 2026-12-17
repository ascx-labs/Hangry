"use client";
import { memo, useId, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import { Slider } from "@/hangry/components/slider";

export const ImageAnnotation = memo(function ImageAnnotation({
  src = "/1.webp",
}: Readonly<{ src?: string }>) {
  const id = useId();
  const [zoom, setZoom] = useState(100);
  const [note, setNote] = useState("");
  const [draw, setDraw] = useState(false);
  const [marks, setMarks] = useState<
    { id: string; x: number; y: number; note: string; points: string }[]
  >([]);
  function point(e: React.PointerEvent<HTMLButtonElement> | React.MouseEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: (100 * (e.clientX - r.left)) / r.width, y: (100 * (e.clientY - r.top)) / r.height };
  }
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Image Annotation</h2>
        <div className="max-h-72 overflow-auto rounded-xl">
          <button
            type="button"
            aria-label="Place annotation"
            style={{ width: zoom + "%", backgroundImage: "url(" + JSON.stringify(src) + ")" }}
            className={
              "relative block aspect-video cursor-crosshair bg-cover bg-center " +
              (draw ? "touch-none" : "")
            }
            onClick={(e) => {
              if (!draw) {
                const p = e.detail ? point(e) : { x: 50, y: 50 };
                setMarks([
                  ...marks,
                  { id: crypto.randomUUID(), ...p, note: note || "Review", points: "" },
                ]);
                setNote("");
              }
            }}
            onPointerDown={(e) => {
              if (!draw) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              const p = point(e);
              setMarks([
                ...marks,
                { id: crypto.randomUUID(), ...p, note: "Stroke", points: p.x + "," + p.y },
              ]);
            }}
            onPointerMove={(e) => {
              if (!draw || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const p = point(e);
              setMarks((old) =>
                old.map((m, i) =>
                  i === old.length - 1 ? { ...m, points: m.points + " " + p.x + "," + p.y } : m,
                ),
              );
            }}
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              {marks.map(
                (m) =>
                  m.points && (
                    <polyline
                      key={m.id}
                      points={m.points}
                      stroke="orange"
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                      strokeWidth={3}
                    />
                  ),
              )}
            </svg>
            {marks.map(
              (m, i) =>
                !m.points && (
                  <span
                    key={m.id}
                    className="absolute grid size-6 -translate-1/2 place-items-center rounded-full bg-white text-black"
                    style={{ left: m.x + "%", top: m.y + "%" }}
                  >
                    {i + 1}
                  </span>
                ),
            )}
          </button>
        </div>
        <Slider
          label="Zoom (%)"
          min={100}
          max={250}
          value={zoom}
          onValueChange={(v) => setZoom(v)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label
            htmlFor={id + "draw"}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            Draw
            <Switch id={id + "draw"} checked={draw} onChange={() => setDraw(!draw)} />
          </label>
          <Button
            variant="outline"
            disabled={!marks.length}
            onClick={() => setMarks(marks.slice(0, -1))}
          >
            Undo
          </Button>
        </div>
        {!draw && (
          <Input
            aria-label="Pin note"
            placeholder="Write a note, then select a point"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        )}
        <ol className="list-inside list-decimal wrap-break-word">
          {marks.map((m) => (
            <li key={m.id}>{m.note}</li>
          ))}
        </ol>
      </div>
    </Card>
  );
});
