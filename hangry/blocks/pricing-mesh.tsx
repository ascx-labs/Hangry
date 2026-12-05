import { memo, type ComponentProps } from "react";
import { Check } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";
import { MeshGradientBackground } from "@/hangry/shader/mesh-gradient-background";

type PricingMeshPlan = {
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  href: string;
  label: string;
  featured?: boolean;
};

const defaultPlans: PricingMeshPlan[] = [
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

export const PricingMesh = memo(function PricingMesh({
  plans = defaultPlans,
  className,
  ...props
}: ComponentProps<"section"> & { plans?: PricingMeshPlan[] } = {}) {
  return (
    <section
      {...props}
      aria-label={props["aria-label"] ?? "Pricing plans"}
      data-slot="pricing-mesh"
      className={cn("@container w-full", className)}
    >
      <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className="relative isolate min-h-116 max-w-none! gap-0 overflow-hidden rounded-3xl border border-neutral-800 p-6 text-white [background:#080808] shadow-none @md:p-8"
          >
            {plan.featured && (
              <>
                <MeshGradientBackground
                  aria-hidden="true"
                  interactive={false}
                  speed={0.25}
                  className="pointer-events-none absolute inset-0 -z-10 min-h-0 border-0"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,15,65,0.68),rgba(6,6,20,0.94)_54%,rgba(15,20,65,0.85))]"
                />
              </>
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
