"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
const seed = [
  { name: "Free", price: 0 },
  { name: "Pro", price: 24 },
  { name: "Studio", price: 59 },
];
export const SubscriptionManagement = memo(function SubscriptionManagement({
  current = "Pro",
  plans = seed,
  onConfirm,
}: Readonly<{
  current?: string;
  plans?: typeof seed;
  onConfirm?: (plan: string) => Promise<void>;
}>) {
  const [active, setActive] = useState(current);
  const [draft, setDraft] = useState(current);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  return (
    <Card className="max-w-xl">
      <h2 className="typography-section-title">Subscription</h2>
      <p className="typography-body">Current plan · {active}</p>
      {plans.map((p) => (
        <button
          key={p.name}
          type="button"
          disabled={busy}
          aria-pressed={draft === p.name}
          onClick={() => {
            setDraft(p.name);
            setStatus("");
          }}
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4 text-sm aria-pressed:border-primary aria-pressed:bg-muted"
        >
          <strong>{p.name}</strong>${p.price} / month
        </button>
      ))}
      <Button
        disabled={active === draft || busy}
        onClick={async () => {
          setBusy(true);
          try {
            await onConfirm?.(draft);
            setActive(draft);
            setStatus(onConfirm ? "Plan updated" : "Demo plan updated. No charge was made.");
          } catch {
            setStatus("Unable to change plans.");
          } finally {
            setBusy(false);
          }
        }}
      >
        Confirm plan
      </Button>
      <output className="typography-caption">{status}</output>
    </Card>
  );
});
