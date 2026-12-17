"use client";

import { memo, useState } from "react";
import { HorizonBackground } from "@/hangry/shader/horizon-background";

export const HorizonDemo = memo(function HorizonDemo() {
  const [speed, setSpeed] = useState(1);
  return (
    <div className="relative isolate min-h-96 w-full">
      <HorizonBackground speed={speed} />
      <label className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-card px-3 py-2 text-sm text-card-foreground">
        Speed{" "}
        <input
          className="w-24 accent-primary"
          type="range"
          min={0}
          max={2}
          step={0.05}
          value={speed}
          onChange={(e) => setSpeed(e.target.valueAsNumber)}
        />
        <output className="w-12 tabular-nums">{Math.round(speed * 100)}%</output>
      </label>
    </div>
  );
});
