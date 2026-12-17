"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const LostCursor404 = memo(function LostCursor404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const reduced = useReducedMotion();
  const [look, setLook] = useState({ x: 0, y: 0 });
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-5 py-6 text-center">
      <div
        onPointerMove={(e) => {
          if (reduced) return;
          const r = e.currentTarget.getBoundingClientRect();
          setLook({
            x: ((e.clientX - r.left) / r.width - 0.5) * 22,
            y: ((e.clientY - r.top) / r.height - 0.5) * 20,
          });
        }}
        onPointerLeave={() => setLook({ x: 0, y: 0 })}
        className="flex w-full items-center justify-center gap-2 py-8 font-mono text-7xl font-bold sm:text-9xl"
        aria-label="404"
      >
        4
        <div className="flex gap-1 rounded-full bg-amber-400 p-3">
          {["left", "right"].map((eye) => (
            <span key={eye} className="grid h-16 w-11 place-items-center rounded-full bg-white">
              <motion.span
                className="size-5 rounded-full bg-black"
                animate={look}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
              />
            </span>
          ))}
        </div>
        4
      </div>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">We looked everywhere for this page.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
