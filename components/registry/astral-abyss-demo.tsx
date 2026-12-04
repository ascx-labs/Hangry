"use client";

import { memo, useState } from "react";
import { AstralAbyss, astralAbyssDefaults } from "@/hangry/shader/astral-abyss";

const sliders = [
  { key: "depth", label: "Basin depth", max: 1 },
  { key: "density", label: "Filament density", max: 1 },
  { key: "turbulence", label: "Turbulence", max: 1 },
  { key: "starlight", label: "Starlight", max: 1 },
  { key: "speed", label: "Motion", max: 2 },
] as const;

const colors = [
  { key: "filamentColor", label: "Filaments" },
  { key: "backgroundColor", label: "Background" },
] as const;

export const AstralAbyssDemo = memo(function AstralAbyssDemo() {
  const [settings, setSettings] = useState(astralAbyssDefaults);

  return (
    <div className="relative h-full w-full">
      <AstralAbyss {...settings} className="absolute inset-0 min-h-0 border-0" />
      <details className="absolute right-4 bottom-4 z-10 max-h-[calc(100%-5rem)] w-fit max-w-[calc(100%-2rem)] overflow-y-auto rounded-md border border-border bg-card text-foreground">
        <summary className="cursor-pointer px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
          Adjust scene
        </summary>
        <div className="grid w-64 max-w-full gap-2 border-t border-border p-3">
          {sliders.map(({ key, label, max }) => (
            <label key={key} className="grid gap-1 text-sm">
              {label}
              <input
                type="range"
                min={0}
                max={max}
                step={0.01}
                value={settings[key]}
                className="h-6 w-full accent-foreground"
                onChange={(event) => {
                  const value = event.currentTarget.valueAsNumber;
                  setSettings((current) => ({ ...current, [key]: value }));
                }}
              />
            </label>
          ))}
          {colors.map(({ key, label }) => (
            <label key={key} className="flex items-center justify-between gap-3 text-sm">
              {label}
              <input
                type="color"
                value={settings[key]}
                className="h-8 w-10 cursor-pointer"
                onChange={(event) => {
                  const value = event.currentTarget.value;
                  setSettings((current) => ({ ...current, [key]: value }));
                }}
              />
            </label>
          ))}
        </div>
      </details>
    </div>
  );
});
