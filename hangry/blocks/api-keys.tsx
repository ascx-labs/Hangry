"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { CopyButton } from "@/hangry/components/copy-button";
const seed = [{ label: "Local development", token: "demo_sample_42af" }];
export const APIKeys = memo(function APIKeys({
  initial = seed,
}: Readonly<{ initial?: typeof seed }>) {
  const [keys, setKeys] = useState(initial);
  const [visible, setVisible] = useState("");
  const [confirm, setConfirm] = useState("");
  return (
    <Card className="max-w-2xl">
      <h2 className="typography-section-title">API keys</h2>
      <p className="typography-body">Demo tokens only. These keys cannot access any service.</p>
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const label = String(new FormData(e.currentTarget).get("label")).trim();
          if (!label) return;
          const token = "demo_" + crypto.randomUUID();
          setKeys([{ label, token }, ...keys]);
          setVisible(token);
          e.currentTarget.reset();
        }}
      >
        <Input
          name="label"
          required
          aria-label="Key name"
          placeholder="Key name"
          className="min-w-0 flex-1 basis-32"
        />
        <Button type="submit">Create key</Button>
      </form>
      {keys.map(({ label, token }) => (
        <div key={token} className="grid min-w-0 gap-3 border-t border-border pt-4">
          <strong className="text-sm wrap-anywhere">{label}</strong>
          <code className="text-xs wrap-anywhere">
            {visible === token ? token : "demo_••••••••" + token.slice(-4)}
          </code>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => setVisible(visible === token ? "" : token)}>
              {visible === token ? "Hide" : "Reveal"}
            </Button>
            <CopyButton text={token} />
            {confirm === token ? (
              <>
                <Button
                  variant="destructive"
                  onClick={() => {
                    setKeys(keys.filter((k) => k.token !== token));
                    setConfirm("");
                    setVisible("");
                  }}
                >
                  Confirm
                </Button>
                <Button variant="ghost" onClick={() => setConfirm("")}>
                  Cancel
                </Button>
              </>
            ) : (
              <Button variant="ghost" onClick={() => setConfirm(token)}>
                Revoke
              </Button>
            )}
          </div>
        </div>
      ))}
    </Card>
  );
});
