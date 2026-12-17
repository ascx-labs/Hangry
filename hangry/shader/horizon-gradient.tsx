"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./horizon-gradient.wgsl";
export const HorizonGradient = memo(function HorizonGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="horizon-gradient"
      fallback="linear-gradient(140deg,#070918,#ff903d)"
      lightFallback="linear-gradient(140deg,#fafafa,#ff903d)"
    />
  );
});
