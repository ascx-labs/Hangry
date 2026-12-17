"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
const pages = new Map([
  ["Home", "Browse your local workspace."],
  ["Library", "Reading list · Design systems, layout and type"],
  ["Notes", "Draft a new color palette for the launch."],
]);
export const BrowserWorkspace = memo(function BrowserWorkspace() {
  const [tabs, setTabs] = useState([
    { id: "a", name: "Home" },
    { id: "b", name: "Library" },
  ]);
  const [active, setActive] = useState(0);
  const [saved, setSaved] = useState(["Notes"]);
  const page = tabs[active].name;
  function visit(name: string) {
    setTabs(tabs.map((t, i) => (i === active ? { ...t, name } : t)));
  }
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Browser Workspace</h2>
        <div className="flex flex-wrap gap-1">
          {tabs.map((t, i) => (
            <Button
              key={t.id}
              variant={i === active ? "secondary" : "ghost"}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {t.name}
            </Button>
          ))}
          <Button
            aria-label="New tab"
            onClick={() => {
              setTabs([...tabs, { id: crypto.randomUUID(), name: "Home" }]);
              setActive(tabs.length);
            }}
          >
            +
          </Button>
          <Button
            variant="outline"
            disabled={tabs.length === 1}
            onClick={() => {
              setTabs(tabs.filter((_, i) => i !== active));
              setActive(Math.max(0, active - 1));
            }}
          >
            Close
          </Button>
        </div>
        <form
          key={active + page}
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            visit(
              String(new FormData(e.currentTarget).get("address")).replace("local://", "").trim() ||
                "Home",
            );
          }}
        >
          <Input aria-label="Local address" name="address" defaultValue={"local://" + page} />
          <Button type="submit">Go</Button>
        </form>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="outline"
            onClick={() =>
              setSaved(saved.includes(page) ? saved.filter((x) => x !== page) : [...saved, page])
            }
          >
            {saved.includes(page) ? "Unsave" : "Bookmark"}
          </Button>
          {saved.map((s) => (
            <Button key={s} variant="ghost" onClick={() => visit(s)}>
              {s}
            </Button>
          ))}
        </div>
        <article className="grid min-w-0 gap-3 rounded-xl bg-muted p-5">
          <h3 className="typography-subsection-title break-all">{page}</h3>
          <p className="typography-body">{pages.get(page) ?? "Local page unavailable"}</p>
          {Array.from(pages.keys())
            .filter((x) => x !== page)
            .map((x) => (
              <Button key={x} variant="outline" onClick={() => visit(x)}>
                {x}
              </Button>
            ))}
        </article>
      </div>
    </Card>
  );
});
