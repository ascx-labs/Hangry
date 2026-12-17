"use client";
import { memo } from "react";
import { InteractiveField, type StudioImageProps } from "./interactive-field.shared";
import shader from "./lenticular-depth.wgsl";
export const LenticularDepth = memo(function LenticularDepth({
  src = "/shader-art/firs.svg",
  ...props
}: StudioImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      shader={shader}
      label="lenticular-depth"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
