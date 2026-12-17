"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const MissingPuzzle404 = memo(function MissingPuzzle404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const [solved, setSolved] = useState(false);
  const reduced = useReducedMotion();
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-5 py-6 text-center">
      <div className="grid justify-items-center gap-5">
        <div className="flex items-center gap-2 text-7xl font-bold sm:text-9xl">
          4
          <button
            type="button"
            className="relative size-24 rounded-2xl border-2 border-dashed border-muted-foreground"
            aria-pressed={solved}
            aria-label="Fit missing piece"
            onClick={() => setSolved(!solved)}
          >
            <motion.svg
              viewBox="0 0 100 100"
              className="size-full fill-amber-400"
              animate={{ y: solved ? 0 : -23, rotate: solved ? 0 : 15 }}
              transition={{ duration: reduced ? 0 : 0.25 }}
            >
              <path d="M6 6H38C20 38 80 38 62 6H94V38C62 20 62 80 94 62V94H6V62C38 80 38 20 6 38Z" />
              <ellipse cx="50" cy="56" rx="12" ry="20" fill="none" stroke="black" strokeWidth="8" />
            </motion.svg>
          </button>
          4
        </div>
        <output>{solved ? "Perfect fit!" : "Tap the piece to fit it"}</output>
      </div>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">The page is still missing, but you can return home.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
