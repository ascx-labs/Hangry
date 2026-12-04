"use client";

import { memo, useRef, type ComponentProps } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion, useSpring } from "motion/react";
import { Canvas } from "@/hangry/shader/canvas";
import chromaShader from "@/hangry/shader/chroma-background.wgsl";
import asciiShader from "@/hangry/shader/ascii-background.wgsl";
import heatmapShader from "@/hangry/shader/heatmap-background.wgsl";
import liquidChromeShader from "@/hangry/shader/liquid-chrome-background.wgsl";

const shaders = {
  chroma: chromaShader,
  ascii: asciiShader,
  heatmap: heatmapShader,
  "liquid-chrome": liquidChromeShader,
};
const fallbacks = {
  "liquid-chrome":
    "linear-gradient(125deg, #080a0e 5%, #818995 20%, #eef3fa 24%, #161a23 31%, #444d5c 55%, #e6edf7 61%, #11151c 69%, #6a7484 85%, #11151b)",
  chroma:
    "radial-gradient(ellipse at 20% 30%, #482171, transparent 65%), radial-gradient(ellipse at 80% 70%, #075364, transparent 65%), linear-gradient(135deg, #160d25, #0c1533)",
  ascii: "linear-gradient(135deg, #03130c, #0a2c20, #03130c)",
  heatmap:
    "radial-gradient(ellipse at 40% 35%, #f64b17, #f7c522 20%, #0c997c 45%, #183497 70%, #080c31)",
};

const lightFallbacks = {
  "liquid-chrome":
    "linear-gradient(125deg, #bdcad8, #f8fafc 24%, #283949 32%, #dbe5ee 60%, #f8fafc 80%)",
  chroma:
    "radial-gradient(ellipse at 20% 30%, #d7c4ef, transparent 65%), radial-gradient(ellipse at 80% 70%, #b3e5eb, transparent 65%), linear-gradient(135deg, #f7edf9, #e5ecf7)",
  ascii: "linear-gradient(135deg, #e8f5ed, #c3dfd0, #edf7f0)",
  heatmap: "linear-gradient(135deg, #c6d6f1, #6bd8ff, #ffe77a, #ff9a1f, #ff4d00)",
};

export interface ProceduralBackgroundProps extends ComponentProps<"div"> {
  speed?: number;
  interactive?: boolean;
  intensity?: number;
}

export const ProceduralBackground = memo(function ProceduralBackground({
  variant,
  settings,
  palette,
  fallback,
  lightFallback,
  speed = 0.2,
  intensity = 0.9,
  interactive = true,
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  ...props
}: ProceduralBackgroundProps & {
  variant: keyof typeof shaders;
  settings: readonly [number, number, number?, number?];
  palette?: Record<string, number[]>;
  fallback?: string;
  lightFallback?: string;
}) {
  const reducedMotion = useReducedMotion();
  const pointerRef = useRef([0.5, 0.5]);
  const hoverRef = useRef(0);
  const x = useSpring(0.5, { stiffness: 100, damping: 22 });
  const y = useSpring(0.5, { stiffness: 100, damping: 22 });
  const hover = useSpring(0, { stiffness: 180, damping: 24 });
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : 0.2;
  const brightness = Number.isFinite(intensity) ? Math.max(0, Math.min(2, intensity)) : 0.9;
  const leave = () => {
    hoverRef.current = 0;
    hover.set(0);
    x.set(0.5);
    y.set(0.5);
  };
  return (
    <Canvas
      {...props}
      shader={shaders[variant]}
      label={`${variant}-background`}
      lightFallback={lightFallback ?? lightFallbacks[variant]}
      fallback={fallback ?? fallbacks[variant]}
      fallbackContent={
        variant === "ascii" ? (
          <pre className="absolute inset-0 overflow-hidden whitespace-pre-wrap p-4 font-mono text-xs leading-4 text-emerald-400/25">
            {" .:-=+*#%@   .::--===+++***##%%@@  ".repeat(250)}
          </pre>
        ) : variant === "chroma" ? (
          <motion.div
            aria-hidden="true"
            className="absolute inset-[-20%]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 18% 30%, #e73cff 0%, transparent 42%), radial-gradient(ellipse at 78% 24%, #00d9ff 0%, transparent 45%), radial-gradient(ellipse at 72% 78%, #00ff9d 0%, transparent 42%), linear-gradient(135deg, #160d25, #0c1533)",
              backgroundSize: "145% 145%",
            }}
            animate={
              reducedMotion
                ? undefined
                : { x: ["-8%", "8%", "-8%"], y: ["5%", "-5%", "5%"], rotate: [0, 4, 0] }
            }
            transition={
              reducedMotion ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }
            }
          />
        ) : undefined
      }
      animated={rate > 0 || interactive}
      fps={variant === "liquid-chrome" ? 60 : 30}
      dpr={variant === "liquid-chrome" ? [1, 1.5] : 1}
      uniforms={(time, size) => ({
        ...(variant === "heatmap" ? { palette } : {}),
        cfg: {
          metrics: [size[0], size[1], time * rate, brightness],
          pointer: [
            variant === "heatmap" || variant === "liquid-chrome"
              ? pointerRef.current[0]
              : x.get(),
            variant === "heatmap" || variant === "liquid-chrome"
              ? pointerRef.current[1]
              : y.get(),
            interactive && !reducedMotion
              ? variant === "liquid-chrome"
                ? hoverRef.current
                : hover.get()
              : 0,
            0,
          ],
          settings: [settings[0], settings[1], settings[2] ?? 0, settings[3] ?? 0],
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
        const nextX = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
        const nextY = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
        pointerRef.current[0] = nextX;
        pointerRef.current[1] = nextY;
        hoverRef.current = 1;
        x.set(nextX);
        y.set(nextY);
        hover.set(1);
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
