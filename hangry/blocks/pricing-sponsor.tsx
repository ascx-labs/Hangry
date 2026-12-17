"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { NumberInput } from "@/hangry/components/number-input";
import { Heart } from "lucide-react";

export const SponsorshipPricing = memo(function SponsorshipPricing({
  onSponsor,
}: Readonly<{ onSponsor?: (monthlyUSD: number) => void }>) {
  const [amount, setAmount] = useState<number | null>(15);
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <Card className="w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <Heart size={24} />
        <h2 className="typography-section-title">Support the project</h2>
        <p className="typography-body">Help fund maintenance and new examples.</p>
        <div className="flex flex-wrap gap-2">
          {[5, 15, 50].map((n) => (
            <Button
              key={n}
              variant={amount === n ? "primary" : "outline"}
              aria-pressed={amount === n}
              onClick={() => setAmount(n)}
            >
              ${n}
            </Button>
          ))}
        </div>
        <NumberInput
          label="Monthly contribution (USD)"
          min={1}
          max={1000}
          value={amount}
          onValueChange={(v) => setAmount(v)}
        />
        <output className="typography-caption">
          {amount ? "$" + (amount * 12).toLocaleString("en-US") + " per year" : "Enter an amount"}
        </output>
        <Button
          disabled={!amount}
          onClick={() => {
            if (amount) {
              setChoice(amount);
              onSponsor?.(amount);
            }
          }}
        >
          {amount !== null && choice === amount ? "Selected" : "Sponsor monthly"}
        </Button>
      </div>
    </Card>
  );
});
