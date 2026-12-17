"use client";
import Link from "next/link";
import { memo, useRef, useState, useEffect } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";

export const SmartStickyNavbar = memo(function SmartStickyNavbar({
  brand = "Hangry UI",
}: Readonly<{ brand?: string }>) {
  const [hidden, setHidden] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    let last = window.scrollY;
    function scroll() {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8 && y > 0) return;
      setHidden(y > 64 && y > last && !nav.current?.matches(":focus-within"));
      last = y;
    }
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <motion.nav
      ref={nav}
      aria-label="Main"
      onFocus={() => setHidden(false)}
      animate={{ y: hidden ? "-110%" : "0%", opacity: hidden ? 0 : 1 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
      className="flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20 w-full border-b bg-background p-4 focus-within:opacity-100"
    >
      <SiteWordmark brand={brand} />
      <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
        <Link href="/components">Components</Link>
        <Link href="/blocks">Blocks</Link>
        <Link href="/templates">Templates</Link>
      </div>
      <Button href="/blocks/signup">Join free</Button>
    </motion.nav>
  );
});
