"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./conic-gradient.wgsl";
export const ConicGradient = memo(function ConicGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="conic-gradient"
      fallback="linear-gradient(140deg,#070918,#fc8762)"
      lightFallback="linear-gradient(140deg,#fafafa,#fc8762)"
    />
  );
});
