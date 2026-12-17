"use client";
import { memo, useId, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import { Building2 } from "lucide-react";

export const WorkspaceCreation = memo(function WorkspaceCreation({
  domain = "studio.example",
  onCreate,
}: Readonly<{ domain?: string; onCreate?: (slug: string, isPrivate: boolean) => Promise<void> }>) {
  const id = useId();
  const [name, setName] = useState("Studio North");
  const [hidden, setHidden] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return (
    <Card className="max-w-lg">
      <Building2 size={28} />
      <h2 className="typography-section-title">Create a workspace</h2>
      <form
        className="grid gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          try {
            await onCreate?.(slug, hidden);
            setStatus(
              onCreate ? "Workspace created." : "Preview only. Workspace details are valid.",
            );
          } catch {
            setStatus("Could not create workspace.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <Input
          aria-label="Workspace name"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setStatus("");
          }}
        />
        <p className="typography-caption wrap-anywhere">
          {domain}/{slug}
        </p>
        <label
          htmlFor={id + "-0"}
          className="flex flex-wrap items-center justify-between gap-3 text-sm"
        >
          Private workspace
          <Switch id={id + "-0"} checked={hidden} onChange={(e) => setHidden(e.target.checked)} />
        </label>
        <Button type="submit" disabled={busy || !slug}>
          Create workspace
        </Button>
        <output>{status}</output>
      </form>
    </Card>
  );
});
