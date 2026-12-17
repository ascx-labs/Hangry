"use client";
import { memo, useState } from "react";
import { ProjectOverview } from "./project-overview";
import { ActivityFeed } from "./activity-feed";
import { Button } from "@/hangry/components/button";

export const HeroBrowserMockup = memo(function HeroBrowserMockup({
  title = "One place for every project.",
  href = "/blocks/signup",
}: Readonly<{ title?: string; href?: string }>) {
  const [tab, setTab] = useState("Overview");
  return (
    <section className="mx-auto grid w-full max-w-3xl grid-cols-1 justify-items-center gap-5">
      <h1 className="text-center text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h1>
      <Button href={href}>Start a project</Button>
      <div className="w-full overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted p-2">
          <div className="flex gap-1">
            {["Overview", "Activity"].map((t) => (
              <Button
                key={t}
                size="compact"
                aria-pressed={t === tab}
                variant={t === tab ? "outline" : "ghost"}
                onClick={() => setTab(t)}
              >
                {t}
              </Button>
            ))}
          </div>
          <span className="typography-caption mr-2">studio.example/{tab.toLowerCase()}</span>
        </div>
        <div className="max-h-96 overflow-auto p-4">
          {tab === "Overview" ? <ProjectOverview /> : <ActivityFeed />}
        </div>
      </div>
    </section>
  );
});
