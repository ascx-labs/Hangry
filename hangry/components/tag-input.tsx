"use client";

import { memo, useId, useRef, useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { Button } from "./button";
import { Input } from "./input";

type TagInputProps = Readonly<{
  label: string;
  name: string;
  value: readonly string[];
  onValueChange: (tags: string[]) => void;
  disabled?: boolean;
}>;

export const TagInput = memo(function TagInput({
  label,
  name,
  value,
  onValueChange,
  disabled,
}: TagInputProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");

  function add() {
    const tag = draft.trim();
    if (!tag) return;
    if (value.some((item) => item.toLowerCase() === tag.toLowerCase())) {
      setMessage(`${tag} is already in the list.`);
    } else {
      onValueChange([...value, tag]);
      setMessage(`Added ${tag}.`);
      setDraft("");
    }
    input.current?.focus();
  }

  function remove(tag: string) {
    onValueChange(value.filter((item) => item !== tag));
    setMessage(`Removed ${tag}.`);
    input.current?.focus();
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter" && draft.length > 0) {
      event.preventDefault();
      add();
    }
  }

  return (
    <div className="grid w-full min-w-0 gap-3">
      <label htmlFor={id} className="typography-label">
        {label}
      </label>
      <div className="flex gap-2">
        <Input
          id={id}
          ref={input}
          value={draft}
          disabled={disabled}
          placeholder="Add a tag"
          onChange={(event) => {
            setDraft(event.currentTarget.value);
            setMessage("");
          }}
          onKeyDown={handleKey}
        />
        <Button disabled={disabled || !draft.trim()} onClick={add}>
          Add
        </Button>
      </div>
      {value.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label={label}>
          {value.map((tag) => (
            <li
              key={tag}
              className="flex max-w-full items-center gap-1 rounded-lg bg-muted pl-3 text-sm"
            >
              <input type="hidden" name={name} value={tag} disabled={disabled} />
              <span className="min-w-0 wrap-anywhere">{tag}</span>
              <Button
                size="compact"
                variant="ghost"
                className="shrink-0 px-2!"
                disabled={disabled}
                aria-label={`Remove ${tag}`}
                onClick={() => remove(tag)}
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
      <output className="typography-caption wrap-anywhere">{message}</output>
    </div>
  );
});
