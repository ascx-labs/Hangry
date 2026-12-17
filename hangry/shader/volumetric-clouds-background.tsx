"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./volumetric-clouds-background.wgsl";
export const VolumetricCloudsBackground = memo(function VolumetricCloudsBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="volumetric-clouds-background"
      fallback="linear-gradient(140deg,#070918,#ffdeae)"
      lightFallback="linear-gradient(140deg,#fafafa,#ffdeae)"
    />
  );
});
