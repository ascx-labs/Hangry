import { memo } from "react";
import { InteractiveField, type ImageFieldProps } from "./interactive-field.shared";
import shader from "./halftone-portrait-background.wgsl";

export type HalftonePortraitBackgroundProps = ImageFieldProps;
export const HalftonePortraitBackground = memo(function HalftonePortraitBackground({
  src = "/print-study.svg",
  ...props
}: HalftonePortraitBackgroundProps = {}) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="halftone-portrait-background"
      imageSrc={src}
      fallback="linear-gradient(135deg,#090b18,#f68b57 65%,#84eeea)"
      lightFallback="linear-gradient(135deg,#f9ebcb,#242336 65%,#a32747)"
    />
  );
});
