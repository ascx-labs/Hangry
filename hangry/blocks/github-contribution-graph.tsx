"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { GitHubDark } from "@ridemountainpig/svgl-react";
const colors = ["bg-muted", "bg-emerald-200", "bg-emerald-400", "bg-emerald-600", "bg-emerald-800"];
const seed = Array.from({ length: 210 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 0, 4 + i)).toISOString().slice(0, 10),
  count: i % 3 === 0 ? 0 : Math.floor(6 + 6 * Math.sin(i * i)),
}));
export const GitHubContributionGraph = memo(function GitHubContributionGraph({
  days = seed,
}: Readonly<{ days?: typeof seed }>) {
  const [selected, setSelected] = useState(days[days.length - 1]);
  return (
    <Card className="max-w-3xl min-w-0">
      <h2 className="flex flex-wrap items-center gap-3 typography-section-title">
        <GitHubDark className="size-7 invert dark:invert-0" aria-hidden="true" />
        {days.reduce((a, d) => a + d.count, 0)} contributions
      </h2>
      <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto p-1">
        {days.map((d) => (
          <button
            type="button"
            key={d.date}
            aria-label={d.date + ", " + d.count + " contributions"}
            title={d.date + " · " + d.count}
            aria-pressed={d === selected}
            onClick={() => setSelected(d)}
            className={[
              "size-4 rounded-sm aria-pressed:ring-2 aria-pressed:ring-foreground",
              colors[Math.min(4, Math.ceil(d.count / 3))],
            ].join(" ")}
          />
        ))}
      </div>
      <output className="typography-caption">
        {selected ? selected.date + " · " + selected.count + " contributions" : "No contributions"}
      </output>
    </Card>
  );
});
