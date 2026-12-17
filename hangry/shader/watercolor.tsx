"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./watercolor.wgsl";
export const Watercolor = memo(function Watercolor({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      simulation
      className={["touch-none", props.className].filter(Boolean).join(" ")}
      shader={shader}
      label="watercolor"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
