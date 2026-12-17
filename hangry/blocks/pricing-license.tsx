"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { NumberTicker } from "@/hangry/components/number-ticker";
import { Check } from "lucide-react";
const licenses = [
  {
    name: "Personal",
    price: 29,
    description: "For your own noncommercial work.",
    rights: ["One creator", "Unlimited personal projects"],
  },
  {
    name: "Commercial",
    price: 89,
    description: "For an independent designer delivering a client project.",
    rights: ["One creator", "One commercial end product"],
  },
  {
    name: "Agency",
    price: 249,
    description: "For a studio working across several accounts.",
    rights: ["Up to ten creators", "Unlimited client projects"],
  },
];
export const LicensePricing = memo(function LicensePricing({
  onChoose,
}: Readonly<{ onChoose?: (name: string, price: number) => void }>) {
  const [index, setIndex] = useState(1);
  const [choice, setChoice] = useState<number>();
  const license = licenses[index];
  return (
    <Card className="w-full max-w-xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">License the collection</h2>
        <div className="flex flex-wrap gap-2">
          {licenses.map((option, i) => (
            <Button
              key={option.name}
              variant={index === i ? "primary" : "outline"}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {option.name}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          <NumberTicker prefix="$" value={license.price} />
          <span className="typography-caption">One payment</span>
        </div>
        <p className="typography-body">{license.description}</p>
        <ul className="grid min-w-0 gap-3">
          {license.rights.map((right) => (
            <li key={right} className="flex items-center gap-2 text-sm">
              <Check size={16} />
              {right}
            </li>
          ))}
        </ul>
        <Button
          onClick={() => {
            setChoice(index);
            onChoose?.(license.name, license.price);
          }}
        >
          {choice === index ? "Selected" : "Choose license"}
        </Button>
      </div>
    </Card>
  );
});
