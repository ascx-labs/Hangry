"use client";

import { memo, type ComponentProps } from "react";
import { useReducedMotion, useSpring } from "motion/react";
import { Canvas } from "@/hangry/shader/canvas";
import shader from "@/hangry/shader/photon-corridor-background.wgsl";

export interface PhotonCorridorBackgroundProps extends ComponentProps<"div"> {
  speed?: number;
  intensity?: number;
  interactive?: boolean;
}

export const PhotonCorridorBackground = memo(function PhotonCorridorBackground({
  speed = 0.2,
  intensity = 0.9,
  interactive = true,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  ...props
}: PhotonCorridorBackgroundProps = {}) {
  const reducedMotion = useReducedMotion();
  // Keep corridor steering local; Canvas only renders the supplied uniforms.
  const offsetX = useSpring(0, { stiffness: 65, damping: 24 });
  const offsetY = useSpring(0, { stiffness: 65, damping: 24 });
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 0.2;
  const brightness = Number.isFinite(intensity) ? Math.max(0, Math.min(2, intensity)) : 0.9;
  const leave = () => {
    offsetX.set(0);
    offsetY.set(0);
  };
  return (
    <Canvas
      {...props}
      shader={shader}
      label="photon-corridor-background"
      lightFallback="repeating-conic-gradient(from 15deg at center, #f0f2f7 0deg 8deg, #52647b 8.2deg 8.5deg, #f0f2f7 9deg 15deg)"
      fallback="radial-gradient(ellipse at center, #030303 10%, transparent 50%), repeating-conic-gradient(from 15deg at center, #050505 0deg 8deg, #555 8.2deg 8.5deg, #080808 9deg 15deg)"
      animated={rate > 0}
      interactionMs={interactive ? 1200 : 0}
      uniforms={(time, size) => ({
        cfg: {
          metrics: [size[0], size[1], time * rate, brightness],
          pointer:
            interactive && !reducedMotion
              ? [0.5 + offsetX.get(), 0.5 + offsetY.get(), 1, 0]
              : [0.5, 0.5, 0, 0],
          settings: [0, 0, 0, 0],
        },
      })}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (
          event.defaultPrevented ||
          !interactive ||
          reducedMotion ||
          event.pointerType === "touch"
        )
          return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        offsetX.set(
          Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5)),
        );
        offsetY.set(
          Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5)),
        );
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        leave();
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        leave();
      }}
    />
  );
});
