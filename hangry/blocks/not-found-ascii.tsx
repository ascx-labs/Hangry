"use client";
import { memo } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const rows = [
  "   ##    #####     ##  ",
  "  # #   #     #   # #  ",
  " #  #   #   / #  #  #  ",
  "#   #   #  /  # #   #  ",
  "######  # /   # ###### ",
  "    #   #     #     #  ",
  "    #    #####      #  ",
];
export const ASCII404 = memo(function ASCII404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const reduced = useReducedMotion();
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-5 py-6 text-center">
      <pre
        className="max-w-full font-mono text-xs/tight  font-bold text-emerald-600 sm:text-2xl dark:text-emerald-400"
        aria-label="404"
      >
        {rows.map((row, i) => (
          <motion.span
            key={row}
            className="block"
            initial={reduced ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduced ? 0 : i * 0.08 }}
          >
            {row}
          </motion.span>
        ))}
      </pre>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">No entry exists at this path.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
