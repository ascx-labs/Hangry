"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";

export const ShortcutRecorder = memo(function ShortcutRecorder({
  initial = "Ctrl + K",
  onChange,
}: Readonly<{ initial?: string; onChange?: (keys: string) => void }>) {
  const [value, setValue] = useState(initial);
  const [record, setRecord] = useState(false);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        aria-pressed={record}
        onBlur={() => setRecord(false)}
        onClick={() => setRecord(!record)}
        onKeyDown={(e) => {
          if (!record || e.key === "Tab") return;
          e.preventDefault();
          e.stopPropagation();
          if (e.key === "Escape") {
            setRecord(false);
            return;
          }
          if (["Control", "Meta", "Alt", "Shift"].includes(e.key)) return;
          const keys = [
            e.metaKey && "⌘",
            e.ctrlKey && "Ctrl",
            e.altKey && "Alt",
            e.shiftKey && "Shift",
            e.key === " " ? "Space" : e.key.toUpperCase(),
          ]
            .filter(Boolean)
            .join(" + ");
          setValue(keys);
          onChange?.(keys);
          setRecord(false);
        }}
      >
        {record ? "Press keys…" : "Record shortcut"}
      </Button>
      <output className="rounded-lg border border-border bg-card px-3 py-2 font-mono text-sm">
        {value}
      </output>
    </div>
  );
});
