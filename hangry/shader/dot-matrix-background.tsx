import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./dot-matrix-background.wgsl";

export type DotMatrixBackgroundProps = FieldProps;
export const DotMatrixBackground = memo(function DotMatrixBackground(
  props: DotMatrixBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="dot-matrix-background"
      fallback="linear-gradient(135deg,#060c09,#17251b 65%,#bfff50)"
      lightFallback="linear-gradient(135deg,#f6fbf1,#d3e6cf 65%,#135c25)"
    />
  );
});
