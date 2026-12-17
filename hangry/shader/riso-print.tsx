"use client";
import { memo } from "react";
import { InteractiveField, type StudioImageProps } from "./interactive-field.shared";
import shader from "./riso-print.wgsl";
export const RisoPrint = memo(function RisoPrint({
  src = "/shader-art/stems.svg",
  ...props
}: StudioImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      shader={shader}
      label="riso-print"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
