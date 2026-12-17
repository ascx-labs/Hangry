"use client";

import dynamic from "next/dynamic";
import { memo } from "react";

// Keep large demo dependencies out of sibling documentation pages.
export const PricingContour = memo(
  dynamic(() => import("@/hangry/blocks/pricing-contour").then((mod) => mod.PricingContour)),
);
export const PricingMesh = memo(
  dynamic(() => import("@/hangry/blocks/pricing-mesh").then((mod) => mod.PricingMesh)),
);
