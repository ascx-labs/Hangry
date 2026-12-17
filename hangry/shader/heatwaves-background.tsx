"use client";

import { memo, useRef, type ComponentProps, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { Canvas } from "@/hangry/shader/canvas";
import shader from "@/hangry/shader/heatwaves-background.wgsl";

export interface HeatwavesBackgroundProps extends ComponentProps<"div"> {
  /** Motion speed. 1 is the designed pace. Set 0 to freeze the haze. */
  speed?: number;
}

/** Rising heat haze with a warm palette in both themes. */
export const HeatwavesBackground = memo(function HeatwavesBackground({
  speed = 1,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  ...props
}: HeatwavesBackgroundProps = {}) {
  const reducedMotion = useReducedMotion();
  const pointer = useRef([0.5, 0.5]);
  const hover = useRef(0);
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 1;
  const track = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (event.defaultPrevented || reducedMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointer.current = [
      Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)),
      Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)),
    ];
    hover.current = 1;
  };
  const leave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    hover.current = 0;
  };
  return (
    <Canvas
      {...props}
      shader={shader}
      label="heatwaves-background"
      lightFallback="linear-gradient(160deg, #e06a2c, #ffb067 38%, #fff4e8 90%)"
      fallback="linear-gradient(160deg, #e8893a, #7a2e12 42%, #140c09 90%)"
      animated={rate > 0}
      interactionMs={1}
      uniforms={(time, size) => ({
        cfg: {
          metrics: [size[0], size[1], time * rate, 0],
          pointer: [pointer.current[0], pointer.current[1], reducedMotion ? 0 : hover.current, 0],
        },
      })}
      onPointerMove={track}
      onPointerLeave={leave}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        hover.current = 0;
      }}
    />
  );
});
