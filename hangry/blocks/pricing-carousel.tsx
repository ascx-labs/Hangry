"use client";
import { memo, useRef, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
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
export const PricingCarousel = memo(function PricingCarousel({
  onChoose,
}: Readonly<{ onChoose?: (name: string) => void }>) {
  const [choice, setChoice] = useState("");
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  function go(i: number) {
    const el = track.current;
    if (el) el.scrollTo({ left: el.clientWidth * i, behavior: reduced ? "instant" : "smooth" });
  }
  return (
    <section aria-label="Plans" className="grid min-w-0 gap-3 w-full max-w-lg">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Choose a plan</h2>
        <div className="flex gap-2">
          <Button
            size="icon"
            aria-label="Previous plan"
            variant="outline"
            disabled={active === 0}
            onClick={() => go(active - 1)}
          >
            ←
          </Button>
          <Button
            size="icon"
            aria-label="Next plan"
            variant="outline"
            disabled={active === plans.length - 1}
            onClick={() => go(active + 1)}
          >
            →
          </Button>
        </div>
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto"
        onScroll={(e) => {
          const t = e.currentTarget;
          setActive(Math.round(t.scrollLeft / t.clientWidth));
        }}
      >
        {plans.map((plan) => (
          <div className="w-full shrink-0 snap-start p-1" key={plan.name}>
            <Card className="max-w-none">
              <div className="grid min-w-0 gap-3">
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
              </div>
            </Card>
          </div>
        ))}
      </div>
      <output className="typography-caption text-center">
        {active + 1} / {plans.length}
      </output>
    </section>
  );
});
