import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./digital-rain-background.wgsl";

export type DigitalRainBackgroundProps = FieldProps;
export const DigitalRainBackground = memo(function DigitalRainBackground(
  props: DigitalRainBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="digital-rain-background"
      fallback="linear-gradient(135deg,#020d11,#09b975 65%,#c8ffbd)"
      lightFallback="linear-gradient(135deg,#effbf3,#0f8169 65%,#123f39)"
    />
  );
});
