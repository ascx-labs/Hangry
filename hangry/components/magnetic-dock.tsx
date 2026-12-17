"use client";
import { memo } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

type MagneticDockProps = Readonly<{
  links: readonly { label: string; href: string; icon: ReactNode }[];
}>;
export const MagneticDock = memo(function MagneticDock({ links }: MagneticDockProps) {
  const [index, setIndex] = useState(-1);
  const reduced = useReducedMotion();
  return (
    <nav
      aria-label="Quick links"
      className="mx-auto flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-2xl border border-border bg-card p-3 shadow-md"
      onPointerLeave={() => setIndex(-1)}
    >
      {links.map((link, i) => (
        <motion.a
          href={link.href}
          key={link.href}
          title={link.label}
          aria-label={link.label}
          className="grid size-11 origin-bottom place-items-center rounded-xl border border-border bg-muted focus-visible:outline-2 focus-visible:outline-ring"
          onFocus={() => setIndex(i)}
          onBlur={() => setIndex(-1)}
          onPointerEnter={() => setIndex(i)}
          animate={{
            scale: reduced || index < 0 ? 1 : 1 + Math.max(0, 0.28 - 0.19 * Math.abs(i - index)),
            y: !reduced && index === i ? -6 : 0,
          }}
          transition={{ duration: reduced ? 0 : 0.15 }}
        >
          {link.icon}
        </motion.a>
      ))}
    </nav>
  );
});
