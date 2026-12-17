"use client";
import { memo, useState, useId } from "react";

import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const LightSwitch404 = memo(function LightSwitch404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const [lit, setLit] = useState(true);
  const id = useId();
  const reduced = useReducedMotion();
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-5 py-6 text-center">
      <div
        className="relative grid h-60 w-full max-w-xl place-items-center overflow-hidden rounded-xl bg-zinc-950 text-white"
        onPointerMove={(e) => {
          if (reduced || !lit) return;
          const r = e.currentTarget.children[0].getBoundingClientRect();
          setSpot({ x: e.clientX - r.left, y: e.clientY - r.top });
        }}
        onPointerLeave={() => setSpot(null)}
      >
        <motion.strong
          className="text-9xl tracking-tight"
          animate={{ opacity: lit ? 1 : 0.08 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          style={{
            maskImage:
              spot && lit
                ? "radial-gradient(circle at " +
                  spot.x +
                  "px " +
                  spot.y +
                  "px,black 65px,transparent 150px)"
                : undefined,
          }}
        >
          404
        </motion.strong>
      </div>
      <label htmlFor={id} className="flex flex-wrap items-center justify-between gap-3">
        Lights
        <Switch
          id={id}
          checked={lit}
          onChange={() => {
            setLit(!lit);
            setSpot(null);
          }}
        />
      </label>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">The lights work. This link doesn’t.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
