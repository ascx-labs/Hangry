"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./dithered-gradient.wgsl";
export const DitheredGradient = memo(function DitheredGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="dithered-gradient"
      fallback="linear-gradient(140deg,#070918,#c2ff5b)"
      lightFallback="linear-gradient(140deg,#fafafa,#c2ff5b)"
    />
  );
});
