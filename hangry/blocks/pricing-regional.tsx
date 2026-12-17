"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Select } from "@/hangry/components/select";
const plans = [
  { name: "Starter", cost: 0, features: ["1 project", "1 GB storage", "Community support"] },
  { name: "Studio", cost: 19, features: ["20 projects", "50 GB storage", "Email support"] },
  {
    name: "Scale",
    cost: 59,
    features: ["Unlimited projects", "500 GB storage", "Priority support"],
  },
];
const markets = [
  { value: "United States", currency: "USD", locale: "en-US", prices: [0, 19, 59] },
  { value: "United Kingdom", currency: "GBP", locale: "en-GB", prices: [0, 15, 47] },
  { value: "Germany", currency: "EUR", locale: "de-DE", prices: [0, 18, 55] },
  { value: "Japan", currency: "JPY", locale: "ja-JP", prices: [0, 2900, 8900] },
];
export const RegionalPricing = memo(function RegionalPricing({
  onChoose,
}: Readonly<{ onChoose?: (plan: string, currency: string, price: number) => void }>) {
  const [region, setRegion] = useState(markets[0].value);
  const [choice, setChoice] = useState("");
  const market = markets.find((x) => x.value === region) ?? markets[0];
  const format = new Intl.NumberFormat(market.locale, {
    style: "currency",
    currency: market.currency,
    maximumFractionDigits: 0,
  });
  return (
    <section className="grid min-w-0 gap-3 @container w-full max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Local pricing</h2>
        <div className="w-48">
          <Select
            label="Billing market"
            options={markets.map(({ currency, value }) => ({
              value,
              label: value + " · " + currency,
            }))}
            value={region}
            onValueChange={(v) => {
              if (v) {
                setRegion(v);
                setChoice("");
              }
            }}
          />
        </div>
      </div>
      <div className="grid gap-3 @2xl:grid-cols-3">
        {plans.map((plan, i) => (
          <Card className="max-w-none" key={plan.name}>
            <div className="grid min-w-0 gap-3">
              <h3 className="typography-subsection-title">{plan.name}</h3>
              <strong className="text-3xl">{format.format(market.prices[i])}</strong>
              <span className="typography-caption">per month</span>
              <Button
                variant={choice === plan.name ? "primary" : "outline"}
                onClick={() => {
                  setChoice(plan.name);
                  onChoose?.(plan.name, market.currency, market.prices[i]);
                }}
              >
                {choice === plan.name ? "Selected" : "Choose"}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
});
