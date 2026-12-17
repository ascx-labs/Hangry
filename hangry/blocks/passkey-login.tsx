"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Fingerprint } from "lucide-react";

export const PasskeyLogin = memo(function PasskeyLogin({
  onSignIn,
  emailHref = "/blocks/login",
}: Readonly<{ onSignIn?: () => Promise<void>; emailHref?: string }>) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  return (
    <Card className="items-center text-center">
      <span className="rounded-2xl bg-muted p-5">
        <Fingerprint size={42} />
      </span>
      <h2 className="typography-section-title">Sign in with a passkey</h2>
      <p className="typography-body">Use your device’s screen lock, fingerprint or security key.</p>
      <Button
        className="w-full"
        disabled={busy}
        onClick={async () => {
          if (!onSignIn) {
            setStatus("Preview only. Connect a sign-in provider to continue.");
            return;
          }
          setBusy(true);
          try {
            await onSignIn();
            setStatus("Signed in.");
          } catch {
            setStatus("Sign-in was cancelled or unavailable.");
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy ? "Waiting for device…" : "Use passkey"}
      </Button>
      <Button variant="ghost" href={emailHref}>
        Continue with email
      </Button>
      <output className="typography-caption">{status}</output>
    </Card>
  );
});
