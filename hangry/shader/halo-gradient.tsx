"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./halo-gradient.wgsl";
export const HaloGradient = memo(function HaloGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="halo-gradient"
      fallback="linear-gradient(140deg,#070918,#ff8552)"
      lightFallback="linear-gradient(140deg,#fafafa,#ff8552)"
    />
  );
});
