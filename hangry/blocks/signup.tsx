"use client";
import { memo, useId, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { PasswordInput } from "@/hangry/components/password-input";

export const Signup = memo(function Signup({
  onSignup,
  loginHref = "/blocks/login",
}: {
  onSignup?: (data: FormData) => Promise<void>;
  loginHref?: string;
}) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <Card className="mx-auto">
      <h2 className="typography-section-title">Create an account</h2>
      <form
        className="grid gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setBusy(true);
          try {
            await onSignup?.(data);
            setMessage(onSignup ? "Account created." : "Preview only. No account was created.");
          } catch {
            setMessage("Signup failed. Try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <label htmlFor={id + "-name"} className="grid gap-2 text-sm font-medium">
          Full name
          <Input id={id + "-name"} name="name" autoComplete="name" required />
        </label>
        <label htmlFor={id + "-email"} className="grid gap-2 text-sm font-medium">
          Email
          <Input id={id + "-email"} type="email" name="email" autoComplete="email" required />
        </label>
        <PasswordInput
          label="Password"
          name="password"
          required
          autoComplete="new-password"
          inputProps={{ minLength: 8, placeholder: "At least 8 characters" }}
        />
        <Button type="submit" disabled={busy}>
          {busy ? "Creating…" : "Create account"}
        </Button>
        {Boolean(message) && <output className="typography-caption">{message}</output>}
      </form>
      <p className="typography-body">
        Already registered?{" "}
        <a className="font-medium text-foreground underline" href={loginHref}>
          Sign in
        </a>
      </p>
    </Card>
  );
});
