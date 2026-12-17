"use client";

import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export function usePanelMotion(kind: "popup" | "drawer" | "backdrop" = "popup") {
  const reduced = useReducedMotion();
  const drawer = kind === "drawer";
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: drawer ? "100%" : kind === "popup" ? 5 : 0 }}
      animate={{ opacity: 1, y: drawer ? "0%" : 0 }}
      transition={{ duration: reduced ? 0 : drawer ? 0.3 : 0.16, ease: [0.2, 0.8, 0.2, 1] }}
    />
  );
}
