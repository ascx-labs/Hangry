"use client";
import { memo, useState, useId } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const Tour = memo(function Tour({
  steps = ["Choose your workspace", "Find project files", "Invite a teammate"],
  onFinish,
}: Readonly<{ steps?: string[]; onFinish?: () => void }>) {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const id = useId();
  if (!steps.length) return null;
  return (
    <Card className="max-w-lg">
      <div className="flex flex-wrap gap-2">
        {steps.map((s, i) => (
          <Button
            key={s}
            aria-label={s}
            aria-pressed={step === i}
            size="icon"
            variant="secondary"
            className="relative"
            onClick={() => setStep(i)}
          >
            {i + 1}
            {i === step && (
              <motion.span
                layoutId={reduced ? undefined : id}
                className="absolute inset-0 rounded-lg ring-2 ring-primary ring-offset-2 ring-offset-card"
              />
            )}
          </Button>
        ))}
      </div>
      {step < steps.length ? (
        <>
          <p className="typography-body" aria-live="polite">
            {steps[step]}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
              Back
            </Button>
            <Button
              onClick={() => {
                if (step === steps.length - 1) onFinish?.();
                setStep(step + 1);
              }}
            >
              {step === steps.length - 1 ? "Finish" : "Next"}
            </Button>
          </div>
        </>
      ) : (
        <Button onClick={() => setStep(0)}>Restart tour</Button>
      )}
    </Card>
  );
});
