"use client";
import { memo, useRef, type ComponentProps } from "react";
import { useReducedMotion, useSpring } from "motion/react";
import { Canvas, type CanvasProps } from "./canvas";

export interface FieldProps extends ComponentProps<"div"> {
  speed?: number;
  intensity?: number;
  interactive?: boolean;
}
export interface ImageFieldProps extends FieldProps {
  src?: string;
}
type Props = FieldProps &
  Pick<CanvasProps, "shader" | "fallback" | "lightFallback" | "imageSrc"> & { label: string };
const spring = { stiffness: 165, damping: 24 };
export const InteractiveField = memo(function InteractiveField({
  speed = 1,
  intensity = 1,
  interactive = true,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  onPointerDown,
  ...props
}: Props) {
  const x = useSpring(0.5, spring),
    y = useSpring(0.5, spring),
    strength = useSpring(0, spring);
  const pulse = useRef(-Infinity);
  const reduced = useReducedMotion();
  const enabled = interactive && !reduced;
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 1;
  const gain = Number.isFinite(intensity) ? Math.max(0, Math.min(2, intensity)) : 1;
  function track(e: React.PointerEvent<HTMLDivElement>) {
    if (!enabled || e.defaultPrevented) return;
    const box = e.currentTarget.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const u = Math.max(0, Math.min(1, (e.clientX - box.left) / box.width));
    const v = Math.max(0, Math.min(1, (e.clientY - box.top) / box.height));
    if (!strength.get()) {
      x.jump(u);
      y.jump(v);
    } else {
      x.set(u);
      y.set(v);
    }
    strength.set(1);
  }
  function leave() {
    strength.set(0);
  }
  return (
    <Canvas
      {...props}
      animated={rate > 0}
      interactionMs={enabled ? 1400 : 0}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (e.pointerType !== "touch") track(e);
      }}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        if (enabled && !e.defaultPrevented && e.button === 0) {
          track(e);
          pulse.current = performance.now();
        }
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e);
        leave();
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        leave();
      }}
      uniforms={(time, size) => ({
        cfg: {
          metrics: [...size, time * rate, gain],
          pointer: [
            x.get(),
            y.get(),
            enabled ? strength.get() : 0,
            enabled ? Math.max(0, 1 - (performance.now() - pulse.current) / 1100) : 0,
          ],
        },
      })}
    />
  );
});
