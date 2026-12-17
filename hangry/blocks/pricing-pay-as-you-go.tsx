"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { NumberTicker } from "@/hangry/components/number-ticker";
import { Slider } from "@/hangry/components/slider";
const meters = [
  { name: "Compute hours", rate: 0.06 },
  { name: "Storage GB", rate: 0.02 },
  { name: "Transfer GB", rate: 0.08 },
];
export const PayAsYouGo = memo(function PayAsYouGo({
  onChoose,
}: Readonly<{ onChoose?: (summary: string, monthlyUSD: number) => void }>) {
  const [usage, setUsage] = useState([200, 100, 50]);
  const amount = Number(meters.reduce((sum, m, i) => sum + m.rate * usage[i], 0).toFixed(2));
  const summary = meters.map((m, i) => usage[i] + " " + m.name).join(", ");
  const [choice, setChoice] = useState("");
  return (
    <Card className="w-full max-w-lg">
      <div className="grid min-w-0 gap-3 gap-y-5">
        <h2 className="typography-section-title">Pay As You Go</h2>
        <p className="typography-body">Pay only for what you use. No monthly minimum.</p>
        {meters.map(({ name, rate }, i) => (
          <div key={name}>
            <Slider
              label={name}
              min={0}
              max={1000}
              step={10}
              value={usage[i]}
              onValueChange={(v) => setUsage(usage.map((x, j) => (j === i ? v : x)))}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 typography-caption">
              <span>${rate} per unit</span>
              <span>${(usage[i] * rate).toFixed(2)}</span>
            </div>
          </div>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
          <NumberTicker prefix="$" value={amount} />
          <span className="typography-caption">per month</span>
        </div>
        <Button
          onClick={() => {
            setChoice(summary);
            onChoose?.(summary, amount);
          }}
        >
          Choose plan
        </Button>
        <output className="typography-caption">
          {choice === summary ? "Selected · " + summary : ""}
        </output>
      </div>
    </Card>
  );
});
