"use client";
import { memo, useRef, useState } from "react";

import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Pencil, Check, X } from "lucide-react";

export const EditableText = memo(function EditableText({
  initial = "Spring collection",
  onSave,
}: Readonly<{ initial?: string; onSave?: (value: string) => void }>) {
  const [value, setValue] = useState(initial);
  const [editing, setEditing] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  function close() {
    setEditing(false);
    requestAnimationFrame(() => trigger.current?.focus());
  }
  if (!editing)
    return (
      <Button
        ref={trigger}
        variant="ghost"
        className="max-w-full"
        onClick={() => {
          setEditing(true);
          requestAnimationFrame(() => input.current?.select());
        }}
      >
        <span className="truncate">{value || "Add title"}</span>
        <Pencil size={15} />
      </Button>
    );
  return (
    <form
      className="flex w-full max-w-md gap-1"
      onSubmit={(e) => {
        e.preventDefault();
        const next = input.current?.value.trim();
        if (next) {
          setValue(next);
          onSave?.(next);
          close();
        }
      }}
    >
      <Input
        ref={input}
        aria-label="Edit text"
        required
        defaultValue={value}
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
      />
      <Button type="submit" size="icon" aria-label="Save">
        <Check size={18} />
      </Button>
      <Button size="icon" variant="ghost" onClick={close} aria-label="Cancel">
        <X size={18} />
      </Button>
    </form>
  );
});
