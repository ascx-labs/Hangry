"use client";
import { memo, useRef, type ComponentProps } from "react";
import { useSpring } from "motion/react";
import { Canvas, useShaderReducedMotion, type CanvasProps } from "./canvas";

export interface FieldProps extends ComponentProps<"div"> {
  speed?: number;
  intensity?: number;
  interactive?: boolean;
}
export interface ImageFieldProps extends FieldProps {
  src?: string;
}
export interface StudioProps extends FieldProps {
  zoom?: number;
  grain?: number;

  tint?: string;
  onDraw?: (capture: () => HTMLCanvasElement | undefined) => void;
}
export interface StudioImageProps extends StudioProps {
  src?: string;
}
export interface DoubleImageProps extends StudioImageProps {
  secondSrc?: string;
}
export interface WordmarkStudioProps extends StudioImageProps {
  alt?: string;
}
type Props = StudioProps & {
  simulation?: boolean;
  studio?: boolean;
  secondSrc?: string;
} & Pick<CanvasProps, "shader" | "fallback" | "lightFallback" | "imageSrc"> & { label: string };
const spring = { stiffness: 165, damping: 24 };
export const InteractiveField = memo(function InteractiveField({
  speed = 1,
  simulation = false,
  studio = false,
  zoom = 1,
  grain = 0,
  tint = "",
  intensity = 1,
  interactive = true,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  onPointerUp,
  onPointerDown,
  ...props
}: Props) {
  const x = useSpring(0.5, spring),
    y = useSpring(0.5, spring),
    strength = useSpring(0, spring);
  const tailX = useSpring(x, { stiffness: 40, damping: 14 });
  const tailY = useSpring(y, { stiffness: 40, damping: 14 });
  const held = useRef(false);
  const clicks = useRef(0);
  const taps = useRef([0.5, 0.5, 0.5, 0.5]);
  const previous = useRef(-Infinity);
  const rgb = /^#[0-9a-f]{6}$/i.test(tint)
    ? [1, 3, 5].map((i) => Number.parseInt(tint.slice(i, i + 2), 16) / 255)
    : null;
  const pulse = useRef(-Infinity);
  const reduced = useShaderReducedMotion();
  const enabled = interactive && !reduced;
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 1;
  const gain = Number.isFinite(intensity) ? Math.max(0, Math.min(2, intensity)) : 1;
  function decay(start: number) {
    return enabled ? Math.max(0, 1 - (performance.now() - start) / 1100) : 0;
  }
  function elapsed() {
    return enabled && clicks.current ? (performance.now() - pulse.current) / 1000 : 0;
  }
  function activate(u: number, v: number) {
    clicks.current++;
    held.current = true;
    taps.current = [u, v, taps.current[0], taps.current[1]];
    previous.current = pulse.current;
    pulse.current = performance.now();
  }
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
    if (e.type === "pointerdown") {
      activate(u, v);
    }
  }
  function leave() {
    held.current = false;
    strength.set(0);
  }
  return (
    <Canvas
      {...props}
      feedback={simulation ? Math.min(rate / 2, 1) : undefined}
      fps={simulation ? 60 : 30}
      onPointerUp={(e) => {
        held.current = false;
        onPointerUp?.(e);
      }}
      animated={rate > 0}
      interactionMs={enabled ? 1400 : 0}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (e.pointerType !== "touch" || e.buttons !== 0) track(e);
      }}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        if (enabled && !e.defaultPrevented && e.button === 0) {
          track(e);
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
          ...(studio
            ? {
                tint: rgb ? [...rgb, 1] : [0, 0, 0, 0],
                controls: [
                  Math.max(0.25, zoom),
                  grain,
                  Number(enabled && held.current),
                  enabled ? clicks.current : 0,
                ],
                trail: [tailX.get(), tailY.get(), decay(previous.current), elapsed()],
              }
            : {}),
          tap: taps.current,
          metrics: [...size, time * rate, gain],
          pointer: [x.get(), y.get(), enabled ? strength.get() : 0, decay(pulse.current)],
        },
      })}
    />
  );
});
