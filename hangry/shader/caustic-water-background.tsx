import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./caustic-water-background.wgsl";

export type CausticWaterBackgroundProps = FieldProps;
export const CausticWaterBackground = memo(function CausticWaterBackground(
  props: CausticWaterBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="caustic-water-background"
      fallback="linear-gradient(135deg,#02172e,#037e99 65%,#adffeb)"
      lightFallback="linear-gradient(135deg,#109da7,#82eadc 65%,#ffffff)"
    />
  );
});
