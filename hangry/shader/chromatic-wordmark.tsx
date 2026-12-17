"use client";
import { memo } from "react";
import { StudioWordmark } from "./wordmark-shader.shared";
import { type WordmarkStudioProps } from "./interactive-field.shared";
import shader from "./chromatic-wordmark.wgsl";
export const ChromaticWordmark = memo(function ChromaticWordmark({
  src = "/shader-art/chromatic.svg",
  alt = "Prism",
  ...props
}: WordmarkStudioProps = {}) {
  return (
    <StudioWordmark
      {...props}
      src={src}
      alt={alt}
      shader={shader}
      label="chromatic-wordmark"
      fallback="linear-gradient(140deg,#070918,#ff548c)"
      lightFallback="linear-gradient(140deg,#fafafa,#ff548c)"
    />
  );
});
