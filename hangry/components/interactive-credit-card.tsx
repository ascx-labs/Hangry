"use client";
import { memo } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { useState } from "react";
import { Wifi } from "lucide-react";

type InteractiveCreditCardProps = Readonly<{
  holder: string;
  lastFour: string;
  expiry: string;
  brand?: string;
}>;
export const InteractiveCreditCard = memo(function InteractiveCreditCard({
  holder,
  lastFour,
  expiry,
  brand,
}: InteractiveCreditCardProps) {
  const [back, setBack] = useState(false);
  const reduced = useReducedMotion();
  return (
    <button
      type="button"
      aria-label="Show card back"
      aria-pressed={back}
      onClick={() => setBack(!back)}
      className="w-full rounded-2xl text-start perspective-[900px] focus-visible:outline-2 focus-visible:outline-ring"
    >
      <motion.span
        className="relative block aspect-[1.62] rounded-2xl transform-3d"
        animate={{ rotateY: back ? 180 : 0 }}
        transition={{ duration: reduced ? 0 : 0.42 }}
      >
        <span
          aria-hidden={back}
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-linear-to-br from-primary via-primary/80 to-primary/60 p-5 text-primary-foreground shadow-lg backface-hidden"
        >
          <span className="flex items-center justify-between font-semibold">
            {brand ?? "Studio"}
            <Wifi className="rotate-90" />
          </span>
          <span className="font-mono tracking-widest">•••• •••• •••• {lastFour.slice(-4)}</span>
          <span className="flex justify-between gap-3 text-sm">
            <span className="truncate">{holder}</span>
            {expiry}
          </span>
        </span>
        <span
          aria-hidden={!back}
          className="absolute inset-0 flex rotate-y-180 flex-col justify-center gap-5 rounded-2xl border border-border bg-muted backface-hidden"
        >
          <span className="h-10 bg-foreground" />
          <span className="mx-5 bg-background p-2 text-end text-sm">Signature · {holder}</span>
        </span>
      </motion.span>
    </button>
  );
});
