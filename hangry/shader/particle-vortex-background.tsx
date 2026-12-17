import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./particle-vortex-background.wgsl";

export type ParticleVortexBackgroundProps = FieldProps;
export const ParticleVortexBackground = memo(function ParticleVortexBackground(
  props: ParticleVortexBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="particle-vortex-background"
      fallback="linear-gradient(135deg,#05081d,#3f5cf0 65%,#fff6d1)"
      lightFallback="linear-gradient(135deg,#191739,#977ade 65%,#ffa34a)"
    />
  );
});
