"use client";

import { memo, useRef, type ComponentProps, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { Canvas } from "@/hangry/shader/canvas";
import shader from "@/hangry/shader/ascii-stream-background.wgsl";

export interface AsciiStreamBackgroundProps extends ComponentProps<"div"> {
  /** Motion speed. 1 is the designed pace. Set 0 to freeze the streams. */
  speed?: number;
}

/** Characters flowing along ribbons of light that pinch through the center. */
export const AsciiStreamBackground = memo(function AsciiStreamBackground({
  speed = 1,
  onPointerMove,
  onPointerDown,
  onPointerLeave,
  onPointerCancel,
  ...props
}: AsciiStreamBackgroundProps = {}) {
  const reducedMotion = useReducedMotion();
  const elapsed = useRef(0);
  const pointer = useRef([0.5, 0.5]);
  const hover = useRef(0);
  const burst = useRef(-100);
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 1;
  const point = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointer.current = [
      Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)),
      Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)),
    ];
    hover.current = 1;
  };
  return (
    <Canvas
      {...props}
      shader={shader}
      label="ascii-stream-background"
      lightFallback="linear-gradient(90deg, #ddd4ff, #f6f3ff 46%, #ffd8fb)"
      fallback="linear-gradient(90deg, #5227ff, #120c28 42%, #ff9ffc)"
      animated={rate > 0}
      uniforms={(time, size) => {
        elapsed.current = time;
        const moving = !reducedMotion && rate > 0;
        return {
          cfg: {
            metrics: [size[0], size[1], moving ? time * rate : 0, moving ? time : 0],
            pointer: [
              pointer.current[0],
              pointer.current[1],
              moving ? hover.current : 0,
              moving ? Math.max(0, time - burst.current) : 10,
            ],
          },
        };
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (event.defaultPrevented || reducedMotion) return;
        point(event);
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (event.defaultPrevented || reducedMotion) return;
        point(event);
        burst.current = elapsed.current;
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        hover.current = 0;
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        hover.current = 0;
      }}
    />
  );
});
