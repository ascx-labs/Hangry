"use client";
import { memo, useRef, useState, useEffect } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const HoldToConfirm = memo(function HoldToConfirm({
  label = "Hold to confirm",
  duration = 1200,
  onConfirm,
}: Readonly<{ label?: string; duration?: number; onConfirm?: () => void }>) {
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduced = useReducedMotion();
  useEffect(() => () => clearTimeout(timer.current), []);
  function cancel() {
    clearTimeout(timer.current);
    timer.current = undefined;
    setHolding(false);
  }
  function start() {
    if (timer.current || done) return;
    setHolding(true);
    timer.current = setTimeout(() => {
      cancel();
      setDone(true);
      onConfirm?.();
    }, duration);
  }
  return (
    <div className="grid justify-items-center gap-2">
      <Button
        className="relative touch-none overflow-hidden select-none"
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          start();
        }}
        onPointerUp={cancel}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
        onBlur={cancel}
        onKeyDown={(e) => {
          if ([" ", "Enter"].includes(e.key)) {
            e.preventDefault();
            if (!e.repeat) start();
          }
        }}
        onKeyUp={cancel}
        disabled={done}
      >
        <motion.span
          initial={false}
          animate={{ scaleX: holding ? 1 : 0 }}
          transition={{ duration: holding && !reduced ? duration / 1000 : 0, ease: "linear" }}
          className="absolute inset-0 origin-left bg-primary-foreground/25"
        />
        <span className="relative">{done ? "Confirmed" : label}</span>
      </Button>
      <output className="typography-caption">{holding ? "Release to cancel" : ""}</output>
      {done ? (
        <Button size="compact" variant="ghost" onClick={() => setDone(false)}>
          Reset
        </Button>
      ) : null}
    </div>
  );
});
