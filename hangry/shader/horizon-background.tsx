"use client";

import { memo, type ComponentProps } from "react";
import { cn } from "cn";
import { Canvas } from "@/hangry/shader/canvas";
import shader from "@/hangry/shader/horizon-background.wgsl";

export interface HorizonBackgroundProps extends Omit<ComponentProps<"div">, "children"> {
  animate?: boolean;
  speed?: number;
  poster?: string | null;
}

const defaultPoster = "/previews/horizon-background.png";
const fallback = "radial-gradient(ellipse at 50% 105%, #dc7589, #571325 42%, #0f0d0e 76%)";

export const HorizonBackground = memo(function HorizonBackground({
  animate = true,
  speed = 1,
  poster = defaultPoster,
  className,
  ...props
}: HorizonBackgroundProps = {}) {
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 1;
  const moving = animate && rate > 0;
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
      uniforms={(time, size) => ({ cfg: { size, time: 8 + (moving ? time * rate : 0) } })}
    />
  );
});
