"use client";

import { memo, type ComponentProps } from "react";
import { cn } from "cn";
import { Canvas } from "@/hangry/shader/canvas";
import shader from "@/hangry/shader/grass-wrap-background.wgsl";

export interface GrassWrapBackgroundProps extends ComponentProps<"div"> {
  text?: string;
  speed?: number;
}

const fallback = "radial-gradient(ellipse at 42% 60%, #2a4121, #0a1a12 78%)";

export const GrassWrapBackground = memo(function GrassWrapBackground({
  text = "GROW WILD",
  speed = 1,
  className,
  children,
  ...props
}: GrassWrapBackgroundProps = {}) {
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 1;

  return (
    <div
      {...props}
      data-slot="grass-wrap-background"
      className={cn(
        "@container relative isolate grid min-h-96 place-items-center overflow-hidden",
        className,
      )}
    >
      <Canvas
        aria-hidden="true"
        label="grass-wrap-field"
        shader={shader}
        fallback={fallback}
        lightFallback={fallback}
        className="pointer-events-none absolute inset-0 min-h-0 border-0"
        animated={rate > 0}
        uniforms={(time, size) => ({ cfg: { scene: [size[0], size[1], time * rate, 0] } })}
      />
      <h2 className="pointer-events-none relative z-10 max-w-[90%] text-center font-serif text-[clamp(2rem,11cqw,9rem)] leading-[0.92] font-bold tracking-tight wrap-anywhere text-on-media">
        {text}
      </h2>
      <Canvas
        aria-hidden="true"
        label="grass-wrap-foreground"
        shader={shader}
        fallback="none"
        lightFallback="none"
        className="pointer-events-none absolute inset-0 z-20 min-h-0 border-0 bg-transparent"
        animated={rate > 0}
        uniforms={(time, size) => ({ cfg: { scene: [size[0], size[1], time * rate, 1] } })}
      />
      {children ? <div className="relative z-30">{children}</div> : null}
    </div>
  );
});
