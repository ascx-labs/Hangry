"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./strange-attractor.wgsl";
export const StrangeAttractor = memo(function StrangeAttractor({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      simulation
      className={["touch-none", props.className].filter(Boolean).join(" ")}
      shader={shader}
      label="strange-attractor"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
