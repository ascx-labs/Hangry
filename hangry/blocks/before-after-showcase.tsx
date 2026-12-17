"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { ImageComparisonSlider } from "@/hangry/components/image-comparison-slider";
const seed = [
  { title: "Bloom", a: "/1.webp", b: "/2.webp" },
  { title: "Grain", a: "/3.webp", b: "/4.webp" },
  { title: "Light", a: "/5.webp", b: "/6.webp" },
];
export const BeforeAfterShowcase = memo(function BeforeAfterShowcase({
  studies = seed,
}: Readonly<{ studies?: typeof seed }>) {
  const [index, setIndex] = useState(0);
  const study = studies[index] ?? studies[0];
  if (!study) return null;
  return (
    <section className="@container w-full">
      <div className="grid items-center gap-6 @2xl:grid-cols-[2fr_3fr]">
        <div className="grid min-w-0 gap-3">
          <h2 className="typography-section-title">From source to print</h2>
          <p className="typography-body">
            Drag the handle to compare the original on the left with the final treatment.
          </p>
          <div className="flex flex-wrap gap-2">
            {studies.map((s, i) => (
              <Button
                key={s.title}
                aria-pressed={study === s}
                size="compact"
                variant={study === s ? "primary" : "outline"}
                onClick={() => setIndex(i)}
              >
                {s.title}
              </Button>
            ))}
          </div>
        </div>
        <ImageComparisonSlider key={study.title} before={study.a} after={study.b} />
      </div>
    </section>
  );
});
