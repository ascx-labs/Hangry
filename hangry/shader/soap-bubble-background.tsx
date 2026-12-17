"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./soap-bubble-background.wgsl";
export const SoapBubbleBackground = memo(function SoapBubbleBackground({
  ...props
}: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="soap-bubble-background"
      fallback="linear-gradient(140deg,#070918,#8feffa)"
      lightFallback="linear-gradient(140deg,#fafafa,#8feffa)"
    />
  );
});
