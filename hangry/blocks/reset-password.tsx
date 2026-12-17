"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { PasswordInput } from "@/hangry/components/password-input";
import { KeyRound } from "lucide-react";

export const ResetPassword = memo(function ResetPassword({
  onReset,
}: Readonly<{ onReset?: (password: string) => Promise<void> }>) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <Card>
      <KeyRound size={26} />
      <h2 className="typography-section-title">Choose a new password</h2>
      <form
        className="grid gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const data = new FormData(form);
          const password = String(data.get("password"));
          if (password !== data.get("confirm")) {
            setMessage("Passwords do not match.");
            return;
          }
          setBusy(true);
          try {
            await onReset?.(password);
            form.reset();
            setMessage(onReset ? "Password updated." : "Preview only. No password was changed.");
          } catch {
            setMessage("Could not reset your password.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <PasswordInput
          name="password"
          label="New password"
          autoComplete="new-password"
          required
          inputProps={{ minLength: 8, placeholder: "At least 8 characters" }}
        />
        <PasswordInput
          name="confirm"
          label="Confirm password"
          autoComplete="new-password"
          required
        />
        <Button type="submit" disabled={busy}>
          Reset password
        </Button>
        <output className="typography-caption">{message}</output>
      </form>
    </Card>
  );
});
