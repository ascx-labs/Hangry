"use client";

import { memo, useEffect, useRef } from "react";
import { InteractiveField, type WordmarkStudioProps } from "./interactive-field.shared";
import { useShaderReducedMotion } from "./canvas";
import { createShaderRenderer } from "@/hangry/shader/shader-renderer.shared";

const defaultWordmark = "/wordmark.svg";
type RendererOptions = Parameters<typeof createShaderRenderer>[2];
export interface WordmarkSourceProps {
  src?: string;
  alt?: string;
}

interface WordmarkShaderProps extends WordmarkSourceProps {
  shader: Parameters<typeof createShaderRenderer>[1];
  label: string;
  distort?: boolean;
  uniforms?: (
    time: number,
    x: number,
    y: number,
    hovering: boolean,
  ) => ReturnType<RendererOptions["uniforms"]>;
  surface?: NonNullable<RendererOptions["surface"]>;
  baseBrightness?: number;
}

export const WordmarkShader = memo(function WordmarkShader({
  shader,
  label,
  uniforms,
  surface,
  baseBrightness = 0,
  distort = false,
  src = defaultWordmark,
  alt = "Hangry UI",
}: WordmarkShaderProps) {
  const image = `url(${JSON.stringify(src)})`;
  const customLight = distort ? image : "linear-gradient(black,black)";
  const lightImage = src === defaultWordmark ? 'url("/wordmark-light.svg")' : customLight;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useShaderReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const mark = markRef.current;
    if (!canvas || !mark) return;
    let x = 0.5;
    let y = 0.5;
    let hovering = false;
    let pressed = -Infinity;
    let tap = [0.5, 0.5, 0, 0];
    const renderer = createShaderRenderer(canvas, shader, {
      label,
      themeMask: !distort,
      imageSrc: distort ? src : undefined,
      surface,
      animated: !reducedMotion,
      uniforms: (time, size) =>
        uniforms
          ? uniforms(time, x, y, hovering)
          : {
              cfg: {
                metrics: [...size, time, 1],
                tap,
                pointer: [
                  x,
                  y,
                  Number(hovering),
                  Math.max(0, 1 - (performance.now() - pressed) / 1100),
                ],
              },
            },
    });
    if (reducedMotion) return renderer.dispose;
    const move = (event: PointerEvent) => {
      const bounds = mark.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      hovering = true;
      if (event.type === "pointerdown" && event.button === 0) {
        pressed = performance.now();
        tap = [x, y, 0, 0];
      }
      renderer.render();
    };
    const leave = () => {
      hovering = false;
      renderer.render();
    };
    mark.addEventListener("pointermove", move);
    mark.addEventListener("pointerdown", move);
    mark.addEventListener("pointerleave", leave);
    mark.addEventListener("pointercancel", leave);
    return () => {
      mark.removeEventListener("pointermove", move);
      mark.removeEventListener("pointerdown", move);
      mark.removeEventListener("pointerleave", leave);
      mark.removeEventListener("pointercancel", leave);
      renderer.dispose();
    };
  }, [shader, label, uniforms, surface, reducedMotion, distort, src]);

  return (
    <div className="relative isolate flex size-full items-center justify-center overflow-hidden bg-background">
      {alt ? <span className="sr-only">{alt}</span> : null}
      <div
        ref={markRef}
        aria-hidden="true"
        className="isolate aspect-1337/336 w-[88%] bg-(image:--wordmark-light) dark:bg-(image:--wordmark-dark)"
        style={
          {
            "--wordmark-light": lightImage,
            "--wordmark-dark": image,
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "contain",
            maskImage: distort ? undefined : image,
            maskPosition: "center",
            maskRepeat: "no-repeat",
            maskSize: "contain",
            WebkitMaskImage: distort ? undefined : image,
            WebkitMaskPosition: "center",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "contain",
          } as import("react").CSSProperties
        }
      >
        <div
          className={distort ? "size-full" : "size-full mix-blend-screen dark:mix-blend-multiply"}
          style={{ opacity: 1 - baseBrightness }}
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={distort ? "block size-full" : "block size-full grayscale"}
          />
        </div>
      </div>
    </div>
  );
});

export const StudioWordmark = memo(function StudioWordmark({
  src = defaultWordmark,
  alt = "Hangry UI",
  ...props
}: WordmarkStudioProps &
  Pick<
    React.ComponentProps<typeof InteractiveField>,
    "shader" | "label" | "fallback" | "lightFallback"
  >) {
  return (
    <InteractiveField {...props} studio imageSrc={src}>
      <span className="sr-only">{alt}</span>
    </InteractiveField>
  );
});
