"use client";
import { memo } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

type SpinnerProps = Readonly<{ label: string }>;
export const Spinner = memo(function Spinner({ label }: SpinnerProps) {
  const reduced = useReducedMotion();
  return (
    <output className="inline-flex items-center gap-3 justify-self-center text-sm font-medium">
      <motion.span
        aria-hidden="true"
        className="size-5 rounded-full border-2 border-muted-foreground/30 border-t-primary"
        animate={{ rotate: reduced ? 0 : 360 }}
        transition={{ duration: reduced ? 0 : 0.8, ease: "linear", repeat: reduced ? 0 : Infinity }}
      />
      {label}
    </output>
  );
});
