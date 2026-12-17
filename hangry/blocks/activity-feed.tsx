"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Avatar } from "@/hangry/components/avatar";
const seed = [
  { id: "1", name: "Ada Lee", text: "merged the homepage update", kind: "Code", time: "9 min ago" },
  {
    id: "2",
    name: "Alex Morgan",
    text: "shared three new concepts",
    kind: "Design",
    time: "1 hour ago",
  },
  { id: "3", name: "Jo Park", text: "reviewed the signup form", kind: "Code", time: "Yesterday" },
];
export const ActivityFeed = memo(function ActivityFeed({
  events = seed,
}: Readonly<{ events?: typeof seed }>) {
  const [kind, setKind] = useState("All");
  return (
    <Card className="max-w-xl">
      <h2 className="typography-section-title">Activity</h2>
      <div className="flex flex-wrap gap-1">
        {["All", ...new Set(events.map((e) => e.kind))].map((k) => (
          <Button
            size="compact"
            key={k}
            aria-pressed={kind === k}
            variant={kind === k ? "primary" : "ghost"}
            onClick={() => setKind(k)}
          >
            {k}
          </Button>
        ))}
      </div>
      {events
        .filter((e) => kind === "All" || kind === e.kind)
        .map((e) => (
          <div key={e.id} className="flex items-center gap-3">
            <Avatar name={e.name} size={40} className="rounded-full" />
            <div className="text-sm">
              <strong>{e.name}</strong> {e.text}
              <p className="typography-caption">{e.time}</p>
            </div>
          </div>
        ))}
    </Card>
  );
});
