"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./water-droplets-background.wgsl";
export const WaterDropletsBackground = memo(function WaterDropletsBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="water-droplets-background"
      fallback="linear-gradient(140deg,#070918,#4ed9ea)"
      lightFallback="linear-gradient(140deg,#fafafa,#4ed9ea)"
    />
  );
});
