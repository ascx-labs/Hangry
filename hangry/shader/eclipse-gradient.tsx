"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./eclipse-gradient.wgsl";
export const EclipseGradient = memo(function EclipseGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="eclipse-gradient"
      fallback="linear-gradient(140deg,#070918,#feb88e)"
      lightFallback="linear-gradient(140deg,#fafafa,#feb88e)"
    />
  );
});
