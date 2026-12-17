"use client";
import { memo } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const Glitch404 = memo(function Glitch404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const reduced = useReducedMotion();
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-5 py-6 text-center">
      <div className="relative font-mono text-8xl font-black tracking-tighter sm:text-9xl">
        404
        {["text-cyan-400", "text-pink-500"].map((color, i) => (
          <motion.span
            aria-hidden
            key={color}
            className={["absolute inset-0", color].join(" ")}
            style={{ clipPath: i ? "inset(25% 0 55%)" : "inset(63% 0 22%)" }}
            animate={{ x: reduced ? 4 : [0, 0, 9, -6, 3, 0] }}
            transition={{
              duration: 1.8,
              delay: i * 0.12,
              repeat: reduced ? 0 : Infinity,
              repeatDelay: 1.2,
            }}
          >
            404
          </motion.span>
        ))}
      </div>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">This address has gone out of sync.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
