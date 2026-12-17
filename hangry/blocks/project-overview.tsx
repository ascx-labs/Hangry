"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Checkbox } from "@/hangry/components/checkbox";
import { Avatar } from "@/hangry/components/avatar";
import { Progress } from "@/hangry/components/progress";
const seed = [
  { title: "Brand review", owner: "Ari Chan", done: true, date: "Mar 12" },
  { title: "Production build", owner: "Sam Li", done: true, date: "Mar 14" },
  { title: "Publish site", owner: "Jo Park", done: false, date: "Mar 18" },
];
export const ProjectOverview = memo(function ProjectOverview({
  title = "Studio launch",
  tasks = seed,
}: Readonly<{ title?: string; tasks?: typeof seed }>) {
  const [rows, setRows] = useState(tasks);
  return (
    <Card className="max-w-2xl">
      <h2 className="typography-section-title">{title}</h2>
      <Progress
        label="Milestones completed"
        value={Math.round((100 * rows.filter((t) => t.done).length) / Math.max(rows.length, 1))}
      />
      {rows.map((t) => (
        <label
          key={t.title}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm"
        >
          <span className="flex items-center gap-3">
            <Checkbox
              checked={t.done}
              onChange={() => setRows(rows.map((r) => (r === t ? { ...t, done: !t.done } : r)))}
            />
            {t.title}
          </span>
          <span className="flex items-center gap-3">
            <span className="typography-caption">{t.date}</span>
            <Avatar className="rounded-full" size={32} name={t.owner} />
          </span>
        </label>
      ))}
    </Card>
  );
});
