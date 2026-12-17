import Link from "next/link";
import { memo } from "react";

import { Button } from "@/hangry/components/button";
import { SiteWordmark } from "./site-wordmark.shared";
import { ArrowUpRight } from "lucide-react";

export const CTAFooter = memo(function CTAFooter({
  brand = "Hangry UI",
  href = "/blocks/booking-scheduler",
}: Readonly<{ brand?: string; href?: string }>) {
  return (
    <footer className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-foreground p-7 text-background">
        <h2 className="max-w-lg text-4xl font-semibold tracking-tight">Have a project in mind?</h2>
        <Button variant="outline" className="text-foreground" href={href}>
          Book a call
          <ArrowUpRight size={18} />
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 py-6">
        <SiteWordmark brand={brand} />
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link href="/components">Components</Link>
          <Link href="/blocks">Blocks</Link>
          <Link href="/templates">Templates</Link>
        </div>
      </div>
    </footer>
  );
});
