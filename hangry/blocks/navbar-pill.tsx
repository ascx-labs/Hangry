"use client";
import { memo, useState, useId } from "react";

import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";

export const PillNavbar = memo(function PillNavbar({
  brand = "Hangry UI",
  items = ["Overview", "Updates", "Pricing"],
  onNavigate,
}: Readonly<{ brand?: string; items?: string[]; onNavigate?: (page: string) => void }>) {
  const [active, setActive] = useState(items[0]);
  const id = useId();
  const reduced = useReducedMotion();
  return (
    <nav
      aria-label={brand}
      className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-3xl border bg-card p-1"
    >
      <div className="px-3">
        <SiteWordmark brand={brand} />
      </div>
      {items.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={active === item}
          onClick={() => {
            setActive(item);
            onNavigate?.(item);
          }}
          className="relative isolate rounded-full px-4 py-2 text-sm font-medium"
        >
          {active === item && (
            <motion.span
              layoutId={id}
              transition={{ duration: reduced ? 0 : 0.2 }}
              className="absolute inset-0 -z-10 rounded-full bg-muted"
            />
          )}
          {item}
        </button>
      ))}
    </nav>
  );
});
