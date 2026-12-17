"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./pearl-gradient.wgsl";
export const PearlGradient = memo(function PearlGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="pearl-gradient"
      fallback="linear-gradient(140deg,#070918,#ffe7ca)"
      lightFallback="linear-gradient(140deg,#fafafa,#ffe7ca)"
    />
  );
});
