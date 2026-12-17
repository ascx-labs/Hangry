"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { CopyButton } from "@/hangry/components/copy-button";
import { SiteWordmark } from "./site-wordmark.shared";
const environments = [
  { label: "Development", url: "http://localhost:3000", color: "bg-sky-500" },
  { label: "Preview", url: "https://preview.example.com", color: "bg-amber-500" },
  { label: "Production", url: "https://example.com", color: "bg-emerald-500" },
];
export const EnvironmentNavbar = memo(function EnvironmentNavbar({
  brand = "Hangry UI",
}: Readonly<{ brand?: string }>) {
  const [index, setIndex] = useState(1);
  const current = environments[index];
  return (
    <nav
      aria-label="Deployments"
      className="grid w-full min-w-0 gap-3 rounded-xl border bg-card p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <div className="flex flex-wrap gap-1">
          {environments.map(({ label }, i) => (
            <Button
              key={label}
              variant={i === index ? "secondary" : "ghost"}
              size="compact"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
        <span className="inline-flex min-w-0 items-center gap-2">
          <span className={["size-2 shrink-0 rounded-full", current.color].join(" ")} />
          <code className="text-sm break-all">{current.url}</code>
        </span>
        <CopyButton text={current.url} label="Copy URL" />
      </div>
    </nav>
  );
});
