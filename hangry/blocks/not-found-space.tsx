"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const stars = Array.from({ length: 73 }, (_, i) => ({
  x: (i * 37) % 101,
  y: (i * i * 13) % 101,
  r: 0.4 + (i % 4) * 0.34,
}));
export const Space404 = memo(function Space404({
  homeHref = "/",
}: Readonly<{ homeHref?: string }>) {
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  return (
    <section className="grid w-full min-w-0 justify-items-center gap-5 py-6 text-center">
      <div
        className="relative grid h-64 w-full max-w-xl place-items-center overflow-hidden rounded-2xl bg-[#101129] text-white"
        onPointerMove={(e) => {
          if (reduced) return;
          const r = e.currentTarget.getBoundingClientRect();
          setOffset({
            x: (e.clientX - r.left - r.width / 2) * 0.04,
            y: (e.clientY - r.top - r.height / 2) * 0.08,
          });
        }}
        onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      >
        <motion.svg animate={offset} className="absolute inset-0 size-full" aria-hidden>
          {stars.map((s) => (
            <circle key={s.x} cx={s.x + "%"} cy={s.y + "%"} r={s.r} fill="white" opacity=".7" />
          ))}
        </motion.svg>
        <span className="text-8xl font-black tracking-tight sm:text-9xl">404</span>
        <motion.svg
          aria-hidden
          className="absolute top-6 right-[12%] w-24"
          viewBox="0 0 120 160"
          animate={reduced ? { rotate: 16 } : { rotate: [16, 24, 16], y: [0, 18, 0] }}
          transition={{ duration: 5, repeat: reduced ? 0 : Infinity }}
        >
          <g fill="white" stroke="#252642" strokeWidth="3">
            <rect x="33" y="57" width="55" height="64" rx="13" />
            <path
              d="M44 72Q17 80 17 52M77 76Q99 72 105 52M48 110L37 142M72 110L84 139"
              stroke="white"
              strokeWidth="17"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="60" cy="42" r="34" />
            <rect x="32" y="22" width="56" height="41" rx="19" fill="#6650b0" />
            <path d="M42 40Q45 30 57 31" fill="none" stroke="white" strokeWidth="4" />
            <rect x="45" y="83" width="30" height="16" rx="4" fill="#ff9254" />
          </g>
        </motion.svg>
      </div>
      <h2 className="typography-section-title">Page not found</h2>
      <p className="typography-body">This page drifted out of orbit.</p>
      <Button href={homeHref}>Back home</Button>
    </section>
  );
});
