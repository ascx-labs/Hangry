"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./elastic-mesh-background.wgsl";
export const ElasticMeshBackground = memo(function ElasticMeshBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="elastic-mesh-background"
      fallback="linear-gradient(140deg,#070918,#ba93ff)"
      lightFallback="linear-gradient(140deg,#fafafa,#ba93ff)"
    />
  );
});
