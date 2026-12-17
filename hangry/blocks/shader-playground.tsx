"use client";
import { memo, useState } from "react";
import { MeshGradientBackground } from "@/hangry/shader/mesh-gradient-background";
import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";

export const ShaderPlayground = memo(function ShaderPlayground() {
  const [speed, setSpeed] = useState(1);
  const [light, setLight] = useState(1);
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Shader Playground</h2>
        <MeshGradientBackground className="min-h-60 rounded-xl" speed={speed} intensity={light} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          {["Dusk", "Daylight", "Pulse"].map((name, i) => (
            <Button
              variant="outline"
              key={name}
              onClick={() => {
                setSpeed([0.3, 1, 2][i]);
                setLight([0.55, 1, 1.5][i]);
              }}
            >
              {name}
            </Button>
          ))}
        </div>
        <Slider
          label="Speed"
          min={0}
          max={3}
          step={0.1}
          value={speed}
          onValueChange={(v) => setSpeed(v)}
        />
        <Slider
          label="Intensity"
          min={0}
          max={2}
          step={0.05}
          value={light}
          onValueChange={(v) => setLight(v)}
        />
      </div>
    </Card>
  );
});
