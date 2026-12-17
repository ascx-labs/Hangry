"use client";
import { memo, useState, useId } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Checkbox } from "@/hangry/components/checkbox";
import { NumberTicker } from "@/hangry/components/number-ticker";
import { Slider } from "@/hangry/components/slider";
const addons = [
  { name: "Analytics", cost: 12 },
  { name: "Priority support", cost: 25 },
  { name: "Custom domain", cost: 6 },
];
export const BuildYourPlan = memo(function BuildYourPlan({
  onChoose,
}: Readonly<{ onChoose?: (summary: string, monthlyUSD: number) => void }>) {
  const id = useId();
  const [seats, setSeats] = useState(3);
  const [selected, setSelected] = useState<string[]>(["Analytics"]);
  const amount =
    seats * 8 + addons.reduce((sum, x) => sum + (selected.includes(x.name) ? x.cost : 0), 0);
  const summary = [seats + " seats", ...selected].join(" · ");
  const [choice, setChoice] = useState("");
  return (
    <Card className="w-full max-w-lg">
      <div className="grid min-w-0 gap-3 gap-y-5">
        <h2 className="typography-section-title">Build Your Plan</h2>
        <Slider
          label="Seats · $8 each"
          min={1}
          max={20}
          value={seats}
          onValueChange={(v) => setSeats(v)}
        />
        {addons.map(({ name, cost }) => (
          <label
            key={name}
            htmlFor={id + cost}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <span className="inline-flex items-center gap-3">
              <Checkbox
                id={id + cost}
                checked={selected.includes(name)}
                onChange={(e) =>
                  setSelected(
                    e.target.checked ? [...selected, name] : selected.filter((x) => x !== name),
                  )
                }
              />
              {name}
            </span>
            +${cost}
          </label>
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
