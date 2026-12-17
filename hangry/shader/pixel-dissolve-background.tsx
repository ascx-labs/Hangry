import { memo } from "react";
import { InteractiveField, type ImageFieldProps } from "./interactive-field.shared";
import shader from "./pixel-dissolve-background.wgsl";

export type PixelDissolveBackgroundProps = ImageFieldProps;
export const PixelDissolveBackground = memo(function PixelDissolveBackground({
  src = "/2.webp",
  ...props
}: PixelDissolveBackgroundProps = {}) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="pixel-dissolve-background"
      imageSrc={src}
      fallback="linear-gradient(135deg,#08091c,#7257e8 65%,#69e4ff)"
      lightFallback="linear-gradient(135deg,#f3fdff,#446ccb 65%,#e29e30)"
    />
  );
});
