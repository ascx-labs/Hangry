"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./black-hole-background.wgsl";
export const BlackHoleBackground = memo(function BlackHoleBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="black-hole-background"
      fallback="linear-gradient(140deg,#070918,#ff9d54)"
      lightFallback="linear-gradient(140deg,#fafafa,#ff9d54)"
    />
  );
});
