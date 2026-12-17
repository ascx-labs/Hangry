"use client";

import {
  memo,
  useEffect,
  useRef,
  type ComponentProps,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { easeOut } from "motion";
import { useReducedMotion, useSpring } from "motion/react";
import { Canvas } from "@/hangry/shader/canvas";

import shader from "@/hangry/shader/plasma-rift-background.wgsl";

export interface PlasmaRiftBackgroundProps extends ComponentProps<"div"> {
  speed?: number;
  intensity?: number;
  interactive?: boolean;
}

function eventPosition(event: MouseEvent<HTMLDivElement>): [number, number] | undefined {
  const bounds = event.currentTarget.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  return [
    Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)),
    Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height)),
  ];
}

export const PlasmaRiftBackground = memo(function PlasmaRiftBackground({
  speed = 0.2,
  intensity = 0.9,
  interactive = true,
  onClick,
  onPointerEnter,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  ...props
}: PlasmaRiftBackgroundProps = {}) {
  const reducedMotion = useReducedMotion();
  const pointerX = useSpring(0.5, { stiffness: 180, damping: 24 });
  const pointerY = useSpring(0.5, { stiffness: 180, damping: 24 });
  const hover = useSpring(0, { stiffness: 180, damping: 24 });
  const click = useRef<{ position: [number, number]; startedAt: number } | null>(null);
  const effectsEnabled = interactive && !reducedMotion;
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 0.2;
  const brightness = Number.isFinite(intensity) ? Math.max(0, Math.min(2, intensity)) : 0.9;

  useEffect(() => {
    return () => {
      hover.jump(0);
      click.current = null;
    };
  }, [effectsEnabled, hover]);

  const updateHover = (event: PointerEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || !effectsEnabled || event.pointerType === "touch") return;
    const position = eventPosition(event);
    if (!position) return;
    pointerX.set(position[0]);
    pointerY.set(position[1]);
    hover.set(1);
  };
  return (
    <Canvas
      {...props}
      shader={shader}
      label="plasma-rift-background"
      lightFallback="radial-gradient(ellipse at center, #eef7f5 22%, #287c91 27%, #a6d9bd 30%, #eef7f5 36%, #eef7f5 60%, #35746e 63%, #eef7f5 67%)"
      fallback="radial-gradient(ellipse at center, #02100d 5%, #000 25%, #376b66 28%, #b9fff2 29%, #000 34%, #000 60%, #35746e 63%, #000 67%)"
      animated={rate > 0}
      interactionMs={interactive ? 1200 : 0}
      uniforms={(time, size) => {
        const activeClick = effectsEnabled ? click.current : null;
        const progress = activeClick
          ? easeOut(Math.min(1, (performance.now() - activeClick.startedAt) / 650))
          : 1;
        return {
          cfg: {
            metrics: [size[0], size[1], time * rate, brightness],
            pointer: [pointerX.get(), pointerY.get(), effectsEnabled ? hover.get() : 0, 0],
            pulse: [...(activeClick?.position ?? [0.5, 0.5]), progress, 0],
          },
        };
      }}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || !effectsEnabled || event.detail === 0) return;
        const position = eventPosition(event);
        if (!position) return;
        click.current = { position, startedAt: performance.now() };
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        updateHover(event);
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        updateHover(event);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        hover.set(0);
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        hover.set(0);
      }}
    />
  );
});
