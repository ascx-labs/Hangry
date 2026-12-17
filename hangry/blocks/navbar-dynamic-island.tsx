"use client";
import Link from "next/link";
import { memo, useState, useEffect } from "react";

import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";
import { X, Menu } from "lucide-react";

export const DynamicIslandNavbar = memo(function DynamicIslandNavbar({
  brand = "Hangry UI",
}: Readonly<{ brand?: string }>) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    let last = window.scrollY;
    function scroll() {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8 && y > 0) return;
      if (y > last) setOpen(false);
      last = y;
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <motion.nav
      aria-label="Quick links"
      layout={!reduced}
      transition={{ type: "spring", bounce: 0.12, duration: 0.32 }}
      className="sticky top-4 z-10 mx-auto max-w-full rounded-3xl bg-foreground p-2 pl-5 text-background shadow-lg"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} tone="inverted" />
        <button
          type="button"
          className="grid size-10 place-items-center rounded-full bg-background/15"
          aria-label="Toggle links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open ? (
        <motion.div
          initial={{ opacity: reduced ? 1 : 0 }}
          animate={{ opacity: 1 }}
          className="pt-4 pr-4 pb-3"
        >
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
            <Link href="/components">Components</Link>
            <Link href="/blocks">Blocks</Link>
            <Link href="/templates">Templates</Link>
          </div>
        </motion.div>
      ) : null}
    </motion.nav>
  );
});
