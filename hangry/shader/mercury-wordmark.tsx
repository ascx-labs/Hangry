"use client";
import { memo } from "react";
import { StudioWordmark } from "./wordmark-shader.shared";
import { type WordmarkStudioProps } from "./interactive-field.shared";
import shader from "./mercury-wordmark.wgsl";
export const MercuryWordmark = memo(function MercuryWordmark({
  src = "/shader-art/mercury.svg",
  alt = "Flux",
  ...props
}: WordmarkStudioProps = {}) {
  return (
    <StudioWordmark
      {...props}
      src={src}
      alt={alt}
      shader={shader}
      label="mercury-wordmark"
      fallback="linear-gradient(135deg,#10172e,#514393)"
      lightFallback="linear-gradient(140deg,#f6f5ff,#adbef6)"
    />
  );
});
