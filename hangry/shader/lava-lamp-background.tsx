"use client";
import { memo } from "react";
import { InteractiveField, type StudioProps } from "./interactive-field.shared";
import shader from "./lava-lamp-background.wgsl";
export const LavaLampBackground = memo(function LavaLampBackground({ ...props }: StudioProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      shader={shader}
      label="lava-lamp-background"
      fallback="linear-gradient(140deg,#070918,#ff662e)"
      lightFallback="linear-gradient(140deg,#fafafa,#ff662e)"
    />
  );
});
