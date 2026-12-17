"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Mail } from "lucide-react";

export const Waitlist = memo(function Waitlist({
  title = "Get early access",
  onJoin,
}: Readonly<{ title?: string; onJoin?: (email: string) => Promise<void> }>) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <Card className="max-w-lg">
      <Mail size={28} />
      <h2 className="typography-section-title">{title}</h2>
      <p className="typography-body">Join the list for the next round of studio invitations.</p>
      <form
        className="grid min-w-0 gap-3"
        onSubmit={async (e) => {
          e.preventDefault();
          const email = String(new FormData(e.currentTarget).get("email"));
          setBusy(true);
          try {
            await onJoin?.(email);
            setStatus(onJoin ? "You’re on the list." : "Preview only. No address was saved.");
          } catch {
            setStatus("Could not join. Try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <Input
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          autoComplete="email"
          aria-label="Email"
        />
        <Button type="submit" disabled={busy}>
          {busy ? "Joining…" : "Join waitlist"}
        </Button>
        <output className="typography-caption">{status}</output>
      </form>
    </Card>
  );
});
