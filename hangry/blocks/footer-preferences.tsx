"use client";
import { memo, useState, useId } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import { SiteWordmark } from "./site-wordmark.shared";
import { SlidersHorizontal } from "lucide-react";
const empty = { analytics: false, personalization: false };
const options = ["analytics", "personalization"] as const;
export const PreferenceFooter = memo(function PreferenceFooter({
  brand = "Hangry UI",
  initial = empty,
  onSave,
}: Readonly<{ brand?: string; initial?: typeof empty; onSave?: (value: typeof empty) => void }>) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const id = useId();
  function save(value: typeof empty) {
    onSave?.(value);
    setSaved(value);
    setOpen(false);
    setMessage(onSave ? "Preferences updated" : "Preview settings saved for this session.");
  }
  return (
    <footer className="grid min-w-0 gap-3 w-full border-t py-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <Button
          variant="outline"
          aria-expanded={open}
          onClick={() => {
            setDraft(saved);
            setOpen(!open);
            setMessage("");
          }}
        >
          Privacy settings
          <SlidersHorizontal size={16} />
        </Button>
      </div>
      {open ? (
        <Card className="max-w-none">
          <div className="grid min-w-0 gap-3">
            <h2 className="typography-section-title">Privacy settings</h2>
            <p className="typography-body">
              Essential storage stays on. Choose which optional features to allow.
            </p>
            {options.map((key) => (
              <label
                key={key}
                className="flex flex-wrap items-center justify-between gap-3 capitalize"
                htmlFor={id + key}
              >
                {key}
                <Switch
                  id={id + key}
                  checked={draft[key]}
                  onChange={() => setDraft({ ...draft, [key]: !draft[key] })}
                />
              </label>
            ))}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button variant="secondary" onClick={() => save(empty)}>
                Reject optional
              </Button>
              <Button onClick={() => save(draft)}>Save preferences</Button>
            </div>
          </div>
        </Card>
      ) : null}
      <output className="typography-caption">{message}</output>
    </footer>
  );
});
