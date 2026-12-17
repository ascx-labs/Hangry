"use client";
import { memo } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Radio, ChevronDown } from "lucide-react";
import { useState } from "react";

type DynamicIslandProps = Readonly<{ summary: string; detail: string }>;
export const DynamicIsland = memo(function DynamicIsland({ summary, detail }: DynamicIslandProps) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      layout={!reduced}
      transition={{ duration: reduced ? 0 : 0.25 }}
      className={
        open
          ? "w-full rounded-3xl bg-primary p-3 text-primary-foreground"
          : "mx-auto w-fit rounded-full bg-primary text-primary-foreground"
      }
    >
      <button
        type="button"
        className="flex min-h-11 w-full items-center justify-between gap-5 rounded-full px-4 text-sm font-medium focus-visible:outline-2"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <Radio size={18} />
        {summary}
        <ChevronDown className={open ? "rotate-180" : ""} size={16} />
      </button>
      {open ? <p className="px-4 py-3 text-sm">{detail}</p> : null}
    </motion.div>
  );
});
