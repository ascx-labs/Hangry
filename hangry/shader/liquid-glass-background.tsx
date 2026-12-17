import { memo } from "react";
import { InteractiveField, type ImageFieldProps } from "./interactive-field.shared";
import shader from "./liquid-glass-background.wgsl";

export type LiquidGlassBackgroundProps = ImageFieldProps;
export const LiquidGlassBackground = memo(function LiquidGlassBackground({
  src = "/1.webp",
  ...props
}: LiquidGlassBackgroundProps = {}) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="liquid-glass-background"
      imageSrc={src}
      fallback="linear-gradient(135deg,#080d22,#7cc1ff 65%,#ffffff)"
      lightFallback="linear-gradient(135deg,#e6f5ff,#1f5c87 65%,#bdddee)"
    />
  );
});
