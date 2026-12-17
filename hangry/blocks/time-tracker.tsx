"use client";
import { memo, useState, useEffect } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Select } from "@/hangry/components/select";
function format(ms: number) {
  return [Math.floor(ms / 3600000), Math.floor(ms / 60000) % 60, Math.floor(ms / 1000) % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
export const TimeTracker = memo(function TimeTracker({
  projects = ["Website", "Mobile", "Research"],
}: Readonly<{ projects?: string[] }>) {
  const [project, setProject] = useState(projects[0]);
  const [start, setStart] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [entries, setEntries] = useState<{ name: string; time: number; id: number }[]>([]);
  useEffect(() => {
    if (!start) return;
    const timer = setInterval(() => setElapsed(Date.now() - start), 250);
    return () => clearInterval(timer);
  }, [start]);
  return (
    <Card>
      <h2 className="typography-section-title">Time tracker</h2>
      <Select
        label="Project"
        disabled={!!start}
        value={project}
        options={projects.map((value) => ({ value, label: value }))}
        onValueChange={(v) => {
          if (v) setProject(v);
        }}
      />
      <time className="text-center font-mono text-4xl tabular-nums">{format(elapsed)}</time>
      <Button
        disabled={!project}
        onClick={() => {
          if (start) {
            setEntries([{ name: project, time: Date.now() - start, id: start }, ...entries]);
            setElapsed(0);
            setStart(0);
          } else setStart(Date.now());
        }}
      >
        {start ? "Stop and save" : "Start timer"}
      </Button>
      <h3 className="typography-subsection-title">History</h3>
      {!entries.length && <p className="typography-caption">No entries yet</p>}
      {entries.map((e) => (
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm" key={e.id}>
          {e.name}
          <span className="font-mono">{format(e.time)}</span>
        </div>
      ))}
    </Card>
  );
});
