"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./magnetic-grid-background.wgsl";
export const MagneticGridBackground = memo(function MagneticGridBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="magnetic-grid-background"
      fallback="linear-gradient(140deg,#070918,#59e0fa)"
      lightFallback="linear-gradient(140deg,#fafafa,#59e0fa)"
    />
  );
});
