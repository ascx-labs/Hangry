"use client";

import { memo, type ComponentProps } from "react";
import { cn } from "cn";
import { Canvas } from "./canvas";
import shader from "./horizon-background.wgsl";

type RGB = readonly [number, number, number];
export interface HorizonBackgroundProps extends Omit<ComponentProps<"div">, "children"> {
  palette?: readonly [RGB, RGB, RGB, RGB, RGB];
  focalX?: number;
  animate?: boolean;
  speed?: number;
  poster?: string | null;
}

const defaultPoster = "/previews/horizon-background.png";

export const HorizonBackground = memo(function HorizonBackground({
  animate = true,
  speed = 1,
  palette,
  focalX = 0.5,
  poster = palette || focalX !== 0.5 ? null : defaultPoster,
  className,
  ...props
}: HorizonBackgroundProps = {}) {
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 1;
  const moving = animate && rate > 0;
  const x = Number.isFinite(focalX) ? Math.min(1, Math.max(0, focalX)) : 0.5;
  const [a, b, c, d, e] = Array.from({ length: 5 }, (_, i) => [
    ...(palette?.[i] ?? [0, 0, 0]),
    Number(Boolean(palette)),
  ]);
  const colors = palette
    ? palette
        .map((rgb) => `rgb(${rgb.map((v) => v * 255).join(" ")})`)
        .reverse()
        .join(", ")
    : "#dc7589, #571325 42%, #0f0d0e 76%";
  const fallback = `radial-gradient(ellipse at ${x * 100}% 105%, ${colors})`;
  const background = poster ? `url(${JSON.stringify(poster)}), ${fallback}` : fallback;

  return (
    <Canvas
      {...props}
      aria-hidden="true"
      label="horizon-background"
      shader={shader}
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 min-h-0 w-full border-0 [&>div:first-child_div]:bg-cover [&>div:first-child_div]:bg-center",
        className,
      )}
      fallback={background}
      lightFallback={background}
      animated={moving}
      dpr={1}
      uniforms={(time, size) => ({
        cfg: { size, a, b, c, d, e, focalX: x, time: 8 + (moving ? time * rate : 0) },
      })}
    />
  );
});
