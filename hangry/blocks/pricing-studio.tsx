"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { AudioLines, Check } from "lucide-react";
const passes = [
  { name: "Solo", limit: 60, price: 9 },
  { name: "Series", limit: 240, price: 24 },
  { name: "Network", limit: 600, price: 49 },
];
const segments = Array.from({ length: 40 }, (_, i) => i);
export const StudioMinutesPricing = memo(function StudioMinutesPricing({
  onChoose,
}: Readonly<{ onChoose?: (name: string, minutes: number) => void }>) {
  const [episodes, setEpisodes] = useState(4);
  const [length, setLength] = useState(35);
  const [choice, setChoice] = useState("");
  const reduced = useReducedMotion();
  const minutes = episodes * length;
  const plan = passes.find((p) => p.limit >= minutes) ?? passes[2];
  return (
    <Card className="w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="typography-section-title">Studio pass</h2>
          <AudioLines size={22} />
        </div>
        <div className="grid min-w-0 gap-3 rounded-xl bg-zinc-950 p-4 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs tracking-widest">RECORDING TIME</span>
            <output className="font-mono text-lg">
              {minutes} / {plan.limit} min
            </output>
          </div>
          <div className="flex h-10 gap-0.5" aria-hidden>
            {segments.map((i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-xs bg-lime-400"
                animate={{ opacity: i < (minutes / plan.limit) * 40 ? 1 : 0.16 }}
                transition={{ duration: reduced ? 0 : 0.14 }}
              />
            ))}
          </div>
        </div>
        <Slider
          label="Episodes per month"
          min={1}
          max={10}
          value={episodes}
          onValueChange={(v) => setEpisodes(v)}
        />
        <Slider
          label="Minutes per episode"
          min={10}
          step={5}
          max={60}
          value={length}
          onValueChange={(v) => setLength(v)}
        />
        {passes.map((p) => (
          <div
            key={p.name}
            className="flex flex-wrap items-center justify-between gap-3 border-t pt-2 text-sm"
          >
            <span>
              {p.name} · {p.limit} min
            </span>
            <span className="inline-flex items-center gap-2">
              {plan === p && (
                <>
                  <Check size={15} />
                  Best fit
                </>
              )}
              ${p.price}
            </span>
          </div>
        ))}
        <Button
          onClick={() => {
            setChoice(plan.name);
            onChoose?.(plan.name, minutes);
          }}
        >
          {choice === plan.name ? "Selected" : "Choose"} {plan.name} · ${plan.price}/mo
        </Button>
      </div>
    </Card>
  );
});
