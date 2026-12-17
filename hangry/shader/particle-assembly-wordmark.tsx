"use client";
import { memo } from "react";
import { StudioWordmark } from "./wordmark-shader.shared";
import { type WordmarkStudioProps } from "./interactive-field.shared";
import shader from "./particle-assembly-wordmark.wgsl";
export const ParticleAssemblyWordmark = memo(function ParticleAssemblyWordmark({
  src = "/shader-art/particle-assembly.svg",
  alt = "Orbit",
  ...props
}: WordmarkStudioProps = {}) {
  return (
    <StudioWordmark
      {...props}
      src={src}
      alt={alt}
      shader={shader}
      label="particle-assembly-wordmark"
      fallback="linear-gradient(140deg,#070918,#f3bc5c)"
      lightFallback="linear-gradient(140deg,#fafafa,#f3bc5c)"
    />
  );
});
