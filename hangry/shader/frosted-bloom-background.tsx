import { memo } from "react";
import { InteractiveField, type FieldProps } from "./interactive-field.shared";
import shader from "./frosted-bloom-background.wgsl";

export type FrostedBloomBackgroundProps = FieldProps;
export const FrostedBloomBackground = memo(function FrostedBloomBackground(
  props: FrostedBloomBackgroundProps = {},
) {
  return (
    <InteractiveField
      {...props}
      shader={shader}
      label="frosted-bloom-background"
      fallback="linear-gradient(135deg,#19162e,#ff6679 65%,#68c3ff)"
      lightFallback="linear-gradient(135deg,#fcf4fc,#ed6c54 65%,#7761e5)"
    />
  );
});
