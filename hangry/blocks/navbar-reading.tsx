"use client";
import { memo, useRef, useState } from "react";
import { useScroll } from "motion/react";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";
import { List } from "lucide-react";
const sample = [
  {
    title: "Design for reading",
    body: "Start with the text. A comfortable line length makes it easier to find the next line, especially on wide displays. Scroll to see the progress indicator move.",
  },
  {
    title: "Establish a rhythm",
    body: "Leave more space above a heading than below it. The reader can then tell which paragraph the heading introduces.",
  },
  {
    title: "Offer a way back",
    body: "Keep a short table of contents in reach so readers can revisit a section without losing their place.",
  },
];
export const ReadingNavbar = memo(function ReadingNavbar({
  brand = "Hangry UI",
  sections = sample,
}: Readonly<{ brand?: string; sections?: { title: string; body: string }[] }>) {
  const [open, setOpen] = useState(false);
  const article = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ container: article });
  const reduced = useReducedMotion();
  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-xl border bg-background">
      <nav aria-label="Article" className="sticky top-0 z-10 bg-card">
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
          <SiteWordmark brand={brand} />
          <Button variant="outline" aria-expanded={open} onClick={() => setOpen(!open)}>
            Contents
            <List size={16} />
          </Button>
        </div>
        {open ? (
          <div className="flex flex-wrap gap-1 px-4 pb-3">
            {sections.map(({ title }, i) => (
              <Button
                key={title}
                variant="ghost"
                size="compact"
                onClick={() => {
                  const el = article.current;
                  if (el) {
                    const target = el.children[i] as HTMLElement;
                    el.scrollTo({
                      top: target.offsetTop,
                      behavior: reduced ? "instant" : "smooth",
                    });
                    el.focus({ preventScroll: true });
                  }
                  setOpen(false);
                }}
              >
                {title}
              </Button>
            ))}
          </div>
        ) : null}
        <div className="h-1 bg-muted">
          <motion.div
            className="h-full origin-left bg-primary"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </nav>
      <article
        tabIndex={0}
        ref={article}
        aria-label="Article reader"
        className="relative h-60 overflow-auto focus-visible:outline-offset-[-3px]"
      >
        {sections.map(({ title, body }) => (
          <section className="grid min-w-0 gap-3 min-h-60 content-start p-6" key={title}>
            <h2 className="typography-section-title">{title}</h2>
            <p className="typography-body">{body}</p>
          </section>
        ))}
      </article>
    </div>
  );
});
