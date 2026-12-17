"use client";
import { memo } from "react";
import { StudioWordmark } from "./wordmark-shader.shared";
import { type WordmarkStudioProps } from "./interactive-field.shared";
import shader from "./laser-scan-wordmark.wgsl";
export const LaserScanWordmark = memo(function LaserScanWordmark({
  src = "/shader-art/laser-scan.svg",
  alt = "SCAN",
  ...props
}: WordmarkStudioProps = {}) {
  return (
    <StudioWordmark
      {...props}
      src={src}
      alt={alt}
      shader={shader}
      label="laser-scan-wordmark"
      fallback="linear-gradient(140deg,#070918,#78ffb0)"
      lightFallback="linear-gradient(140deg,#fafafa,#78ffb0)"
    />
  );
});
