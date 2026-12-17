"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { NumberTicker } from "@/hangry/components/number-ticker";
import { Slider } from "@/hangry/components/slider";

export const UsageCalculator = memo(function UsageCalculator({
  onChoose,
}: Readonly<{ onChoose?: (summary: string, monthlyUSD: number) => void }>) {
  const [requests, setRequests] = useState(25000);
  const extra = Math.max(0, requests / 1000 - 10) * 2;
  const amount = 9 + extra;
  const summary = requests.toLocaleString("en-US") + " requests";
  const [choice, setChoice] = useState("");
  return (
    <Card className="w-full max-w-lg">
      <div className="grid min-w-0 gap-3 gap-y-5">
        <h2 className="typography-section-title">Usage Calculator</h2>
        <p className="typography-body">
          Includes 10,000 requests for $9. Each additional 1,000 requests costs $2.
        </p>
        <Slider
          label="Monthly requests"
          min={1000}
          max={100000}
          step={1000}
          value={requests}
          onValueChange={(v) => setRequests(v)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <span>Base · $9</span>
          <span>Overage · ${extra}</span>
        </div>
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
