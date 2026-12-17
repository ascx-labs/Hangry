import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./solar-eclipse-background.wgsl";

export type SolarEclipseBackgroundProps = FieldProps;
export const SolarEclipseBackground = memo(function SolarEclipseBackground(
  props: SolarEclipseBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="solar-eclipse-background"
      fallback="linear-gradient(135deg,#0b0616,#c93818 65%,#ffce82)"
      lightFallback="linear-gradient(135deg,#ffe8bf,#e36734 65%,#fff1ae)"
    />
  );
});
