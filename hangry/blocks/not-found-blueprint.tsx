"use client";
import { memo, useId } from "react";

import { Button } from "@/hangry/components/button";

export const Blueprint404 = memo(function Blueprint404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const id = useId();
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-5 py-6 text-center">
      <svg
        className="w-full max-w-xl rounded-xl bg-blue-800 text-white"
        aria-label="404 schematic"
        viewBox="0 0 440 230"
      >
        <title>404 schematic</title>
        <defs>
          <pattern id={id} patternUnits="userSpaceOnUse" width="12" height="12">
            <path d="M12 0H0V12" stroke="white" opacity=".2" fill="none" />
          </pattern>
        </defs>
        <rect width="440" height="230" fill={"url(#" + id + ")"} />
        <path
          d="M70 60V28M370 60V28M70 42H370M62 64H32M62 178H32M45 64V178"
          stroke="white"
          strokeWidth=".8"
        />
        <g fontFamily="monospace" fontSize="11" fill="white">
          <text x="204" y="35">
            300 mm
          </text>
          <text transform="translate(36 140) rotate(-90)">114 mm</text>
          <text x="300" y="212">
            FIG. 04 / 04
          </text>
        </g>
        <text
          x="220"
          y="178"
          textAnchor="middle"
          fontSize="158"
          fontWeight="900"
          fontFamily="monospace"
          stroke="white"
          strokeWidth="2"
          fill="none"
        >
          404
        </text>
      </svg>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">This page is missing from the plans.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
