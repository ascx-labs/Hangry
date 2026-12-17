"use client";
import { memo, useState, useId } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import { Select } from "@/hangry/components/select";
import { NumberInput } from "@/hangry/components/number-input";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Coffee } from "lucide-react";
const drinks = [
  { name: "Latte", price: 425 },
  { name: "Mocha", price: 475 },
  { name: "Brew", price: 300 },
];
export const CoffeeOrder = memo(function CoffeeOrder({
  onAdd,
}: Readonly<{
  onAdd?: (order: {
    drink: string;
    size: string;
    oat: boolean;
    quantity: number;
    cents: number;
  }) => void;
}>) {
  const [drink, setDrink] = useState(drinks[0]);
  const [size, setSize] = useState("Regular");
  const [oat, setOat] = useState(false);
  const [qty, setQty] = useState<number | null>(1);
  const [receipt, setReceipt] = useState("");
  const total = (drink.price + (size === "Large" ? 75 : 0) + (oat ? 50 : 0)) * (qty ?? 0);
  const id = useId();
  const reduced = useReducedMotion();
  const order = { drink: drink.name, size, oat, quantity: qty ?? 0, cents: total };
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Coffee Order</h2>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-amber-100 p-5 text-amber-950">
          <motion.div
            key={drink.name}
            initial={reduced ? false : { rotate: -12 }}
            animate={{ rotate: 0 }}
          >
            <Coffee size={54} strokeWidth={1.3} />
          </motion.div>
          <strong className="text-2xl tracking-tight">{drink.name}</strong>
        </div>
        <div className="flex flex-wrap gap-2">
          {drinks.map((d) => (
            <Button
              key={d.name}
              size="compact"
              variant={drink === d ? "primary" : "outline"}
              onClick={() => setDrink(d)}
            >
              {d.name} · ${(d.price / 100).toFixed(2)}
            </Button>
          ))}
        </div>
        <Select
          label="Size"
          options={[
            { value: "Regular", label: "Regular" },
            { value: "Large", label: "Large (+$0.75)" },
          ]}
          value={size}
          onValueChange={(v) => {
            if (v) setSize(v);
          }}
        />
        <label className="flex flex-wrap items-center justify-between gap-3" htmlFor={id}>
          Oat milk (+$0.50)
          <Switch id={id} checked={oat} onChange={() => setOat(!oat)} />
        </label>
        <NumberInput
          label="Quantity"
          value={qty}
          min={1}
          max={10}
          onValueChange={(v) => setQty(v)}
        />
        <Button
          disabled={!qty}
          onClick={() => {
            onAdd?.(order);
            setReceipt(JSON.stringify(order));
          }}
        >
          {receipt === JSON.stringify(order) ? "Selected" : "Choose drink"} · $
          {(total / 100).toFixed(2)}
        </Button>
      </div>
    </Card>
  );
});
