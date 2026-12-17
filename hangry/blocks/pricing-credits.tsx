"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
const packs = [
  { credits: 100, cost: 10 },
  { credits: 500, cost: 40 },
  { credits: 2000, cost: 120 },
];
export const CreditPackages = memo(function CreditPackages({
  onBuy,
}: Readonly<{ onBuy?: (credits: number, priceUSD: number) => void }>) {
  const [selected, setSelected] = useState(0);
  return (
    <section className="grid min-w-0 gap-3 @container w-full max-w-4xl">
      <h2 className="typography-section-title">Top up your credits</h2>
      <p className="typography-body">One payment. Credits never expire.</p>
      <div className="grid gap-4 @2xl:grid-cols-3">
        {packs.map(({ credits, cost }) => (
          <Card className="max-w-none" key={credits}>
            <div className="grid min-w-0 gap-3">
              <h3 className="typography-subsection-title">
                {credits.toLocaleString("en-US")} credits
              </h3>
              <strong className="text-4xl">${cost}</strong>
              <span className="typography-caption">
                {Math.round((cost * 100) / credits)}¢ each ·{" "}
                {100 - Math.round((cost * 1000) / credits)}% off
              </span>
              <Button
                variant={selected === credits ? "primary" : "outline"}
                aria-pressed={selected === credits}
                onClick={() => {
                  setSelected(credits);
                  onBuy?.(credits, cost);
                }}
              >
                {selected === credits ? "Selected" : "Choose pack"}
              </Button>
            </div>
          </Card>
        ))}
      </div>
      <output className="typography-caption">
        {selected > 0 ? selected + " credits selected" : ""}
      </output>
    </section>
  );
});
