"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./voronoi-glass-background.wgsl";
export const VoronoiGlassBackground = memo(function VoronoiGlassBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="voronoi-glass-background"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
