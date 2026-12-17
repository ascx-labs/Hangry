"use client";
import { memo, useMemo, useState, useSyncExternalStore } from "react";

import { RichTextEditor } from "@/hangry/components/rich-text-editor";
const subscribe = () => () => {};
function words(s: string) {
  return s.trim() ? s.trim().split(/\s+/).length : 0;
}
export const DocumentEditor = memo(function DocumentEditor({
  storageKey = "studio-draft",
  title = "Project brief",
}: Readonly<{ storageKey?: string; title?: string }>) {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  if (!ready) return <output>Loading draft…</output>;
  return <Draft key={storageKey} storageKey={storageKey} title={title} />;
});
const Draft = memo(function Draft({
  storageKey,
  title,
}: Readonly<{ storageKey: string; title: string }>) {
  const draft = useMemo(() => {
    try {
      return localStorage.getItem(storageKey) ?? "";
    } catch {
      return null;
    }
  }, [storageKey]);
  const [count, setCount] = useState(() => words(draft ?? ""));
  const [status, setStatus] = useState(draft === null ? "Storage unavailable" : "Local draft");
  return (
    <section className="grid w-full max-w-2xl gap-4">
      <h2 className="typography-section-title">{title}</h2>

      <RichTextEditor
        key={storageKey}
        initial={draft ?? ""}
        onChange={(_, text) => {
          setCount(words(text));
          try {
            localStorage.setItem(storageKey, text);
            setStatus("Text saved on this device");
          } catch {
            setStatus("Unable to save");
          }
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 typography-caption">
        <output>{count} words</output>
        <output>{status}</output>
      </div>
    </section>
  );
});
