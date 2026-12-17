"use client";
import { memo, useId, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Switch } from "@/hangry/components/switch";
import { Avatar } from "@/hangry/components/avatar";

export const AccountSettings = memo(function AccountSettings({
  name = "Alex Morgan",
  email = "alex@example.com",
  onSave,
}: {
  name?: string;
  email?: string;
  onSave?: (data: FormData) => Promise<void>;
}) {
  const id = useId();
  const [status, setStatus] = useState("");
  const [photo, setPhoto] = useState("");
  const busy = status === "Saving…";
  return (
    <Card className="mx-auto max-w-lg">
      <h2 className="typography-section-title">Account settings</h2>
      <form
        className="grid gap-5"
        onChange={() => {
          if (!busy) setStatus("");
        }}
        onSubmit={async (e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setStatus("Saving…");
          try {
            await onSave?.(data);
            setStatus(onSave ? "Changes saved" : "Preview only. Changes stay on this page.");
          } catch {
            setStatus("Could not save. Try again.");
          }
        }}
      >
        <div className="flex items-center gap-3">
          <Avatar key={photo} src={photo} name={name} size={52} className="rounded-full" />
          <label className="relative cursor-pointer rounded-lg border border-input px-3 py-2 text-sm font-medium focus-within:ring-2">
            Change photo
            <input
              className="sr-only"
              type="file"
              name="photo"
              accept="image/jpeg,image/png,image/webp"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => setPhoto(String(reader.result));
                reader.readAsDataURL(file);
              }}
            />
          </label>
        </div>
        <label htmlFor={id + "-name"} className="grid gap-2 text-sm font-medium">
          Display name
          <Input id={id + "-name"} name="name" autoComplete="name" required defaultValue={name} />
        </label>
        <label htmlFor={id + "-email"} className="grid gap-2 text-sm font-medium">
          Email
          <Input
            id={id + "-email"}
            type="email"
            name="email"
            required
            autoComplete="email"
            defaultValue={email}
          />
        </label>
        <label htmlFor={id + "-weekly"} className="flex items-center justify-between gap-2 text-sm">
          Weekly activity report
          <Switch id={id + "-weekly"} name="weekly" defaultChecked />
        </label>
        <Button type="submit" disabled={busy}>
          Save changes
        </Button>
        {Boolean(status) && <output className="typography-caption">{status}</output>}
      </form>
    </Card>
  );
});
