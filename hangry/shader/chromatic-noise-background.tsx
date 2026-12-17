import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./chromatic-noise-background.wgsl";

export type ChromaticNoiseBackgroundProps = FieldProps;
export const ChromaticNoiseBackground = memo(function ChromaticNoiseBackground(
  props: ChromaticNoiseBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="chromatic-noise-background"
      fallback="linear-gradient(135deg,#0b0727,#251051 65%,#fff6e0)"
      lightFallback="linear-gradient(135deg,#f5fff6,#422b8f 65%,#ffdcaa)"
    />
  );
});
