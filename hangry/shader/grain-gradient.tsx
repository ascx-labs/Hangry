"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./grain-gradient.wgsl";
export const GrainGradient = memo(function GrainGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="grain-gradient"
      fallback="linear-gradient(140deg,#070918,#dcfb74)"
      lightFallback="linear-gradient(140deg,#fafafa,#dcfb74)"
    />
  );
});
