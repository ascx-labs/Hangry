import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./magnetic-dust-background.wgsl";

export type MagneticDustBackgroundProps = FieldProps;
export const MagneticDustBackground = memo(function MagneticDustBackground(
  props: MagneticDustBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="magnetic-dust-background"
      fallback="linear-gradient(135deg,#100b09,#f69e42 65%,#fff8cc)"
      lightFallback="linear-gradient(135deg,#fff7e9,#af5018 65%,#46240a)"
    />
  );
});
