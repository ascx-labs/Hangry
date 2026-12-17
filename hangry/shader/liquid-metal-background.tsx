"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./liquid-metal-background.wgsl";
export const LiquidMetalBackground = memo(function LiquidMetalBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="liquid-metal-background"
      fallback="linear-gradient(140deg,#070918,#abc7ec)"
      lightFallback="linear-gradient(140deg,#fafafa,#abc7ec)"
    />
  );
});
