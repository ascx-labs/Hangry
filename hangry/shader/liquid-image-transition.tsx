"use client";
import { memo } from "react";
import { InteractiveField, type DoubleImageProps } from "./interactive-field.shared";
import shader from "./liquid-image-transition.wgsl";
export const LiquidImageTransition = memo(function LiquidImageTransition({
  src = "/shader-art/highlands.svg",
  secondSrc = "/shader-art/glacier.svg",
  ...props
}: DoubleImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      secondSrc={secondSrc}
      shader={shader}
      label="liquid-image-transition"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
