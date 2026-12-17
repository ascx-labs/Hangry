"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const ProductShowcase3D = memo(function ProductShowcase3D() {
  const [angle, setAngle] = useState(32);
  const [finish, setFinish] = useState(0);
  const reduced = useReducedMotion();
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">3D Product Showcase</h2>
        <div className="grid h-64 place-items-center overflow-hidden rounded-xl bg-muted perspective-[700px]">
          <motion.div
            className="relative size-36 transform-3d"
            animate={{ rotateY: angle, rotateX: -16 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
          >
            {[
              "rotateY(0deg)",
              "rotateY(90deg)",
              "rotateY(180deg)",
              "rotateY(270deg)",
              "rotateX(90deg)",
              "rotateX(-90deg)",
            ].map((rotation, i) => (
              <div
                key={rotation}
                style={{
                  transform: rotation + " translateZ(72px)",
                  backgroundColor: ["#303646", "#853d23", "#285549"][finish],
                  filter: "brightness(" + [1, 0.68, 0.86, 0.76, 1.32, 0.5][i] + ")",
                }}
                className="absolute inset-0 grid place-items-center border border-white/15 text-xl font-semibold tracking-widest text-white"
              >
                {["FORM", "01", "STUDIO", "01", "+", ""][i]}
              </div>
            ))}
          </motion.div>
        </div>
        <Slider
          label="Rotation"
          min={-180}
          max={180}
          value={angle}
          onValueChange={(v) => setAngle(v)}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          {["Slate", "Copper", "Pine"].map((f, i) => (
            <Button
              key={f}
              aria-pressed={finish === i}
              variant={finish === i ? "secondary" : "ghost"}
              onClick={() => setFinish(i)}
            >
              {f}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
});
