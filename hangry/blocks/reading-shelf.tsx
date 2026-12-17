"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Slider } from "@/hangry/components/slider";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const seed = [
  { name: "Quiet Forms", pages: 220, page: 97, color: "bg-amber-200" },
  { name: "Type Index", pages: 160, page: 34, color: "bg-sky-200" },
  { name: "Still Life", pages: 118, page: 86, color: "bg-rose-200" },
  { name: "Small Spaces", pages: 204, page: 0, color: "bg-lime-200" },
];
export const ReadingShelf = memo(function ReadingShelf() {
  const [books, setBooks] = useState(seed);
  const [active, setActive] = useState(seed[0].name);
  const [query, setQuery] = useState("");
  const reduced = useReducedMotion();
  const list = books.filter((b) => b.name.toLowerCase().includes(query.trim().toLowerCase()));
  const current = list.find((b) => b.name === active) ?? list[0];
  return (
    <Card className="@container w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Reading Shelf</h2>
        <Input
          type="search"
          value={query}
          aria-label="Search library"
          placeholder="Search library"
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="grid grid-cols-2 gap-3 @md:grid-cols-4">
          {list.map((b) => (
            <motion.button
              type="button"
              animate={{ y: !reduced && b === current ? -4 : 0 }}
              key={b.name}
              aria-pressed={b === current}
              onClick={() => setActive(b.name)}
              className={[
                "relative grid aspect-3/4 content-between rounded-r-lg border-l-4 border-black/20 p-3 text-left text-zinc-950 aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2 aria-pressed:ring-offset-background",
                b.color,
              ].join(" ")}
            >
              <strong className="text-lg/tight tracking-tight">{b.name}</strong>
              <span className="font-mono text-xs">{b.pages} pp.</span>
            </motion.button>
          ))}
        </div>
        {current ? (
          <div className="grid min-w-0 gap-3 border-t pt-4">
            <h3 className="typography-subsection-title">{current.name}</h3>
            <Slider
              label="Page"
              min={0}
              max={current.pages}
              value={current.page}
              onValueChange={(v) =>
                setBooks(books.map((b) => (b === current ? { ...b, page: v } : b)))
              }
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <output className="typography-caption">
                {current.pages - current.page} pages left
              </output>
              <Button
                variant="secondary"
                onClick={() =>
                  setBooks(
                    books.map((b) =>
                      b === current ? { ...b, page: b.page === b.pages ? 0 : b.pages } : b,
                    ),
                  )
                }
              >
                {current.page === current.pages ? "Read again" : "Finish book"}
              </Button>
            </div>
          </div>
        ) : (
          <output>No matching titles</output>
        )}
      </div>
    </Card>
  );
});
