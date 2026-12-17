"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Mail } from "lucide-react";

export const ForgotPassword = memo(function ForgotPassword({
  onRequest,
  loginHref = "/blocks/login",
}: Readonly<{ onRequest?: (email: string) => Promise<void>; loginHref?: string }>) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <Card>
      <Mail size={26} />
      <h2 className="typography-section-title">Forgot your password?</h2>
      <p className="typography-body">Enter the address you use to sign in.</p>
      <form
        className="grid gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const email = String(new FormData(e.currentTarget).get("email"));
          setBusy(true);
          try {
            await onRequest?.(email);
            setMessage(
              onRequest
                ? "If an account matches, check your inbox."
                : "Demo only. No email was sent.",
            );
          } catch {
            setMessage("Request unavailable. Please try later.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <Input
          name="email"
          autoComplete="email"
          type="email"
          placeholder="you@example.com"
          aria-label="Email"
          required
        />
        <Button type="submit" disabled={busy}>
          Send reset link
        </Button>
        <output className="typography-caption">{message}</output>
      </form>
      <Button variant="ghost" href={loginHref}>
        Back to sign in
      </Button>
    </Card>
  );
});
