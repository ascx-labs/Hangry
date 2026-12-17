"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./starfield-background.wgsl";
export const StarfieldBackground = memo(function StarfieldBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="starfield-background"
      fallback="linear-gradient(140deg,#070918,#bcaaff)"
      lightFallback="linear-gradient(140deg,#fafafa,#bcaaff)"
    />
  );
});
