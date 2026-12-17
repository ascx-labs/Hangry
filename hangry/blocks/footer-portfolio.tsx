"use client";
import Link from "next/link";
import { memo } from "react";
import { useSyncExternalStore } from "react";
import { SiteWordmark } from "./site-wordmark.shared";
function subscribe(update: () => void) {
  const timer = setInterval(update, 10000);
  return () => clearInterval(timer);
}
export const PortfolioFooter = memo(function PortfolioFooter({
  brand = "Hangry UI",
  email = "hello@example.com",
  zone = "Europe/London",
  availability = "Available for projects",
}: Readonly<{ brand?: string; email?: string; zone?: string; availability?: string }>) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: zone,
      }).format(new Date()),
    () => "--:--",
  );
  return (
    <footer className="grid min-w-0 gap-3 w-full border-t py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-sm">
          <span className="size-2 rounded-full bg-emerald-500" />
          {availability}
        </span>
        <span className="typography-caption tabular-nums">
          {zone.replaceAll("_", " ")} · {time}
        </span>
      </div>
      <a
        className="my-6 break-all text-3xl font-semibold tracking-tight sm:text-5xl"
        href={"mailto:" + email}
      >
        {email} ↗
      </a>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <Link href="/blocks/interactive-resume">Résumé ↗</Link>
      </div>
    </footer>
  );
});
