"use client";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { rangeStyles } from "../lib/range-styles";
import { memo } from "react";
import { Button } from "./button";
import { Plus, Minus } from "lucide-react";
import { useState, useId } from "react";

type LiquidGlassControlsProps = Readonly<{
  label: string;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
}>;
export const LiquidGlassControls = memo(function LiquidGlassControls({
  label,
  defaultValue,
  onValueChange,
}: LiquidGlassControlsProps) {
  const id = useId();
  const clamp = (n: number) => Math.max(0, Math.min(100, n));
  const [value, setValue] = useState(clamp(defaultValue ?? 50));
  function update(n: number) {
    setValue(clamp(n));
    onValueChange?.(clamp(n));
  }
  const reduced = useReducedMotion();
  return (
    <div className="grid min-w-0 grid-cols-1 gap-2 rounded-3xl border border-background/60 bg-background/70 p-4 text-foreground shadow-lg backdrop-blur-xl backdrop-saturate-150">
      <div className="flex justify-between text-sm font-medium">
        <label htmlFor={id}>{label}</label>
        <output
          className="rounded-md bg-foreground/10 px-2 font-mono text-xs leading-5"
          htmlFor={id}
        >
          <motion.span
            className="inline-block"
            key={value}
            initial={reduced ? false : { scale: 0.94 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.12 }}
          >
            {value}%
          </motion.span>
        </output>
      </div>
      <div className="flex items-center gap-2">
        <Button
          size="icon"
          variant="secondary"
          className="rounded-full!"
          aria-label={`Decrease ${label}`}
          disabled={value === 0}
          onClick={() => update(value - 5)}
        >
          <Minus size={16} />
        </Button>
        <input
          id={id}
          className={rangeStyles + " w-0 flex-1"}
          style={{
            backgroundImage: `linear-gradient(to right,var(--primary) ${value}%,var(--muted-foreground) 0)`,
          }}
          type="range"
          value={value}
          onChange={(event) => update(event.currentTarget.valueAsNumber)}
        />
        <Button
          size="icon"
          variant="secondary"
          className="rounded-full!"
          aria-label={`Increase ${label}`}
          disabled={value === 100}
          onClick={() => update(value + 5)}
        >
          <Plus size={16} />
        </Button>
      </div>
    </div>
  );
});
