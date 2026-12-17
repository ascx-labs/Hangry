"use client";
import { memo } from "react";
import { StudioWordmark } from "./wordmark-shader.shared";
import { type WordmarkStudioProps } from "./interactive-field.shared";
import shader from "./melting-wordmark.wgsl";
export const MeltingWordmark = memo(function MeltingWordmark({
  src = "/wordmark.svg",
  alt = "Hangry UI",
  ...props
}: WordmarkStudioProps = {}) {
  return (
    <StudioWordmark
      {...props}
      src={src}
      alt={alt}
      shader={shader}
      label="melting-wordmark"
      fallback="linear-gradient(140deg,#070918,#a2ef40)"
      lightFallback="linear-gradient(140deg,#fafafa,#a2ef40)"
    />
  );
});
