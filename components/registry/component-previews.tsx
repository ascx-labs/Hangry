"use client";

import dynamic from "next/dynamic";
import { memo } from "react";

// Keep large demo dependencies out of sibling documentation pages.
export const NumberInput = memo(
  dynamic(() => import("@/hangry/components/number-input").then((mod) => mod.NumberInput)),
);
export const PasswordInput = memo(
  dynamic(() => import("@/hangry/components/password-input").then((mod) => mod.PasswordInput)),
);
export const Progress = memo(
  dynamic(() => import("@/hangry/components/progress").then((mod) => mod.Progress)),
);
export const Select = memo(
  dynamic(() => import("@/hangry/components/select").then((mod) => mod.Select)),
);
export const Slider = memo(
  dynamic(() => import("@/hangry/components/slider").then((mod) => mod.Slider)),
);
export const DitheringFrameCard = memo(
  dynamic(() =>
    import("@/hangry/components/dithering-frame-card").then((mod) => mod.DitheringFrameCard),
  ),
);
export const LightRayFrameCard = memo(
  dynamic(() =>
    import("@/hangry/components/light-ray-frame-card").then((mod) => mod.LightRayFrameCard),
  ),
);
