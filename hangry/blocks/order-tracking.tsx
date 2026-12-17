import { memo } from "react";

import { Card } from "@/hangry/components/card";
import { Progress } from "@/hangry/components/progress";
import { CopyButton } from "@/hangry/components/copy-button";
import { Stepper } from "@/hangry/components/stepper";
const seed = [
  "Order confirmed · June 8",
  "Packed · June 9",
  "Out for delivery · June 11",
  "Delivered",
];
export const OrderTracking = memo(function OrderTracking({
  reference = "ST-4291",
  current = 3,
  steps = seed,
}: Readonly<{ reference?: string; current?: number; steps?: string[] }>) {
  return (
    <Card className="max-w-lg">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Order {reference}</h2>
        <CopyButton text={reference} label="Copy ID" />
      </header>
      <Progress
        label="Delivery progress"
        value={Math.min(100, Math.round((100 * current) / Math.max(steps.length, 1)))}
      />
      <Stepper steps={steps} current={current} label="Delivery milestones" />
    </Card>
  );
});
