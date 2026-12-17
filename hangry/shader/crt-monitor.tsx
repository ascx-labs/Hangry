"use client";
import { memo } from "react";
import { InteractiveField, type StudioImageProps } from "./interactive-field.shared";
import shader from "./crt-monitor.wgsl";
export const CrtMonitor = memo(function CrtMonitor({
  src = "/shader-art/broadcast.svg",
  ...props
}: StudioImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      shader={shader}
      label="crt-monitor"
      fallback="linear-gradient(140deg,#070918,#77facc)"
      lightFallback="linear-gradient(140deg,#fafafa,#77facc)"
    />
  );
});
