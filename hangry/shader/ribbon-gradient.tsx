"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./ribbon-gradient.wgsl";
export const RibbonGradient = memo(function RibbonGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="ribbon-gradient"
      fallback="linear-gradient(140deg,#070918,#4d9aff)"
      lightFallback="linear-gradient(140deg,#fafafa,#4d9aff)"
    />
  );
});
