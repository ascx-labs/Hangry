"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./mesh-gradient-background.wgsl";
export type MeshGradientBackgroundProps = StudioProps;
export const MeshGradientBackground = memo(function MeshGradientBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="mesh-gradient-background"
      fallback="linear-gradient(140deg,#070918,#ffb4db)"
      lightFallback="linear-gradient(140deg,#fafafa,#ffb4db)"
    />
  );
});
