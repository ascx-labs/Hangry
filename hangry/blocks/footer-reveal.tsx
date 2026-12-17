import Link from "next/link";
import { memo } from "react";
import type { ReactNode } from "react";
import { SiteWordmark } from "./site-wordmark.shared";

export const RevealFooter = memo(function RevealFooter({
  brand = "Hangry UI",
  children,
}: Readonly<{ brand?: string; children?: ReactNode }>) {
  return (
    <div className="isolate flex w-full flex-col">
      <div className="relative z-10 rounded-b-3xl border bg-card p-8 shadow-md">
        {children ?? (
          <div className="grid min-w-0 gap-3">
            <h2 className="typography-section-title">End of the collection</h2>
            <p className="typography-body">Browse more work in the archive.</p>
          </div>
        )}
      </div>
      <footer className="flex flex-wrap items-center justify-between gap-3 sticky bottom-0 bg-muted p-8">
        <SiteWordmark brand={brand} />
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link href="/components">Components</Link>
          <Link href="/blocks">Blocks</Link>
          <Link href="/templates">Templates</Link>
        </div>
      </footer>
    </div>
  );
});
