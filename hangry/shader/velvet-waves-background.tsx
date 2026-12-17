import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./velvet-waves-background.wgsl";

export type VelvetWavesBackgroundProps = FieldProps;
export const VelvetWavesBackground = memo(function VelvetWavesBackground(
  props: VelvetWavesBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="velvet-waves-background"
      fallback="linear-gradient(135deg,#040509,#373744 65%,#cdcddc)"
      lightFallback="linear-gradient(135deg,#504b49,#b4ada8 65%,#eae5db)"
    />
  );
});
