"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
const plans = [
  { name: "Starter", cost: 0, features: ["1 project", "1 GB storage", "Community support"] },
  { name: "Studio", cost: 19, features: ["20 projects", "50 GB storage", "Email support"] },
  {
    name: "Scale",
    cost: 59,
    features: ["Unlimited projects", "500 GB storage", "Priority support"],
  },
];
export const PricingSlider = memo(function PricingSlider({
  onChoose,
}: Readonly<{ onChoose?: (name: string) => void }>) {
  const [choice, setChoice] = useState("");
  const reduced = useReducedMotion();
  const [tier, setTier] = useState(2);
  const plan = plans[tier - 1];
  return (
    <Card className="w-full max-w-md">
      <div className="grid min-w-0 gap-3">
        <Slider
          label="Plan tier"
          min={1}
          max={3}
          step={1}
          value={tier}
          onValueChange={(v) => setTier(v)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 typography-caption">
          {plans.map((p) => (
            <button
              type="button"
              key={p.name}
              className="py-2"
              aria-pressed={p === plan}
              onClick={() => setTier(plans.indexOf(p) + 1)}
            >
              {p.name}
            </button>
          ))}
        </div>
        <motion.div
          className="grid min-w-0 gap-3 border-t pt-4"
          key={plan.name}
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
        >
          <h3 className="typography-subsection-title">{plan.name}</h3>
          <div>
            <strong className="text-4xl">${plan.cost}</strong> / month
          </div>
          <ul className="grid min-w-0 gap-3 py-3">
            {plan.features.map((x) => (
              <li className="flex items-center gap-2 text-sm" key={x}>
                <Check size={16} />
                {x}
              </li>
            ))}
          </ul>
          <Button
            onClick={() => {
              setChoice(plan.name);
              onChoose?.(plan.name);
            }}
          >
            {choice === plan.name ? "Selected" : "Choose " + plan.name}
          </Button>
        </motion.div>
      </div>
    </Card>
  );
});
