import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./wireframe-terrain-background.wgsl";

export type WireframeTerrainBackgroundProps = FieldProps;
export const WireframeTerrainBackground = memo(function WireframeTerrainBackground(
  props: WireframeTerrainBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="wireframe-terrain-background"
      fallback="linear-gradient(135deg,#0b0925,#8432b8 65%,#ff8a88)"
      lightFallback="linear-gradient(135deg,#f5f5ff,#6461bb 65%,#f77b52)"
    />
  );
});
