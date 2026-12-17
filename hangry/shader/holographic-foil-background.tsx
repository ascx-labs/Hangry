"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./holographic-foil-background.wgsl";
export const HolographicFoilBackground = memo(function HolographicFoilBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="holographic-foil-background"
      fallback="linear-gradient(140deg,#070918,#ebafff)"
      lightFallback="linear-gradient(140deg,#fafafa,#ebafff)"
    />
  );
});
