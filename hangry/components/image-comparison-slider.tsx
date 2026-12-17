"use client";
import { memo, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

export const ImageComparisonSlider = memo(function ImageComparisonSlider({
  before = "/1.webp",
  after = "/3.webp",
  initial = 50,
}: Readonly<{ before?: string; after?: string; initial?: number }>) {
  const [position, setPosition] = useState(initial);
  return (
    <div className="relative aspect-3/2 w-full max-w-xl overflow-hidden rounded-2xl bg-muted focus-within:ring-2 focus-within:ring-ring">
      <Image
        src={after}
        alt="After"
        fill
        sizes="(max-width:640px) 90vw, 576px"
        className="object-cover"
      />
      <Image
        src={before}
        alt="Before"
        fill
        sizes="(max-width:640px) 90vw, 576px"
        className="object-cover"
        style={{ clipPath: "inset(0 " + (100 - position) + "% 0 0)" }}
      />
      <div
        aria-hidden="true"
        style={{ left: position + "%" }}
        className="absolute inset-y-0 flex w-0.5 items-center justify-center bg-white"
      >
        <span className="shrink-0 rounded-full bg-white p-2 text-black shadow-sm">
          <MoveHorizontal size={18} />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        aria-label="Before image percentage"
        onChange={(e) => setPosition(e.target.valueAsNumber)}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
});
