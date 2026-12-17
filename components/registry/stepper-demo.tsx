"use client";

import { memo, useState } from "react";
import { Button } from "@/hangry/components/button";
import { Stepper } from "@/hangry/components/stepper";

const steps = ["Contact details", "Delivery address", "Payment", "Review order"];

export const StepperDemo = memo(function StepperDemo() {
  const [current, setCurrent] = useState(2);
  const finished = current > steps.length;
  return (
    <div className="grid gap-6">
      <Stepper steps={steps} current={current} label="Checkout" />
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" disabled={current === 1} onClick={() => setCurrent(current - 1)}>
          Back
        </Button>
        <Button onClick={() => setCurrent(finished ? 1 : current + 1)}>
          {finished ? "Restart" : "Continue"}
        </Button>
      </div>
      <output className="sr-only">{finished ? "Checkout complete" : steps[current - 1]}</output>
    </div>
  );
});
