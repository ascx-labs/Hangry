"use client";
import { memo } from "react";
import { InteractiveField, type DoubleImageProps } from "./interactive-field.shared";
import shader from "./lenticular-image.wgsl";
export const LenticularImage = memo(function LenticularImage({
  src = "/shader-art/arches.svg",
  secondSrc = "/shader-art/staircase.svg",
  ...props
}: DoubleImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      secondSrc={secondSrc}
      shader={shader}
      label="lenticular-image"
      fallback="linear-gradient(140deg,#070918,#72baff)"
      lightFallback="linear-gradient(140deg,#fafafa,#72baff)"
    />
  );
});
