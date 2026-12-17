"use client";
import { memo, useRef, useState } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";

export const SplitButton = memo(function SplitButton({
  actions = ["Save draft", "Duplicate", "Publish"],
  onAction,
}: Readonly<{ actions?: string[]; onAction?: (action: string) => void }>) {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  function blur(e: React.FocusEvent) {
    if (!root.current?.contains(e.relatedTarget)) setOpen(false);
  }
  const [selected, setSelected] = useState(actions[0]);
  const [result, setResult] = useState("");
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  function run(a: string) {
    trigger.current?.focus();
    setSelected(a);
    setResult(a);
    setOpen(false);
    onAction?.(a);
  }
  if (!selected) return null;
  return (
    <div className="relative grid justify-items-center gap-2" ref={root}>
      <div className="flex gap-px">
        <Button className="rounded-r-none!" onClick={() => run(selected)}>
          {selected}
        </Button>
        <Button
          ref={trigger}
          onBlur={blur}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOpen(false);
          }}
          className="rounded-l-none!"
          size="icon"
          aria-expanded={open}
          aria-label="More actions"
          onClick={() => setOpen(!open)}
        >
          <ChevronDown size={16} />
        </Button>
      </div>
      {open ? (
        <motion.div
          initial={reduced ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-12 z-10 grid w-44 rounded-xl border border-border bg-popover p-1 shadow-lg"
        >
          {actions.map((a) => (
            <Button
              onBlur={blur}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setOpen(false);
                  trigger.current?.focus();
                }
              }}
              key={a}
              size="compact"
              variant="ghost"
              onClick={() => run(a)}
            >
              {a}
            </Button>
          ))}
        </motion.div>
      ) : null}
      <output className="typography-caption">{result}</output>
    </div>
  );
});
