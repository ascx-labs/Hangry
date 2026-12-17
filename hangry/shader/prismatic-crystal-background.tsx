import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./prismatic-crystal-background.wgsl";

export type PrismaticCrystalBackgroundProps = FieldProps;
export const PrismaticCrystalBackground = memo(function PrismaticCrystalBackground(
  props: PrismaticCrystalBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="prismatic-crystal-background"
      fallback="linear-gradient(135deg,#100e29,#a781ff 65%,#a0e9ff)"
      lightFallback="linear-gradient(135deg,#f1edff,#6358b4 65%,#b8c5fc)"
    />
  );
});
