"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { LampDesk } from "lucide-react";
const presets = [
  { name: "Read", light: 75, warmth: 45 },
  { name: "Work", light: 100, warmth: 12 },
  { name: "Rest", light: 35, warmth: 95 },
];
export const SceneController = memo(function SceneController({
  onSave,
}: Readonly<{ onSave?: (brightness: number, warmth: number) => void }>) {
  const [light, setLight] = useState(75);
  const [warmth, setWarmth] = useState(45);
  const [scenes, setScenes] = useState(presets);
  const reduced = useReducedMotion();
  const color = "hsl(" + (48 - warmth * 0.25) + " 95% " + (96 - warmth * 0.4) + "%)";
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Scene Controller</h2>
        <div className="relative grid h-44 place-items-center overflow-hidden rounded-xl bg-zinc-950">
          <motion.div
            className="absolute size-44 rounded-full blur-3xl"
            animate={{ backgroundColor: color, opacity: light / 100 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
          />
          <LampDesk size={60} className="relative text-white" strokeWidth={1.25} />
        </div>
        <div className="flex flex-wrap gap-2">
          {scenes.map((s) => (
            <Button
              size="compact"
              variant={s.light === light && s.warmth === warmth ? "secondary" : "outline"}
              key={s.name}
              onClick={() => {
                setLight(s.light);
                setWarmth(s.warmth);
              }}
            >
              {s.name}
            </Button>
          ))}
        </div>
        <Slider
          label="Brightness"
          min={0}
          max={100}
          value={light}
          onValueChange={(v) => setLight(v)}
        />
        <Slider
          label="Warmth"
          min={0}
          max={100}
          value={warmth}
          onValueChange={(v) => setWarmth(v)}
        />
        <Button
          onClick={() => {
            setScenes([...presets, { name: "Custom", light, warmth }]);
            onSave?.(light, warmth);
          }}
        >
          Save custom scene
        </Button>
      </div>
    </Card>
  );
});
