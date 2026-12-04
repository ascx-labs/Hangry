"use client";

import { memo, type ComponentProps } from "react";
import { Canvas } from "@/hangry/shader/canvas";
import shader from "@/hangry/shader/terraces-background.wgsl";

export interface TerracesBackgroundProps extends ComponentProps<"div"> {
  /** Motion speed. 1 is the designed pace. Set 0 to freeze the rows. */
  speed?: number;
}

/** Stepped gradient rows. Light mode keeps the original white field; dark mode uses a navy field. */
export const TerracesBackground = memo(function TerracesBackground({
  speed = 1,
  ...props
}: TerracesBackgroundProps = {}) {
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 1;
  return (
    <Canvas
      {...props}
      shader={shader}
      label="terraces-background"
      lightFallback="linear-gradient(#ffffff 0 112px, #e8eeff 112px, #8eabff 42%, #4169e1 68%, #1a2f8f)"
      fallback="linear-gradient(#070b18 0 112px, #1a2f8f 40%, #4169e1 66%, #c5d4ff)"
      animated={rate > 0}
      uniforms={(time, size) => ({
        cfg: { metrics: [size[0], size[1], time * rate, 0] },
      })}
    />
  );
});
