"use client";
import { memo, useRef, useState } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";

export const SpeedDial = memo(function SpeedDial({
  actions = ["New file", "New folder", "Upload"],
  onAction,
}: Readonly<{ actions?: string[]; onAction?: (action: string) => void }>) {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState("");
  const reduced = useReducedMotion();
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <div className="flex min-h-64 flex-col-reverse items-end gap-2">
      <Button
        ref={trigger}
        aria-expanded={open}
        aria-label="Quick actions"
        size="icon"
        className="rounded-full!"
        onClick={() => setOpen(!open)}
      >
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: reduced ? 0 : 0.16 }}
        >
          <Plus />
        </motion.span>
      </Button>
      {open
        ? actions.map((a, i) => (
            <motion.div
              key={a}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, delay: reduced ? 0 : i * 0.035 }}
            >
              <Button
                variant="secondary"
                onClick={() => {
                  setResult(a);
                  setOpen(false);
                  trigger.current?.focus();
                  onAction?.(a);
                }}
              >
                {a}
              </Button>
            </motion.div>
          ))
        : null}
      <output className="typography-caption">{result}</output>
    </div>
  );
});
