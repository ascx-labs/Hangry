import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./silk-flow-background.wgsl";

export type SilkFlowBackgroundProps = FieldProps;
export const SilkFlowBackground = memo(function SilkFlowBackground(
  props: SilkFlowBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="silk-flow-background"
      fallback="linear-gradient(135deg,#100d24,#6952c7 65%,#ffe0fd)"
      lightFallback="linear-gradient(135deg,#fef4ea,#c2859e 65%,#70458a)"
    />
  );
});
