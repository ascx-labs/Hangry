"use client";

import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export function usePanelMotion(kind: "popup" | "drawer" | "backdrop" = "popup") {
  const reduced = useReducedMotion();
  const drawer = kind === "drawer";
  const offset = { drawer: "100%", popup: 5, backdrop: 0 }[kind];
  const duration = drawer ? 0.3 : 0.16;
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: offset }}
      animate={{ opacity: 1, y: drawer ? "0%" : 0 }}
      transition={{ duration: reduced ? 0 : duration, ease: [0.2, 0.8, 0.2, 1] }}
    />
  );
}
