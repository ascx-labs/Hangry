import Link from "next/link";
import { memo } from "react";

import { Button } from "@/hangry/components/button";
import { SiteWordmark } from "./site-wordmark.shared";

export const GlassNavbar = memo(function GlassNavbar({
  brand = "Hangry UI",
}: Readonly<{ brand?: string }>) {
  return (
    <nav
      aria-label="Main"
      className="flex flex-wrap items-center justify-between gap-3 w-full max-w-5xl rounded-2xl border border-foreground/15 bg-background/80 p-4 text-foreground shadow-sm backdrop-blur-xl"
    >
      <SiteWordmark brand={brand} />
      <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
        <Link href="/components">Components</Link>
        <Link href="/blocks">Blocks</Link>
        <Link href="/templates">Templates</Link>
      </div>
      <Button href="/blocks/login" variant="outline">
        Sign in
      </Button>
    </nav>
  );
});
