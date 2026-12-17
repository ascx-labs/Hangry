"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./light-cathedral-background.wgsl";
export const LightCathedralBackground = memo(function LightCathedralBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="light-cathedral-background"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
