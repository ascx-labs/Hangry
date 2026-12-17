"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { OTPInput } from "@/hangry/components/otp-input";
import { ShieldCheck } from "lucide-react";

export const TwoFactorAuth = memo(function TwoFactorAuth({
  onVerify,
}: Readonly<{ onVerify?: (value: string, backup: boolean) => Promise<boolean> }>) {
  const [backup, setBackup] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  return (
    <Card>
      <ShieldCheck size={26} />
      <h2 className="typography-section-title">Two-factor verification</h2>
      <p className="typography-body">
        {backup
          ? "Enter a backup code."
          : "Open your authenticator app and enter the current code."}
      </p>
      <form
        className="grid min-w-0 grid-cols-1 gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!code.trim() || busy) return;
          setBusy(true);
          try {
            if (!onVerify) {
              setResult("Demo only. No verification was performed.");
              return;
            }
            const ok = await onVerify(code, backup);
            setResult(ok ? "Verified." : "Code not accepted.");
          } catch {
            setResult("Verification failed. Try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        {backup ? (
          <Input
            required
            autoComplete="one-time-code"
            aria-label="Backup code"
            placeholder="Backup code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        ) : (
          <OTPInput label="Authenticator code" name="otp" onValueChange={setCode} />
        )}
        <Button type="submit" disabled={busy || (!backup && code.length !== 6)}>
          Verify
        </Button>
        <Button
          variant="ghost"
          disabled={busy}
          onClick={() => {
            setBackup(!backup);
            setCode("");
            setResult("");
          }}
        >
          {backup ? "Use authenticator" : "Use backup code"}
        </Button>
        <output className="typography-caption">{result}</output>
      </form>
    </Card>
  );
});
