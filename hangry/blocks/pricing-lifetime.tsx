"use client";

import { memo, useState, type ComponentProps } from "react";
import { Check } from "lucide-react";
import { cn } from "cn";
import { useReducedMotion } from "motion/react";
import * as motion from "motion/react-client";
import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";
import { LinearGradientBackground } from "@/hangry/shader/linear-gradient-background";

type Plan = {
  price: string;
  period: string;
  features: string[];
};

type PricingLifetimeProps = ComponentProps<"section"> & {
  freePlan?: Plan;
  proPlan?: Plan;
  lifetimePlan?: Plan & { originalPrice: string; discount: string; href: string };
  proHref?: string;
};

const defaultFree: Plan = {
  price: "€0",
  period: "forever",
  features: [
    "Access to 43 blocks",
    "Access to 30 sounds",
    "Everything live and adjustable",
    "Up to 10 blocks on your bench",
  ],
};
const defaultPro: Plan = {
  price: "€12",
  period: "/ month",
  features: [
    "Every block and sound",
    "Unlimited projects",
    "Everything live and adjustable",
    "New releases included",
  ],
};
const defaultLifetime = {
  price: "€99",
  originalPrice: "€149",
  period: "once",
  discount: "−30%",
  features: [
    "Everything in Pro",
    "Yours for life — pay once",
    "Every future block and sound",
    "Nothing ever renews",
  ],
  href: "/signup?plan=lifetime",
};
export const PricingLifetime = memo(function PricingLifetime({
  freePlan = defaultFree,
  proPlan = defaultPro,
  lifetimePlan = defaultLifetime,
  proHref = "/signup?plan=pro",
  className,
  ...props
}: PricingLifetimeProps = {}) {
  const [selected, setSelected] = useState<"free" | "pro">("free");
  const reducedMotion = useReducedMotion();
  const plan = selected === "free" ? freePlan : proPlan;

  return (
    <section
      {...props}
      aria-label={props["aria-label"] ?? "Pricing plans"}
      data-slot="pricing-lifetime"
      className={cn("@container w-full", className)}
    >
      <div className="grid gap-4 @2xl:grid-cols-2">
        <Card className="min-h-[32rem] max-w-none! gap-0 rounded-[2rem] border border-neutral-800 p-6 text-white [background:#080808] shadow-none @md:p-8">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Choose a plan to compare"
              className="relative isolate flex rounded-full bg-neutral-900 p-1"
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-1 left-1 -z-10 w-16 rounded-full bg-black"
                initial={false}
                animate={{ x: selected === "free" ? "100%" : "0%" }}
                transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeInOut" }}
              />
              {(["pro", "free"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected === option}
                  onClick={() => setSelected(option)}
                  className="min-h-10 w-16 rounded-full text-sm font-medium text-neutral-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:text-white"
                >
                  {option === "free" ? "Free" : "Pro"}
                </button>
              ))}
            </div>
            {selected === "free" && (
              <span className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black">
                Your plan
              </span>
            )}
          </header>
          <motion.div
            key={selected}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: "easeOut" }}
          >
            <p className="mt-8 flex flex-wrap items-baseline gap-2">
              <span className="text-5xl font-semibold tracking-tight">{plan.price}</span>
              <span className="text-sm text-neutral-400">{plan.period}</span>
            </p>
            <ul className="mt-8 space-y-4 text-sm leading-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
          {selected === "free" ? (
            <Button
              disabled
              variant="ghost"
              className="mt-auto w-full rounded-full! bg-neutral-900! pt-3 pb-3 text-neutral-400!"
            >
              You’re on Free
            </Button>
          ) : (
            <Button
              href={proHref}
              variant="ghost"
              className="mt-auto w-full rounded-full! bg-white! pt-3 pb-3 text-black!"
            >
              Get Pro
            </Button>
          )}
        </Card>
        <Card className="relative isolate min-h-[32rem] max-w-none! gap-0 overflow-hidden rounded-[2rem] border-0 p-6 text-white shadow-none @md:p-8">
          <LinearGradientBackground
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 min-h-0 border-0 [background:linear-gradient(180deg,#5264ff_0%,#151c70_17%,#060617_38%,#060617_73%,#3238bb_100%)]!"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(255,255,255,0.28)_1px,transparent_1.5px)] bg-size-[12px_12px] [mask-image:linear-gradient(to_bottom,black,transparent_48%)]"
          />
          <header className="flex flex-wrap items-center gap-3">
            <h3 className="typography-section-title text-white!">Forever</h3>
            <span className="rounded-lg border border-white/70 px-2 py-0.5 text-sm">
              {lifetimePlan.discount}
            </span>
          </header>
          <p className="mt-8 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl text-indigo-200 line-through">
              <span className="sr-only">Originally </span>
              {lifetimePlan.originalPrice}
            </span>
            <span className="text-5xl font-semibold tracking-tight">{lifetimePlan.price}</span>
            <span className="text-sm text-indigo-100">{lifetimePlan.period}</span>
          </p>
          <ul className="mt-8 space-y-4 text-sm leading-6">
            {lifetimePlan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <Check className="mt-1 size-4 shrink-0" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <footer className="mt-auto pt-8 text-center">
            <Button
              href={lifetimePlan.href}
              variant="ghost"
              className="w-full rounded-full! bg-white! py-3 text-black! hover:bg-neutral-100!"
            >
              Get Pro forever
            </Button>
            <p className="mt-3 text-sm text-indigo-100">Pay once · 14-day refund</p>
          </footer>
        </Card>
      </div>
    </section>
  );
});
