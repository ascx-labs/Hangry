"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Select } from "@/hangry/components/select";
const kinds = ["A", "TXT", "MX"];
const initial = [
  { kind: "A", value: "192.0.2.1", enabled: true },
  { kind: "TXT", value: "verification=demo", enabled: true },
];
export const DomainSettings = memo(function DomainSettings() {
  const [items, setItems] = useState(initial);
  const [message, setMessage] = useState("");
  const [value, setValue] = useState("");
  const [kind, setKind] = useState(kinds[0]);
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Domain Settings</h2>
        <form
          className="grid min-w-0 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!value.trim() || items.some((x) => x.value === value.trim() && x.kind === kind)) {
              setMessage("Enter a new value");
              return;
            }
            setItems([...items, { value: value.trim(), kind, enabled: true }]);
            setValue("");
            setMessage("Added locally");
          }}
        >
          <Select
            label="Type"
            options={kinds.map((value) => ({ value, label: value }))}
            value={kind}
            onValueChange={(v) => {
              if (v) setKind(v);
            }}
          />
          <Input
            required
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-label="Record value for example.com"
            placeholder="Value for example.com"
          />
          <Button type="submit">Add record</Button>
        </form>
        {items.map((x) => (
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t pt-3"
            key={x.kind + x.value}
          >
            <code className="min-w-0 break-all">
              {x.kind} · {x.value}
            </code>
            <Button
              variant="ghost"
              onClick={() => {
                setItems(items.filter((y) => y !== x));
                setMessage("Removed locally");
              }}
            >
              Remove
            </Button>
          </div>
        ))}
        <output className="typography-caption break-all">{message}</output>
      </div>
    </Card>
  );
});
