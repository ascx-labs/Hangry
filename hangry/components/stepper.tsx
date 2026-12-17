import { memo } from "react";
import { Check } from "lucide-react";

type StepperProps = Readonly<{
  steps: readonly string[];
  current: number;
  label?: string;
}>;

export const Stepper = memo(function Stepper({ steps, current, label = "Progress" }: StepperProps) {
  const active = Number.isFinite(current) ? Math.max(1, Math.trunc(current)) : 1;
  return (
    <ol aria-label={label} className="w-full">
      {steps.map((step, index) => {
        const number = index + 1;
        const done = number < active;
        const selected = number === active;
        let marker = "border-border bg-background text-muted-foreground";
        if (done) marker = "border-primary bg-primary text-primary-foreground";
        if (selected) marker = "border-primary text-primary ring-4 ring-primary/10";
        return (
          <li
            key={step}
            aria-current={selected ? "step" : undefined}
            className="relative flex min-h-14 items-start gap-3 text-sm last:min-h-0"
          >
            {number < steps.length && (
              <span
                aria-hidden="true"
                className={`absolute top-9 bottom-1 left-4 w-px ${done ? "bg-primary" : "bg-border"}`}
              />
            )}
            <span
              aria-hidden="true"
              className={`grid size-8 shrink-0 place-items-center rounded-full border font-medium tabular-nums ${marker}`}
            >
              {done ? <Check className="size-4" /> : number}
            </span>
            <span
              className={`py-1.5 wrap-anywhere ${selected ? "font-semibold text-foreground" : "text-muted-foreground"}`}
            >
              {done ? <span className="sr-only">Completed </span> : null}
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
});
