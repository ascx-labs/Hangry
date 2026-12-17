"use client";

import { memo, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/hangry/components/card";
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

export const FeatureGrid = memo(function FeatureGrid() {
  return (
    <div className="grid w-full gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-6">
      {["horizon", "dither", "ascii", "mesh-gradient", "light-ray"].map((name, i) => (
        <Card
          key={name}
          size="flush"
          as="a"
          href={"/shader/" + name + "-background"}
          className={
            i < 3
              ? "md:col-span-2 focus-visible:-outline-offset-2"
              : "md:col-span-3 focus-visible:-outline-offset-2"
          }
        >
          <div
            className="relative isolate h-32 bg-muted"
            style={{
              backgroundImage: "url(/previews/" + name + "-background.png)",
              backgroundSize: "cover",
            }}
          />
          <div className="p-4">
            <CardTitle className="capitalize">{name.replace("-", " ")}</CardTitle>
            <CardDescription>View background</CardDescription>
          </div>
        </Card>
      ))}
    </div>
  );
});
