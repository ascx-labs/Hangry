"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import { Select } from "@/hangry/components/select";
const kinds = ["order.created", "user.joined"];
const initial = [{ kind: kinds[0], value: "https://example.com/orders", enabled: true }];
export const WebhookManager = memo(function WebhookManager({
  onTest,
}: Readonly<{ onTest?: (url: string, event: string) => void }>) {
  const [items, setItems] = useState(initial);
  const [message, setMessage] = useState("");
  const [value, setValue] = useState("");
  const [kind, setKind] = useState(kinds[0]);
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Webhook Manager</h2>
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
            type="url"
            pattern="https://.+"
            aria-label="HTTPS endpoint"
            placeholder="https://example.com/events"
          />
          <Button type="submit">Add endpoint</Button>
        </form>
        {items.map((x) => (
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t pt-3"
            key={x.kind + x.value}
          >
            <code className="min-w-0 break-all">
              {x.kind} · {x.value}
            </code>
            <Switch
              aria-label={"Enable " + x.value}
              checked={x.enabled}
              onChange={() =>
                setItems(items.map((y) => (y === x ? { ...y, enabled: !y.enabled } : y)))
              }
            />
            <Button
              variant="outline"
              disabled={!x.enabled}
              onClick={() => {
                onTest?.(x.value, x.kind);
                setMessage("Test triggered for " + x.value);
              }}
            >
              Test
            </Button>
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
