"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./ocean-horizon-background.wgsl";
export const OceanHorizonBackground = memo(function OceanHorizonBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="ocean-horizon-background"
      fallback="linear-gradient(140deg,#070918,#ff9853)"
      lightFallback="linear-gradient(140deg,#fafafa,#ff9853)"
    />
  );
});
