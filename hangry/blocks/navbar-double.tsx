"use client";
import Link from "next/link";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { SiteWordmark } from "./site-wordmark.shared";
import { X } from "lucide-react";

export const DoubleNavbar = memo(function DoubleNavbar({
  brand = "Hangry UI",
  announcement = "New templates are here",
}: Readonly<{ brand?: string; announcement?: string }>) {
  const [show, setShow] = useState(true);
  return (
    <header className="w-full overflow-hidden rounded-xl border">
      {show ? (
        <div className="flex items-center justify-center gap-4 bg-foreground px-3 py-1 text-sm text-background">
          <Link href="/blocks/changelog">{announcement} ↗</Link>
          <button
            type="button"
            className="p-2"
            aria-label="Dismiss announcement"
            onClick={() => setShow(false)}
          >
            <X size={16} />
          </button>
        </div>
      ) : null}
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center justify-between gap-3 bg-card p-4"
      >
        <SiteWordmark brand={brand} />
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link href="/components">Components</Link>
          <Link href="/blocks">Blocks</Link>
          <Link href="/templates">Templates</Link>
        </div>
        <Button href="/blocks/login">Sign in</Button>
      </nav>
    </header>
  );
});
