import Link from "next/link";
import { memo } from "react";
import { GitHubDark } from "@ridemountainpig/svgl-react";
import { SiteWordmark } from "./site-wordmark.shared";

export const DeveloperFooter = memo(function DeveloperFooter({
  brand = "Hangry UI",
  version = "v2.4.0",
  healthy = true,
  repo = "https://github.com/razeevascx/uilib",
}: Readonly<{ brand?: string; version?: string; healthy?: boolean; repo?: string }>) {
  return (
    <footer className="grid min-w-0 gap-3 w-full border-t pt-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SiteWordmark brand={brand} />
          <Link href="/blocks/changelog" className="rounded-md border px-2 py-1 font-mono text-xs">
            {version}
          </Link>
        </div>
        <Link href="/blocks/status-page" className="inline-flex items-center gap-2 text-sm">
          <span
            className={"size-2 rounded-full " + (healthy ? "bg-emerald-500" : "bg-amber-500")}
          />
          {healthy ? "All systems operational" : "Service disruption"}
        </Link>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
        <Link href="/templates/template-developer-documentation">Documentation ↗</Link>
        <a className="inline-flex items-center gap-2" href={repo}>
          <GitHubDark width={18} height={18} className="invert dark:invert-0" />
          GitHub
        </a>
      </div>
    </footer>
  );
});
