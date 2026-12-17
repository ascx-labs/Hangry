"use client";
import { memo, useState } from "react";
import { AISidebar } from "@/hangry/blocks/ai-sidebar";
import { AIChat } from "@/hangry/blocks/ai-chat";
import { AIComparison } from "@/hangry/blocks/ai-comparison";
import { Button } from "@/hangry/components/button";

export const AIWorkspace = memo(function AIWorkspace({
  title = "Studio assistant",
}: Readonly<{ title?: string }>) {
  const [ids, setIds] = useState(["notes"]);
  const [current, setCurrent] = useState("notes");
  const [compare, setCompare] = useState(false);
  return (
    <section className="@container grid w-full gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="typography-page-title">{title}</h1>
        <Button variant="secondary" aria-pressed={compare} onClick={() => setCompare(!compare)}>
          {compare ? "Back to chat" : "Compare models"}
        </Button>
      </header>
      <div className="grid items-start gap-4 @2xl:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
        <AISidebar
          onOpen={(id) => {
            setIds((list) => (list.includes(id) ? list : [...list, id]));
            setCurrent(id);
            setCompare(false);
          }}
        />
        <div className="min-w-0">
          {ids.map((id) => (
            <div hidden={compare || current !== id} key={id}>
              <AIChat />
            </div>
          ))}
          {Boolean(compare) && <AIComparison />}
        </div>
      </div>
    </section>
  );
});
