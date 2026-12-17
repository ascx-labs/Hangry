"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./orbital-gradient.wgsl";
export const OrbitalGradient = memo(function OrbitalGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="orbital-gradient"
      fallback="linear-gradient(140deg,#070918,#6ee6ed)"
      lightFallback="linear-gradient(140deg,#fafafa,#6ee6ed)"
    />
  );
});
