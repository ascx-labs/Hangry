"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const BreakEvenPricing = memo(function BreakEvenPricing({
  onChoose,
}: Readonly<{ onChoose?: (plan: string) => void }>) {
  const [count, setCount] = useState(32);
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState("");
  const plans = [
    { name: "Metered", cost: count * 2 },
    { name: "Unlimited", cost: 40 },
  ];
  const savings = Math.abs(count * 2 - 40);
  const best = count < 20 ? "Metered" : "Unlimited";
  return (
    <Card className="w-full max-w-xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Metered or unlimited?</h2>
        <p className="typography-body">Pay $2 per export or $40 per month for unlimited exports.</p>
        <Slider
          label="Monthly exports"
          min={0}
          max={60}
          value={count}
          onValueChange={(v) => setCount(v)}
        />
        {plans.map(({ name, cost }) => (
          <div className="grid min-w-0 gap-3" key={name}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <strong>{name}</strong>
              <span>${cost}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-muted">
              <motion.div
                className="h-full origin-left rounded-full bg-primary"
                animate={{ scaleX: cost / 120 }}
                transition={{ duration: reduced ? 0 : 0.18 }}
              />
            </div>
          </div>
        ))}
        <output className="rounded-lg bg-muted p-4 text-sm">
          {savings
            ? best + " saves $" + savings + " per month."
            : "Both plans cost $40 at 20 exports."}
        </output>
        <Button
          onClick={() => {
            setSelected(best);
            onChoose?.(best);
          }}
        >
          {selected === best ? "Selected · " : "Choose "}
          {best}
        </Button>
      </div>
    </Card>
  );
});
