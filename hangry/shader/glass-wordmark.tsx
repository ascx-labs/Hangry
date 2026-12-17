"use client";
import { memo } from "react";
import { StudioWordmark } from "./wordmark-shader.shared";
import { type WordmarkStudioProps } from "./interactive-field.shared";
import shader from "./glass-wordmark.wgsl";
export const GlassWordmark = memo(function GlassWordmark({
  src = "/shader-art/glass.svg",
  alt = "Glass",
  ...props
}: WordmarkStudioProps = {}) {
  return (
    <StudioWordmark
      {...props}
      src={src}
      alt={alt}
      shader={shader}
      label="glass-wordmark"
      fallback="linear-gradient(140deg,#070918,#80e0ff)"
      lightFallback="linear-gradient(140deg,#fafafa,#80e0ff)"
    />
  );
});
