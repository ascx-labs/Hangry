"use client";
import { memo, useId, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import { Avatar } from "@/hangry/components/avatar";
const seed = [
  { day: "Today", from: "Jo Park", title: "Jo commented on your draft" },
  { day: "Today", from: "Sam Li", title: "Sam shared a project" },
  { day: "Yesterday", from: "Mira Chen", title: "Mira approved the release" },
];
export const NotificationCenter = memo(function NotificationCenter({
  items = seed,
  onRead,
}: Readonly<{ items?: typeof seed; onRead?: (ids: string[]) => void }>) {
  const id = useId();
  const [read, setRead] = useState<string[]>([]);
  const [only, setOnly] = useState(false);
  function mark(ids: string[]) {
    setRead(ids);
    onRead?.(ids);
  }
  const visible = items.filter((n) => !only || !read.includes(n.title));
  return (
    <Card className="max-w-xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Notifications</h2>
        <Button variant="ghost" size="compact" onClick={() => mark(items.map((n) => n.title))}>
          Mark all read
        </Button>
      </header>
      <label
        htmlFor={id + "-0"}
        className="flex flex-wrap items-center justify-between gap-3 text-sm"
      >
        Unread only
        <Switch id={id + "-0"} checked={only} onChange={(e) => setOnly(e.target.checked)} />
      </label>
      {Array.from(new Set(visible.map((n) => n.day))).map((day) => (
        <section key={day}>
          <h3 className="typography-caption">{day}</h3>
          {visible
            .filter((n) => n.day === day)
            .map((n) => (
              <button
                type="button"
                key={n.title}
                disabled={read.includes(n.title)}
                className="flex w-full items-center gap-3 rounded-xl p-3 text-left text-sm enabled:hover:bg-muted disabled:opacity-60"
                onClick={() => mark([...read, n.title])}
              >
                <Avatar name={n.from} size={36} className="rounded-full" />
                {n.title}
                {!read.includes(n.title) && (
                  <span className="ml-auto size-2 shrink-0 rounded-full bg-blue-500" />
                )}
              </button>
            ))}
        </section>
      ))}
      {!visible.length && <output>All caught up</output>}
    </Card>
  );
});
