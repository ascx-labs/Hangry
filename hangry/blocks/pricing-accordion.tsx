"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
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
export const PricingAccordion = memo(function PricingAccordion({
  onChoose,
}: Readonly<{ onChoose?: (name: string) => void }>) {
  const [choice, setChoice] = useState("");
  const reduced = useReducedMotion();
  const [active, setActive] = useState("Studio");
  return (
    <section className="grid w-full max-w-2xl min-w-0 gap-3">
      <h2 className="typography-section-title">Compare subscriptions</h2>
      {plans.map((plan) => (
        <div key={plan.name} className="rounded-xl border bg-card p-4">
          <button
            type="button"
            className="flex w-full flex-wrap items-center justify-between gap-3 font-medium"
            aria-expanded={active === plan.name}
            onClick={() => setActive(active === plan.name ? "" : plan.name)}
          >
            {plan.name}
            <span>
              ${plan.cost} / month {active === plan.name ? "−" : "+"}
            </span>
          </button>
          <motion.div
            initial={false}
            animate={{ height: active === plan.name ? "auto" : 0 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
            className="overflow-hidden"
            inert={active !== plan.name}
          >
            <div className="grid min-w-0 gap-3 pt-3">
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
            </div>
          </motion.div>
        </div>
      ))}
    </section>
  );
});
