"use client";
import { memo } from "react";
import { InteractiveField, type StudioImageProps } from "./interactive-field.shared";
import shader from "./glitch-transmission.wgsl";
export const GlitchTransmission = memo(function GlitchTransmission({
  src = "/5.webp",
  ...props
}: StudioImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      shader={shader}
      label="glitch-transmission"
      fallback="linear-gradient(140deg,#070918,#ff478b)"
      lightFallback="linear-gradient(140deg,#fafafa,#ff478b)"
    />
  );
});
