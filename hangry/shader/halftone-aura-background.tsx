"use client";

import { memo, useRef, type ComponentProps, type PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { Canvas } from "@/hangry/shader/canvas";
import shader from "@/hangry/shader/halftone-aura-background.wgsl";

export interface HalftoneAuraBackgroundProps extends ComponentProps<"div"> {
  cellSize?: number;
  speed?: number;
  intensity?: number;
  interactive?: boolean;
}

function pointerPosition(event: PointerEvent<HTMLDivElement>): [number, number] {
  const bounds = event.currentTarget.getBoundingClientRect();
  return [
    (event.clientX - bounds.left) / Math.max(1, bounds.width) - 0.5,
    (event.clientY - bounds.top) / Math.max(1, bounds.height) - 0.5,
  ];
}

export const HalftoneAuraBackground = memo(function HalftoneAuraBackground({
  cellSize = 14,
  speed = 1,
  intensity = 1,
  interactive = true,
  onPointerMove,
  onPointerDown,
  onPointerLeave,
  onPointerCancel,
  ...props
}: HalftoneAuraBackgroundProps = {}) {
  const hover = useRef<[number, number, number]>([0, 0, 0]);
  const ripple = useRef({ origin: [0, 0] as [number, number], startedAt: -Infinity });
  const reducedMotion = useReducedMotion();
  const respond = interactive && !reducedMotion;
  const spacing = Number.isFinite(cellSize) ? Math.max(4, Math.min(40, cellSize)) : 14;
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 1;
  const brightness = Number.isFinite(intensity) ? Math.max(0, Math.min(2, intensity)) : 1;

  return (
    <Canvas
      {...props}
      shader={shader}
      label="halftone-aura-background"
      fallback="radial-gradient(ellipse at 60% 40%, #132044, #000 72%)"
      lightFallback="radial-gradient(ellipse at 60% 40%, #132044, #000 72%)"
      animated={rate > 0}
      interactionMs={interactive ? 1200 : 0}
      dpr={1}
      uniforms={(time, size) => ({
        cfg: {
          metrics: [size[0], size[1], time * rate, brightness],
          pointer: respond ? [...hover.current, 0] : [0, 0, 0, 0],
          ripple: respond
            ? [
                ...ripple.current.origin,
                Math.min(1, (performance.now() - ripple.current.startedAt) / 1100),
                0,
              ]
            : [0, 0, 1, 0],
          cells: [spacing, 0, 0, 0],
        },
      })}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (event.defaultPrevented || !respond || event.pointerType === "touch") return;
        hover.current = [...pointerPosition(event), 1];
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (event.defaultPrevented || !respond || event.button !== 0) return;
        ripple.current = { origin: pointerPosition(event), startedAt: performance.now() };
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        hover.current = [0, 0, 0];
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        hover.current = [0, 0, 0];
        ripple.current.startedAt = -Infinity;
      }}
    />
  );
});
