import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./ink-diffusion-background.wgsl";

export type InkDiffusionBackgroundProps = FieldProps;
export const InkDiffusionBackground = memo(function InkDiffusionBackground(
  props: InkDiffusionBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="ink-diffusion-background"
      fallback="linear-gradient(135deg,#070a12,#2569ac 65%,#c6f6ec)"
      lightFallback="linear-gradient(135deg,#fbf2da,#8fa492 65%,#183e4c)"
    />
  );
});
