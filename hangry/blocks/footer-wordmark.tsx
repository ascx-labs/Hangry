import Link from "next/link";
import { memo } from "react";

import { SiteWordmark } from "./site-wordmark.shared";

export const GiantWordmarkFooter = memo(function GiantWordmarkFooter({
  brand = "Hangry UI",
}: Readonly<{ brand?: string }>) {
  return (
    <footer className="grid min-w-0 gap-3 w-full border-t pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link href="/components">Components</Link>
          <Link href="/blocks">Blocks</Link>
          <Link href="/templates">Templates</Link>
        </div>
        <a href="mailto:hello@example.com">Contact ↗</a>
      </div>
      <SiteWordmark brand={brand} large />
    </footer>
  );
});
