"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./prism-gradient.wgsl";
export const PrismGradient = memo(function PrismGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="prism-gradient"
      fallback="linear-gradient(140deg,#070918,#6eeaf9)"
      lightFallback="linear-gradient(140deg,#fafafa,#6eeaf9)"
    />
  );
});
