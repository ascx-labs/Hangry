"use client";
import { memo, useState } from "react";
import { MeshGradientBackground } from "@/hangry/shader/mesh-gradient-background";
import { LightRayBackground } from "@/hangry/shader/light-ray-background";
import { PlasmaRiftBackground } from "@/hangry/shader/plasma-rift-background";
import { Button } from "@/hangry/components/button";
const effects = [
  { name: "Mesh", render: MeshGradientBackground },
  { name: "Light rays", render: LightRayBackground },
  { name: "Plasma", render: PlasmaRiftBackground },
];
export const ShaderGallery = memo(function ShaderGallery({
  speed = 0.25,
}: Readonly<{ speed?: number }>) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const Current = effects[index].render;
  return (
    <section className="grid w-full min-w-0 grid-cols-1 gap-4">
      <Current key={index} className="h-96 min-h-0 rounded-2xl" speed={paused ? 0 : speed} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {effects.map((e, i) => (
            <Button
              key={e.name}
              size="compact"
              variant={index === i ? "primary" : "secondary"}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {e.name}
            </Button>
          ))}
        </div>
        <Button variant="outline" onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"}
        </Button>
      </div>
    </section>
  );
});
