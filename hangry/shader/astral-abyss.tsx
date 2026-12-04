"use client";

import { memo, type ComponentProps } from "react";
import { Canvas } from "@/hangry/shader/canvas";
import shader from "@/hangry/shader/astral-abyss.wgsl";

export const astralAbyssDefaults = {
  depth: 0.8,
  density: 0.72,
  turbulence: 0.48,
  starlight: 0.68,
  filamentColor: "#cddcf3",
  backgroundColor: "#151d32",
  speed: 0.55,
};

export interface AstralAbyssProps extends ComponentProps<"div"> {
  depth?: number;
  density?: number;
  turbulence?: number;
  starlight?: number;
  filamentColor?: string;
  backgroundColor?: string;
  speed?: number;
}

function unit(value: number, fallback: number) {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : fallback;
}

function color(hex: string, fallback: string) {
  const input = /^#[\da-f]{6}$/i.test(hex) ? hex : fallback;
  const rgb = Number.parseInt(input.slice(1), 16);
  return [((rgb >> 16) & 255) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255, 1];
}

export const AstralAbyss = memo(function AstralAbyss({
  depth = astralAbyssDefaults.depth,
  density = astralAbyssDefaults.density,
  turbulence = astralAbyssDefaults.turbulence,
  starlight = astralAbyssDefaults.starlight,
  filamentColor = astralAbyssDefaults.filamentColor,
  backgroundColor = astralAbyssDefaults.backgroundColor,
  speed = astralAbyssDefaults.speed,
  ...props
}: AstralAbyssProps = {}) {
  const rate = Number.isFinite(speed) ? Math.max(0, speed) : astralAbyssDefaults.speed;
  const shape = [
    unit(depth, astralAbyssDefaults.depth),
    unit(density, astralAbyssDefaults.density),
    unit(turbulence, astralAbyssDefaults.turbulence),
    unit(starlight, astralAbyssDefaults.starlight),
  ];
  const filaments = color(filamentColor, astralAbyssDefaults.filamentColor);
  const background = color(backgroundColor, astralAbyssDefaults.backgroundColor);
  const poster =
    'url("/previews/astral-abyss.png"), radial-gradient(ellipse at 50% 57%, #060812 28%, #29374e 40%, #0c1120 74%)';

  return (
    <Canvas
      {...props}
      shader={shader}
      label="astral-abyss"
      fallback={poster}
      lightFallback={poster}
      className={`[&>div:first-child_div]:bg-cover [&>div:first-child_div]:bg-center ${props.className ?? ""}`}
      animated={rate > 0}
      fps={30}
      uniforms={(time, size) => ({
        cfg: { scene: [size[0], size[1], 1.2 + time * rate, 0], shape, filaments, background },
      })}
    />
  );
});
