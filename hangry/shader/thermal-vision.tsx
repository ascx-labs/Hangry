"use client";
import { memo } from "react";
import { InteractiveField, type StudioImageProps } from "./interactive-field.shared";
import shader from "./thermal-vision.wgsl";
export const ThermalVision = memo(function ThermalVision({
  src = "/Ditter.webp",
  ...props
}: StudioImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      shader={shader}
      label="thermal-vision"
      fallback="linear-gradient(140deg,#070918,#ffcb38)"
      lightFallback="linear-gradient(140deg,#fafafa,#ffcb38)"
    />
  );
});
