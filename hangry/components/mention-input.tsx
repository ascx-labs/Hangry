"use client";
import { memo, useRef, useState, useId } from "react";

import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";

export const MentionInput = memo(function MentionInput({
  names = ["ada", "alex", "jordan", "mira"],
  onChange,
}: Readonly<{ names?: string[]; onChange?: (value: string) => void }>) {
  const [text, setText] = useState("");
  const [cursor, setCursor] = useState(0);
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const query = /(?:^|\s)@([\w-]*)$/.exec(text.slice(0, cursor))?.[1];
  const matches =
    query === undefined ? [] : names.filter((n) => n.toLowerCase().startsWith(query.toLowerCase()));
  function update(v: string, pos: number) {
    setText(v);
    setCursor(pos);
    setIndex(0);
    onChange?.(v);
  }
  function insert(n: string) {
    const start = text.lastIndexOf("@", cursor - 1);
    const pos = start + n.length + 2;
    update(text.slice(0, start) + "@" + n + " " + text.slice(cursor), pos);
    requestAnimationFrame(() => {
      input.current?.focus();
      input.current?.setSelectionRange(pos, pos);
    });
  }
  return (
    <div className="w-full max-w-md">
      <Textarea
        ref={input}
        aria-label="Message"
        placeholder="Type @ to mention someone"
        value={text}
        aria-controls={matches.length ? id : undefined}
        aria-activedescendant={matches[index] ? id + index : undefined}
        onChange={(e) => update(e.target.value, e.target.selectionStart)}
        onClick={(e) => setCursor(e.currentTarget.selectionStart)}
        onKeyDown={(e) => {
          if (!matches.length || e.nativeEvent.isComposing) return;
          if (e.key === "Escape") setCursor(0);
          if (e.key === "Enter" && matches[index]) {
            e.preventDefault();
            insert(matches[index]);
          }
          if (["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            setIndex((index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length);
          }
        }}
      />
      {matches.length > 0 && (
        <div id={id} className="mt-2 grid rounded-xl border border-border bg-card p-1">
          {matches.map((n, i) => (
            <Button
              key={n}
              id={id + i}
              variant={i === index ? "secondary" : "ghost"}
              className="justify-start!"
              onClick={() => insert(n)}
            >
              @{n}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
});
