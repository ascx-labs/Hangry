"use client";
import { memo } from "react";
import { InteractiveField, type StudioImageProps } from "./interactive-field.shared";
import shader from "./cyanotype.wgsl";
export const Cyanotype = memo(function Cyanotype({
  src = "/6.webp",
  ...props
}: StudioImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      shader={shader}
      label="cyanotype"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
