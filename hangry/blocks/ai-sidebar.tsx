"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { MessageCircle, Plus } from "lucide-react";
const seed = [
  { id: "notes", title: "Release notes", folder: "Today" },
  { id: "plan", title: "Plan a city break", folder: "Today" },
  { id: "brand", title: "Brand directions", folder: "Studio" },
  { id: "copy", title: "Homepage copy", folder: "Studio" },
];
export const AISidebar = memo(function AISidebar({
  threads = seed,
  onOpen,
}: Readonly<{ threads?: typeof seed; onOpen?: (id: string) => void }>) {
  const [rows, setRows] = useState(threads);
  const [active, setActive] = useState(threads[0]?.id);
  const [q, setQ] = useState("");
  const visible = rows.filter((r) => r.title.toLowerCase().includes(q.toLowerCase()));
  function select(id: string) {
    setActive(id);
    onOpen?.(id);
  }
  return (
    <Card className="max-w-xs">
      <Button
        onClick={() => {
          const id = crypto.randomUUID();
          setRows([{ id, title: "New chat " + (rows.length + 1), folder: "Today" }, ...rows]);
          setQ("");
          select(id);
        }}
      >
        <Plus size={16} />
        New chat
      </Button>
      <Input
        type="search"
        aria-label="Search chats"
        placeholder="Search chats"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <nav aria-label="Conversation history" className="max-h-80 overflow-auto">
        {Array.from(new Set(visible.map((r) => r.folder))).map((folder) => (
          <details open key={folder} className="mb-4">
            <summary className="typography-caption mb-2 cursor-pointer">{folder}</summary>
            {visible
              .filter((r) => r.folder === folder)
              .map((r) => (
                <Button
                  key={r.id}
                  aria-pressed={active === r.id}
                  variant={active === r.id ? "secondary" : "ghost"}
                  className="w-full justify-start! px-2!"
                  onClick={() => select(r.id)}
                >
                  <MessageCircle size={15} />
                  <span className="truncate">{r.title}</span>
                </Button>
              ))}
          </details>
        ))}
        {!visible.length && <output>No conversations</output>}
      </nav>
    </Card>
  );
});
