"use client";
import { memo, useState, useId } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import { Progress } from "@/hangry/components/progress";
const seed = [
  ["Brand", "Check visual consistency"],
  ["Content", "Review copy and links"],
  ["Accessibility", "Verify keyboard navigation"],
  ["QA", "Test responsive layouts"],
].map(([category, task], i) => ({ category, task, done: i < 2 }));
export const ReleaseChecklist = memo(function ReleaseChecklist({
  onApprove,
}: Readonly<{ onApprove?: () => void }>) {
  const [items, setItems] = useState(seed);
  const [approved, setApproved] = useState(false);
  const [filter, setFilter] = useState("All");
  const count = items.filter((t) => t.done).length;
  const id = useId();
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Release Checklist</h2>
        <Progress label="Ready for release" value={Math.round((count / items.length) * 100)} />
        <div className="flex flex-wrap gap-2">
          {["All", "Pending", "Done"].map((name) => (
            <Button
              size="compact"
              variant={name === filter ? "secondary" : "ghost"}
              key={name}
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
            >
              {name}
            </Button>
          ))}
        </div>
        {items
          .filter((t) => filter === "All" || t.done === (filter === "Done"))
          .map((t) => (
            <label
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 text-sm"
              key={t.category}
              htmlFor={id + t.category}
            >
              <span className="grid gap-1">
                <strong>{t.category}</strong>
                <span className="typography-caption">{t.task}</span>
              </span>
              <Switch
                id={id + t.category}
                checked={t.done}
                onChange={() => {
                  setApproved(false);
                  setItems(items.map((x) => (x === t ? { ...t, done: !t.done } : x)));
                }}
              />
            </label>
          ))}
        <Button
          disabled={approved || count !== items.length}
          onClick={() => {
            setApproved(true);
            onApprove?.();
          }}
        >
          {approved ? "Approved" : "Approve release"}
        </Button>
      </div>
    </Card>
  );
});
