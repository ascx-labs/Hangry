"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Select } from "@/hangry/components/select";
import { Users } from "lucide-react";

export const InviteMembers = memo(function InviteMembers({
  onInvite,
}: Readonly<{ onInvite?: (emails: string[], role: string) => Promise<void> }>) {
  const [role, setRole] = useState("Viewer");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  return (
    <Card className="max-w-lg">
      <Users size={28} />
      <h2 className="typography-section-title">Invite teammates</h2>
      <form
        className="grid gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const emails = Array.from(
            new Set(
              String(new FormData(form).get("emails"))
                .toLowerCase()
                .split(",")
                .map((s) => s.trim()),
            ),
          );
          setBusy(true);
          try {
            await onInvite?.(emails, role);
            setStatus(
              onInvite
                ? emails.length + " invitations sent."
                : "Preview only. No invitations sent.",
            );
            if (onInvite) form.reset();
          } catch {
            setStatus("Could not send invitations.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <Input
          type="email"
          multiple
          required
          name="emails"
          aria-label="Email addresses"
          placeholder="ada@example.com, jo@example.com"
        />
        <p className="typography-caption">Separate email addresses with commas.</p>
        <Select
          label="Access"
          options={["Viewer", "Editor", "Admin"].map((value) => ({ value, label: value }))}
          value={role}
          onValueChange={(v) => v && setRole(v)}
        />
        <Button type="submit" disabled={busy}>
          Send invitations
        </Button>
        <output className="typography-caption">{status}</output>
      </form>
    </Card>
  );
});
