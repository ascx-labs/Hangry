"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./brushed-aluminium-background.wgsl";
export const BrushedAluminiumBackground = memo(function BrushedAluminiumBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="brushed-aluminium-background"
      fallback="linear-gradient(140deg,#070918,#e4ecf8)"
      lightFallback="linear-gradient(140deg,#fafafa,#e4ecf8)"
    />
  );
});
