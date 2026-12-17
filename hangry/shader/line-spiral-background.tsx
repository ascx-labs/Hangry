import shader from "@/hangry/shader/light-ray-background.wgsl";
import { memo } from "react";
import {
  LightBackground,
  type LightBackgroundProps,
} from "@/hangry/shader/light-background.shared";

export type LineSpiralBackgroundProps = LightBackgroundProps;

/** Light-ray strands wound into a spiral. Pulses, pointer steering, and the click surge stay. */
export const LineSpiralBackground = memo(function LineSpiralBackground({
  intensity = 1,
  speed = 0.1,
  ...props
}: LineSpiralBackgroundProps = {}) {
  return (
    <LightBackground
      {...props}
      intensity={intensity}
      speed={speed}
      shader={shader}
      variant="line-spiral"
    />
  );
});
