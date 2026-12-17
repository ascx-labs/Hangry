"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./folded-gradient.wgsl";
export const FoldedGradient = memo(function FoldedGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="folded-gradient"
      fallback="linear-gradient(140deg,#070918,#c2baff)"
      lightFallback="linear-gradient(140deg,#fafafa,#c2baff)"
    />
  );
});
