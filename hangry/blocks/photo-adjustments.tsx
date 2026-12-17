"use client";
import { memo, useState } from "react";
import Image from "next/image";
import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { CopyButton } from "@/hangry/components/copy-button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const PhotoAdjustments = memo(function PhotoAdjustments({
  src = "/4.webp",
  alt = "Abstract study",
}: Readonly<{ src?: string; alt?: string }>) {
  const [values, setValues] = useState([110, 125, 70]);
  const [original, setOriginal] = useState(false);
  const reduced = useReducedMotion();
  const filter =
    "brightness(" + values[0] + "%) contrast(" + values[1] + "%) saturate(" + values[2] + "%)";
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Photo Adjustments</h2>
        <motion.div
          className="relative aspect-[2.5] overflow-hidden rounded-xl"
          animate={{ filter: original ? "brightness(100%) contrast(100%) saturate(100%)" : filter }}
          transition={{ duration: reduced ? 0 : 0.16 }}
        >
          <Image
            alt={alt}
            fill
            sizes="(max-width:640px) 100vw, 520px"
            src={src}
            className="object-cover"
          />
        </motion.div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="outline" aria-pressed={original} onClick={() => setOriginal(!original)}>
            {original ? "Show edits" : "Show original"}
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setValues([100, 100, 100]);
              setOriginal(false);
            }}
          >
            Reset
          </Button>
        </div>
        {["Brightness", "Contrast", "Saturation"].map((label, i) => (
          <Slider
            key={label}
            label={label}
            min={0}
            max={200}
            value={values[i]}
            onValueChange={(v) => {
              setOriginal(false);
              setValues(values.map((x, j) => (i === j ? v : x)));
            }}
          />
        ))}
        <CopyButton label="Copy CSS" text={"filter: " + filter + ";"} />
      </div>
    </Card>
  );
});
