"use client";
import { memo } from "react";
import { InteractiveField, type StudioImageProps } from "./interactive-field.shared";
import shader from "./magnifying-lens.wgsl";
export const MagnifyingLens = memo(function MagnifyingLens({
  src = "/shader-art/radial-proof.svg",
  ...props
}: StudioImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      shader={shader}
      label="magnifying-lens"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
