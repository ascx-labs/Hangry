"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const InfiniteCanvas = memo(function InfiniteCanvas() {
  const [zoom, setZoom] = useState(100);
  const [reset, setReset] = useState(0);
  const reduced = useReducedMotion();
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Infinite Canvas</h2>
        <div key={reset} className="relative h-72 overflow-hidden rounded-xl border bg-muted">
          <motion.div drag dragMomentum={false} className="absolute inset-0 cursor-grab touch-none">
            <motion.div
              animate={{ scale: zoom / 100 }}
              transition={{ duration: reduced ? 0 : 0.15 }}
              className="pointer-events-none absolute inset-0"
            >
              {["Research", "Prototype", "Review"].map((name, i) => (
                <motion.div
                  key={name}
                  drag
                  dragMomentum={false}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="pointer-events-auto absolute touch-none"
                  style={{ left: 5 + i * 25 + "%", top: 15 + i * 80 }}
                >
                  <Card className="p-4 shadow-sm">
                    <strong>{name}</strong>
                    <div className="typography-caption">Phase 0{i + 1}</div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
        <Slider
          label="Zoom (%)"
          min={40}
          max={200}
          value={zoom}
          onValueChange={(v) => setZoom(v)}
        />
        <Button
          variant="secondary"
          onClick={() => {
            setReset(reset + 1);
            setZoom(100);
          }}
        >
          Reset view
        </Button>
      </div>
    </Card>
  );
});
