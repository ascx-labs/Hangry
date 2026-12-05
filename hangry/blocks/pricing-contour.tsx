import { memo, type ComponentProps } from "react";
import { Check } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";
import { TopographicContourMap } from "@/hangry/shader/topographic-contour-map";

type PricingContourPlan = {
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  href: string;
  label: string;
  featured?: boolean;
};

const defaultPlans: PricingContourPlan[] = [
  {
    name: "Starter",
    description: "For ideas just getting started.",
    price: "$0",
    period: "/ month",
    features: ["One project", "Core components", "Community support"],
    href: "/signup",
    label: "Start for free",
  },
  {
    name: "Pro",
    description: "For making your best work.",
    price: "$19",
    period: "/ month",
    features: [
      "Unlimited projects",
      "Every component and block",
      "New releases included",
      "Priority support",
    ],
    href: "/signup?plan=pro",
    label: "Choose Pro",
    featured: true,
  },
  {
    name: "Studio",
    description: "For teams building together.",
    price: "$49",
    period: "/ month",
    features: [
      "Everything in Pro",
      "Unlimited teammates",
      "Shared design library",
      "Dedicated support",
    ],
    href: "/signup?plan=studio",
    label: "Choose Studio",
  },
];

export const PricingContour = memo(function PricingContour({
  plans = defaultPlans,
  className,
  ...props
}: ComponentProps<"section"> & { plans?: PricingContourPlan[] } = {}) {
  return (
    <section
      {...props}
      aria-label={props["aria-label"] ?? "Pricing plans"}
      data-slot="pricing-contour"
      className={cn("@container w-full", className)}
    >
      <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className="relative isolate min-h-[29rem] max-w-none! gap-0 overflow-hidden rounded-3xl border border-neutral-800 p-6 text-white [background:#080808] shadow-none @md:p-8"
          >
            <div
              aria-hidden="true"
              className={
                plan.featured
                  ? "pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-violet-500/60"
                  : "relative -mx-6 -mt-6 mb-6 h-28 shrink-0 overflow-hidden bg-[radial-gradient(ellipse_at_top_right,#293448,#080808_75%)] [mask-image:linear-gradient(to_bottom,black_70%,transparent)] @md:-mx-8 @md:-mt-8"
              }
            >
              <TopographicContourMap
                colorScheme={plan.featured ? "violet" : "teal"}
                scale={plan.featured ? 3 : 1.4}
                density={plan.featured ? 15 : 9}
                lineWidth={plan.featured ? 2 : 0.65}
                backgroundColor={plan.featured ? [0.12, 0.045, 0.22] : undefined}
                showLabels={false}
                fadeLeft={false}
                mouseInfluence={false}
                speed={plan.featured ? 0.08 : 0}
                className="absolute! inset-0 h-full! min-h-0! border-0!"
              />
              {plan.featured && (
                <div className="absolute inset-[8px] rounded-[calc(1.5rem-8px)] bg-[linear-gradient(to_bottom,transparent_4.8rem,#080808_7rem)]" />
              )}
            </div>
            {plan.featured && (
              <div aria-hidden="true" className="-mt-6 mb-6 h-28 shrink-0 @md:-mt-8" />
            )}
            <header>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="typography-section-title text-white!">{plan.name}</h3>
                {plan.featured && (
                  <span className="rounded-full border border-white/40 px-3 py-1 text-xs font-medium">
                    Popular
                  </span>
                )}
              </div>
              <p className="typography-body mt-2 text-neutral-300!">{plan.description}</p>
            </header>
            <p className="mt-8 flex flex-wrap items-baseline gap-2">
              <span className="text-5xl font-semibold tracking-tight">{plan.price}</span>
              <span className="text-sm text-neutral-300">{plan.period}</span>
            </p>
            <ul className="mt-8 space-y-4 text-sm leading-6">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <footer className="mt-auto pt-8">
              <Button
                href={plan.href}
                variant="ghost"
                className={cn(
                  "w-full rounded-full! py-3",
                  plan.featured
                    ? "bg-white! text-black! hover:bg-neutral-100!"
                    : "bg-neutral-800! text-white! hover:bg-neutral-700!",
                )}
              >
                {plan.label}
              </Button>
            </footer>
          </Card>
        ))}
      </div>
    </section>
  );
});
