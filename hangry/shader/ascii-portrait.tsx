"use client";
import { memo } from "react";
import { InteractiveField, type StudioImageProps } from "./interactive-field.shared";
import shader from "./ascii-portrait.wgsl";
export const AsciiPortrait = memo(function AsciiPortrait({
  src = "/print-study.svg",
  ...props
}: StudioImageProps = {}) {
  return (
    <InteractiveField
      {...props}
      studio
      imageSrc={src}
      shader={shader}
      label="ascii-portrait"
      fallback="linear-gradient(140deg,#070918,#c6ff8e)"
      lightFallback="linear-gradient(140deg,#fafafa,#c6ff8e)"
    />
  );
});
