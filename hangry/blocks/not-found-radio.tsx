"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Radio } from "lucide-react";
const ticks = Array.from({ length: 51 }, (_, i) => i);
const stations = [
  { value: 912, name: "Components", href: "/components" },
  { value: 993, name: "Blocks", href: "/blocks" },
  { value: 1056, name: "Templates", href: "/templates" },
];
export const OffAir404 = memo(function OffAir404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const [frequency, setFrequency] = useState(974);
  const reduced = useReducedMotion();
  const station = stations.find((s) => Math.abs(s.value - frequency) <= 2);
  return (
    <section className="grid w-full max-w-md min-w-0 justify-items-center gap-3 text-center">
      <Card className="w-full max-w-none">
        <div className="grid min-w-0 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Radio size={20} />
            <span className="font-mono text-sm">404 / OFF AIR</span>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-zinc-950 py-5 text-amber-300">
            <output className="font-mono text-5xl tracking-tight">
              {(frequency / 10).toFixed(1)}
              <span className="text-sm"> MHz</span>
            </output>
            <div className="relative mx-5 mt-5 flex h-9 items-end justify-between" aria-hidden>
              {ticks.map((n) => (
                <span
                  key={n}
                  className={"w-px bg-amber-100/50 " + (n % 5 === 0 ? "h-full" : "h-3")}
                />
              ))}
              <motion.span
                className="absolute bottom-0 h-10 w-0.5 bg-orange-500"
                animate={{ left: (frequency - 880) / 2 + "%" }}
                transition={{ duration: reduced ? 0 : 0.1 }}
              />
            </div>
          </div>
          <Slider
            label="Tune frequency"
            min={88}
            max={108}
            step={0.1}
            value={frequency / 10}
            onValueChange={(v) => setFrequency(Math.round(v * 10))}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            {stations.map((s) => (
              <Button
                key={s.value}
                size="compact"
                variant={s === station ? "secondary" : "outline"}
                onClick={() => setFrequency(s.value)}
              >
                {(s.value / 10).toFixed(1)}
              </Button>
            ))}
          </div>
        </div>
      </Card>
      <h2 className="typography-section-title">{station ? station.name : "Page not found"}</h2>
      <p className="typography-body">
        {station
          ? "Signal restored. Open this station or keep tuning."
          : "Try a preset to pick up another page."}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {station ? <Button href={station.href}>Open {station.name}</Button> : null}
        <Button variant="outline" href={homeHref}>
          Back home
        </Button>
      </div>
    </section>
  );
});
