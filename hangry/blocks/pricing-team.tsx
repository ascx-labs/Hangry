"use client";
import { memo, useState, useId } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import { NumberTicker } from "@/hangry/components/number-ticker";
import { Slider } from "@/hangry/components/slider";

export const TeamPricing = memo(function TeamPricing({
  onChoose,
}: Readonly<{ onChoose?: (summary: string, monthlyUSD: number) => void }>) {
  const id = useId();
  const [seats, setSeats] = useState(12);
  const [annual, setAnnual] = useState(true);
  const rate = (seats >= 10 ? 12 : 15) * (annual ? 0.8 : 1);
  const amount = Number((rate * seats).toFixed(2));
  const summary = seats + " seats · " + (annual ? "annual" : "monthly");
  const [choice, setChoice] = useState("");
  return (
    <Card className="w-full max-w-lg">
      <div className="grid min-w-0 gap-3 gap-y-5">
        <h2 className="typography-section-title">Team Pricing</h2>
        <Slider
          label="Team seats"
          min={1}
          max={100}
          value={seats}
          onValueChange={(v) => setSeats(v)}
        />
        <p className="typography-body">$15 per seat, or $12 per seat for teams of 10 or more.</p>
        <label className="flex flex-wrap items-center justify-between gap-3" htmlFor={id}>
          Annual billing · save 20%
          <Switch id={id} checked={annual} onChange={() => setAnnual(!annual)} />
        </label>
        <span className="typography-caption">
          {annual ? "Annual invoice · $" + (amount * 12).toFixed(2) : "Billed monthly"} · $
          {rate.toFixed(2)} per seat
        </span>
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
