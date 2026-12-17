"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { CopyButton } from "@/hangry/components/copy-button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const seed = [
  { src: "/1.webp", prompt: "A monochrome flower in a dark studio" },
  { src: "/2.webp", prompt: "Soft forms against a midnight sky" },
  { src: "/3.webp", prompt: "A study in light and texture" },
  { src: "/4.webp", prompt: "Abstract forms on film" },
  { src: "/5.webp", prompt: "Sculptural shapes in low light" },
  { src: "/6.webp", prompt: "A soft gradient with a grainy finish" },
];
export const AIGenerationGallery = memo(function AIGenerationGallery({
  images = seed,
}: Readonly<{ images?: typeof seed }>) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];
  const reduced = useReducedMotion();
  if (!current) return <output>No images yet</output>;
  return (
    <Card className="@container max-w-4xl">
      <h2 className="typography-section-title">Generations</h2>
      <div className="grid items-center gap-6 @xl:grid-cols-[3fr_2fr]">
        <motion.img
          src={current.src}
          alt={current.prompt}
          key={current.src}
          initial={reduced ? false : { opacity: 0.3 }}
          animate={{ opacity: 1 }}
          className="aspect-square w-full rounded-xl object-cover"
        />
        <div className="grid min-w-0 gap-4">
          <div className="grid grid-cols-3 gap-2">
            {images.map((img, i) => (
              <button
                type="button"
                key={img.src}
                aria-label={img.prompt}
                aria-pressed={current === img}
                onClick={() => setIndex(i)}
                className="aspect-square rounded-lg bg-cover bg-center aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2 aria-pressed:ring-offset-card"
                style={{ backgroundImage: 'url("' + img.src + '")' }}
              />
            ))}
          </div>
          <p className="typography-body">{current.prompt}</p>
          <CopyButton text={current.prompt} label="Copy prompt" />
          <Button href={current.src} download>
            Download image
          </Button>
        </div>
      </div>
    </Card>
  );
});
