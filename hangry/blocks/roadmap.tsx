"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
const stages = ["Planned", "In progress", "Shipped"];
const seed = [
  { title: "Offline mode", detail: "Edit documents on a train or flight.", stage: stages[0] },
  { title: "Team libraries", detail: "Share assets across projects.", stage: stages[1] },
  { title: "Bulk export", detail: "Save a folder as a ZIP archive.", stage: stages[2] },
];
export const Roadmap = memo(function Roadmap({ items = seed }: Readonly<{ items?: typeof seed }>) {
  const [filter, setFilter] = useState("All");
  return (
    <section className="@container grid w-full gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Product roadmap</h2>
        <div className="flex flex-wrap gap-1">
          {["All", ...stages].map((s) => (
            <Button
              key={s}
              variant={filter === s ? "primary" : "ghost"}
              size="compact"
              onClick={() => setFilter(s)}
            >
              {s}
            </Button>
          ))}
        </div>
      </header>
      <div className={filter === "All" ? "grid gap-3 @2xl:grid-cols-3" : "grid gap-3"}>
        {stages
          .filter((s) => filter === "All" || s === filter)
          .map((s) => (
            <Card key={s} className="max-w-none">
              <h3 className="typography-subsection-title">{s}</h3>
              {items
                .filter((t) => t.stage === s)
                .map((t) => (
                  <details key={t.title} className="border-t border-border pt-4">
                    <summary className="cursor-pointer text-sm font-medium">{t.title}</summary>
                    <p className="typography-body mt-2">{t.detail}</p>
                  </details>
                ))}
            </Card>
          ))}
      </div>
    </section>
  );
});
