import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./neon-filaments-background.wgsl";

export type NeonFilamentsBackgroundProps = FieldProps;
export const NeonFilamentsBackground = memo(function NeonFilamentsBackground(
  props: NeonFilamentsBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="neon-filaments-background"
      fallback="linear-gradient(135deg,#060617,#2edfff 65%,#ff308b)"
      lightFallback="linear-gradient(135deg,#160f32,#76a1ff 65%,#ff9f35)"
    />
  );
});
