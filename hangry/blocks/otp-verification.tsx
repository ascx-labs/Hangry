"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";
import { OTPInput } from "@/hangry/components/otp-input";

export const OTPVerification = memo(function OTPVerification({
  email = "alex@example.com",
  onVerify,
  onResend,
}: {
  email?: string;
  onVerify?: (code: string) => Promise<boolean>;
  onResend?: () => Promise<void>;
}) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [reset, setReset] = useState(0);
  async function verify() {
    const ok = onVerify ? await onVerify(code) : code === "123456";
    const success = onVerify ? "Verified." : "Demo code accepted.";
    setMessage(ok ? success : "Incorrect code. Try again.");
  }
  async function submit(resend: boolean) {
    setBusy(true);
    try {
      if (resend) {
        await onResend?.();
        setReset((x) => x + 1);
        setCode("");
        setMessage(onResend ? "Code sent." : "Demo code is 123456.");
      } else {
        await verify();
      }
    } catch {
      setMessage("Request failed. Try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Card className="mx-auto">
      <h2 className="typography-section-title">Check your inbox</h2>
      <p className="typography-body wrap-anywhere">
        {onVerify ? "Enter the code sent to " + email : "Try the demo code 123456."}
      </p>
      <form
        className="grid min-w-0 grid-cols-1 gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!busy && code.length === 6) void submit(false);
        }}
      >
        <OTPInput
          key={reset}
          label="Verification code"
          name="code"
          onValueChange={(v) => {
            setCode(v);
            setMessage("");
          }}
        />
        <Button type="submit" disabled={busy || code.length !== 6}>
          Verify code
        </Button>
        {(Boolean(onResend) || !onVerify) && (
          <Button disabled={busy} variant="ghost" onClick={() => submit(true)}>
            Resend code
          </Button>
        )}
        <output className="typography-caption">{message}</output>
      </form>
    </Card>
  );
});
