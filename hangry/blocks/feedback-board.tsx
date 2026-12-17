"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { ChevronUp } from "lucide-react";
const seed = [
  { title: "Export as PDF", votes: 48, voted: false },
  { title: "Custom themes", votes: 31, voted: false },
  { title: "Revision history", votes: 12, voted: false },
];
export const FeedbackBoard = memo(function FeedbackBoard({
  initial = seed,
  onChange,
}: Readonly<{ initial?: typeof seed; onChange?: (rows: typeof seed) => void }>) {
  const [rows, setRows] = useState(initial);
  const [search, setSearch] = useState("");
  function update(next: typeof seed) {
    setRows(next);
    onChange?.(next);
  }
  return (
    <Card className="max-w-xl">
      <h2 className="typography-section-title">Feature requests</h2>
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const title = String(new FormData(e.currentTarget).get("idea")).trim();
          if (!title || rows.some((r) => r.title === title)) return;
          update([...rows, { title, votes: 1, voted: true }]);
          e.currentTarget.reset();
          setSearch("");
        }}
      >
        <Input
          required
          name="idea"
          className="flex-1 basis-36"
          placeholder="Suggest a feature"
          aria-label="Idea"
        />
        <Button type="submit">Submit</Button>
      </form>
      <Input
        type="search"
        aria-label="Search ideas"
        placeholder="Filter ideas"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {rows
        .filter((r) => r.title.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => b.votes - a.votes)
        .map((r) => (
          <div
            key={r.title}
            className="flex flex-wrap items-center justify-between gap-3 text-sm wrap-anywhere"
          >
            {r.title}
            <Button
              aria-pressed={r.voted}
              aria-label={"Vote for " + r.title + " · " + r.votes}
              variant={r.voted ? "primary" : "secondary"}
              onClick={() =>
                update(
                  rows.map((x) =>
                    x === r ? { ...r, votes: r.votes + (r.voted ? -1 : 1), voted: !r.voted } : x,
                  ),
                )
              }
            >
              <ChevronUp size={15} />
              {r.votes}
            </Button>
          </div>
        ))}
    </Card>
  );
});
