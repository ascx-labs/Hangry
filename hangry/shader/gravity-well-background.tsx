"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./gravity-well-background.wgsl";
export const GravityWellBackground = memo(function GravityWellBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="gravity-well-background"
      fallback="linear-gradient(140deg,#070918,#ffd387)"
      lightFallback="linear-gradient(140deg,#fafafa,#ffd387)"
    />
  );
});
