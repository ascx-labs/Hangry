"use client";

import { memo } from "react";
import { useReducedMotion } from "motion/react";
import * as motion from "motion/react-client";
import { cn } from "cn";

export const Skeleton = memo(function Skeleton({
  className,
  animate = true,
}: Readonly<{ className?: string; animate?: boolean }>) {
  const reduced = useReducedMotion();
  const pulse = animate && !reduced;
  return (
    <motion.span
      aria-hidden="true"
      data-slot="skeleton"
      className={cn("block h-4 w-full rounded-md bg-foreground/10", className)}
      initial={{ opacity: 1 }}
      animate={{ opacity: pulse ? [1, 0.45, 1] : 1 }}
      transition={pulse ? { duration: 1.5, repeat: 2, ease: "easeInOut" } : { duration: 0 }}
    />
  );
});
