"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./gravity-sandbox.wgsl";
export const GravitySandbox = memo(function GravitySandbox({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      simulation
      className={["touch-none", props.className].filter(Boolean).join(" ")}
      shader={shader}
      label="gravity-sandbox"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
