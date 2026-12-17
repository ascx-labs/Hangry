"use client";

import {
  memo,
  useEffect,
  useSyncExternalStore,
  useRef,
  type ReactNode,
  type ComponentProps,
  type RefObject,
} from "react";

import { createShaderRenderer, type PostProcessOptions } from "./shader-renderer.shared";
import { cn } from "cn";

const motionQuery = "(prefers-reduced-motion: reduce)";
function watchMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}
export function useShaderReducedMotion() {
  return useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
}

type RendererOptions = Parameters<typeof createShaderRenderer>[2];
// Selector shared with background-motion.css.
const backgroundClass = "hangry-background";
export interface CanvasProps extends ComponentProps<"div"> {
  canvasRef?: RefObject<HTMLCanvasElement | null>;
  shader: Parameters<typeof createShaderRenderer>[1];
  label?: string;
  fallback: string;
  lightFallback: string;
  fallbackContent?: ReactNode;
  uniforms: RendererOptions["uniforms"];
  feedback?: number;
  animated?: boolean;
  interactionMs?: number;
  imageSrc?: string;
  secondSrc?: string;
  onDraw?: (capture: () => HTMLCanvasElement | undefined) => void;
  fps?: number;
  dpr?: number | [number, number];
  postProcess?: PostProcessOptions;
}

/** Shared rendering only; consumers own uniforms and pointer behavior. */
export const Canvas = memo(function Canvas({
  shader,
  canvasRef: externalCanvasRef,
  label = "shader-canvas",
  fallback,
  lightFallback,
  fallbackContent,
  uniforms,
  feedback,
  animated = true,
  interactionMs = 0,
  imageSrc,
  secondSrc,
  onDraw,
  fps = 30,
  dpr = 1,
  postProcess,
  className,
  children,
  ...props
}: CanvasProps) {
  const internalCanvasRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = externalCanvasRef ?? internalCanvasRef;
  const stepRate = useRef(feedback);
  const simulate = feedback !== undefined;
  const latestUniforms = useRef(uniforms);
  const rendererRef = useRef<ReturnType<typeof createShaderRenderer> | null>(null);
  const reducedMotion = useShaderReducedMotion();
  const minDpr = typeof dpr === "number" ? dpr : dpr[0];
  const maxDpr = typeof dpr === "number" ? dpr : dpr[1];
  useEffect(() => {
    stepRate.current = feedback;
    latestUniforms.current = uniforms;
    rendererRef.current?.render();
  }, [uniforms, feedback]);
  useEffect(() => {
    if (!canvasRef.current) return;
    const renderer = createShaderRenderer(canvasRef.current, shader, {
      label,
      uniforms: (time, size, gpu) => latestUniforms.current(time, size, gpu),
      feedback: simulate ? () => stepRate.current ?? 0 : undefined,
      animated: animated && !reducedMotion,
      imageSrc,
      secondSrc,
      onDraw,
      interactionMs: reducedMotion ? 0 : interactionMs,
      fps,
      surface: { dpr: minDpr === maxDpr ? minDpr : [minDpr, maxDpr] },
      postProcess,
    });
    rendererRef.current = renderer;
    return () => {
      renderer.dispose();
      rendererRef.current = null;
    };
  }, [
    shader,
    label,
    imageSrc,
    secondSrc,
    onDraw,
    interactionMs,
    simulate,
    animated,
    reducedMotion,
    fps,
    minDpr,
    maxDpr,
    postProcess,
    canvasRef,
  ]);
  return (
    <div
      {...props}
      data-slot={label}
      className={cn(
        backgroundClass,
        "relative isolate min-h-96 overflow-hidden border border-border bg-background",
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 dark:hidden" style={{ backgroundImage: lightFallback }} />
        <div className="absolute inset-0 hidden dark:block">
          <div className="absolute inset-0" style={{ backgroundImage: fallback }} />
          {fallbackContent}
        </div>
        <canvas ref={canvasRef} className="absolute inset-0 block size-full opacity-0" />
      </div>
      {children}
    </div>
  );
});
