"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./fluid-cursor-background.wgsl";
export const FluidCursorBackground = memo(function FluidCursorBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="fluid-cursor-background"
      fallback="linear-gradient(140deg,#070918,#63e7ff)"
      lightFallback="linear-gradient(140deg,#fafafa,#63e7ff)"
    />
  );
});
