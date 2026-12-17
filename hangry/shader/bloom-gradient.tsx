"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./bloom-gradient.wgsl";
export const BloomGradient = memo(function BloomGradient({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="bloom-gradient"
      fallback="linear-gradient(140deg,#070918,#ffd597)"
      lightFallback="linear-gradient(140deg,#fafafa,#ffd597)"
    />
  );
});
