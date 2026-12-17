"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./northern-lights-background.wgsl";
export const NorthernLightsBackground = memo(function NorthernLightsBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="northern-lights-background"
      fallback="linear-gradient(140deg,#070918,#42ffbc)"
      lightFallback="linear-gradient(140deg,#fafafa,#42ffbc)"
    />
  );
});
