import { memo } from "react";

import { Button } from "@/hangry/components/button";
import { SiteWordmark } from "./site-wordmark.shared";
import { ArrowLeft, ArrowRight } from "lucide-react";
const sample = [
  { label: "Button", href: "/components/button" },
  { label: "Input", href: "/components/input" },
  { label: "Select", href: "/components/select" },
  { label: "Slider", href: "/components/slider" },
];
export const ChapterFooter = memo(function ChapterFooter({
  brand = "Hangry UI",
  chapters = sample,
  index = 1,
}: Readonly<{ brand?: string; chapters?: typeof sample; index?: number }>) {
  if (!chapters.length) return null;
  const current = Math.min(chapters.length - 1, Math.max(0, Math.floor(index)));
  const previous = chapters[current - 1];
  const next = chapters[current + 1];
  return (
    <footer className="grid w-full min-w-0 gap-3 border-t py-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <span className="typography-caption">
          Chapter {current + 1} of {chapters.length}
        </span>
      </div>
      <div className="flex gap-1" aria-hidden>
        {chapters.map(({ href }, i) => (
          <span
            key={href}
            className={"h-1 flex-1 rounded-full " + (i <= current ? "bg-primary" : "bg-muted")}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {previous ? (
          <Button href={previous.href} variant="outline">
            <ArrowLeft size={16} />
            {previous.label}
          </Button>
        ) : null}
        {next ? (
          <Button href={next.href} className="ml-auto">
            {next.label}
            <ArrowRight size={16} />
          </Button>
        ) : null}
      </div>
    </footer>
  );
});
