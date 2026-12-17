"use client";
import { memo, useRef, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
type Stroke = { id: string; d: string };
export const SignaturePad = memo(function SignaturePad() {
  const [typed, setTyped] = useState(false);
  const [name, setName] = useState("");
  const [paths, setPaths] = useState<Stroke[]>([]);
  const surface = useRef<SVGSVGElement>(null);
  const active = useRef<number | null>(null);
  const [error, setError] = useState("");
  function point(e: React.PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * 600) / r.width, y: ((e.clientY - r.top) * 220) / r.height };
  }
  function end(e: React.PointerEvent) {
    if (active.current === e.pointerId) active.current = null;
  }
  async function save() {
    if (!surface.current) return;
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(surface.current)], { type: "image/svg+xml" }),
    );
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 440;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error();
      ctx.drawImage(image, 0, 0, 1200, 440);
      const link = document.createElement("a");
      link.download = "signature.png";
      link.href = canvas.toDataURL();
      link.click();
      setError("");
    } catch {
      setError("Could not export the signature.");
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Signature Pad</h2>
        <div className="flex gap-2">
          {["Draw", "Type"].map((mode) => (
            <Button
              key={mode}
              variant={typed === (mode === "Type") ? "secondary" : "ghost"}
              aria-pressed={typed === (mode === "Type")}
              onClick={() => setTyped(mode === "Type")}
            >
              {mode}
            </Button>
          ))}
        </div>
        {typed ? (
          <Input
            placeholder="Full name"
            aria-label="Full name"
            maxLength={32}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        ) : null}
        <div className="relative rounded-xl bg-white">
          <div className="pointer-events-none absolute inset-x-4 bottom-1/4 border-b border-dashed border-zinc-300" />
          <svg
            ref={surface}
            width="600"
            height="220"
            viewBox="0 0 600 220"
            className="relative h-auto w-full touch-none"
            aria-label="Signature preview"
            onPointerDown={(e) => {
              if (typed || active.current !== null) return;
              active.current = e.pointerId;
              e.currentTarget.setPointerCapture(e.pointerId);
              const { x, y } = point(e);
              setPaths([...paths, { id: crypto.randomUUID(), d: "M" + x + " " + y + "l0.1 0" }]);
            }}
            onPointerMove={(e) => {
              if (active.current !== e.pointerId || typed) return;
              const { x, y } = point(e);
              setPaths((prev) =>
                prev.map((p, i) =>
                  i === prev.length - 1 ? { ...p, d: p.d + " L" + x + " " + y } : p,
                ),
              );
            }}
            onPointerUp={end}
            onPointerCancel={end}
            onLostPointerCapture={end}
          >
            {typed ? (
              <text
                x="300"
                y="145"
                fill="#18181b"
                textAnchor="middle"
                fontStyle="italic"
                fontFamily="serif"
                fontSize={Math.min(80, 520 / Math.max(1, name.length))}
              >
                {name}
              </text>
            ) : (
              paths.map((p) => (
                <path
                  key={p.id}
                  d={p.d}
                  fill="none"
                  stroke="#18181b"
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))
            )}
          </svg>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="outline"
            disabled={typed || !paths.length}
            onClick={() => setPaths(paths.slice(0, -1))}
          >
            Undo
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              if (typed) setName("");
              else setPaths([]);
            }}
          >
            Clear
          </Button>
          <Button disabled={typed ? !name.trim() : !paths.length} onClick={save}>
            Download PNG
          </Button>
        </div>
        <output className="typography-caption">{error}</output>
      </div>
    </Card>
  );
});
