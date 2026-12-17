import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./aurora-veil-background.wgsl";

export type AuroraVeilBackgroundProps = FieldProps;
export const AuroraVeilBackground = memo(function AuroraVeilBackground(
  props: AuroraVeilBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="aurora-veil-background"
      fallback="linear-gradient(135deg,#040b24,#37f8bc 65%,#a48cff)"
      lightFallback="linear-gradient(135deg,#eefbff,#008568 65%,#734dcc)"
    />
  );
});
