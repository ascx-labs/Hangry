"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
const seed = [
  ["Info", "12:03:09", "GET /orders 200"],
  ["Error", "12:02:55", "POST /sync 503"],
  ["Warn", "12:01:31", "Cache miss"],
  ["Info", "12:00:00", "Worker ready"],
];
export const LogExplorer = memo(function LogExplorer({
  rows = seed,
}: Readonly<{ rows?: string[][] }>) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const visible = rows.filter(
    ([type, ...fields]) =>
      (filter === "All" || filter === type) &&
      fields.join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Log Explorer</h2>
        <Input
          type="search"
          placeholder="Search…"
          aria-label="Search rows"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {["All", ...new Set(rows.map((x) => x[0]))].map((f) => (
            <Button
              key={f}
              variant={filter === f ? "secondary" : "ghost"}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>
        {visible.map(([type, name, detail]) => (
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t py-2 font-mono text-sm break-all"
            key={name + detail}
          >
            <span className="text-muted-foreground">{type}</span>
            <strong>{name}</strong>
            <span>{detail}</span>
          </div>
        ))}
        <output className="typography-caption">{visible.length} results</output>
      </div>
    </Card>
  );
});
