"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./contour-gradient.wgsl";
export const ContourGradient = memo(function ContourGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="contour-gradient"
      fallback="linear-gradient(140deg,#070918,#82efb9)"
      lightFallback="linear-gradient(140deg,#fafafa,#82efb9)"
    />
  );
});
