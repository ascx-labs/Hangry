"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./dune-gradient.wgsl";
export const DuneGradient = memo(function DuneGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="dune-gradient"
      fallback="linear-gradient(140deg,#070918,#ffbc80)"
      lightFallback="linear-gradient(140deg,#fafafa,#ffbc80)"
    />
  );
});
