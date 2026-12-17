"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Chrome, Safari, Firefox } from "@ridemountainpig/svgl-react";
const browsers = new Map([
  ["Chrome", <Chrome key="chrome" className="size-7" />],
  ["Safari", <Safari key="safari" className="size-7" />],
  ["Firefox", <Firefox key="firefox" className="size-7" />],
]);
const seed = [
  { id: "a", device: "Chrome · macOS", time: "Active now", current: true },
  { id: "b", device: "Safari · iPhone", time: "20 minutes ago", current: false },
  { id: "c", device: "Firefox · Linux", time: "2 days ago", current: false },
];
export const SessionManagement = memo(function SessionManagement({
  sessions = seed,
  onRevoke,
}: Readonly<{ sessions?: typeof seed; onRevoke?: (id: string) => Promise<void> }>) {
  const [rows, setRows] = useState(sessions);
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  return (
    <Card className="max-w-xl">
      <h2 className="typography-section-title">Active sessions</h2>
      {rows.map((r) => (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4"
          key={r.id}
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true">{browsers.get(r.device.split(" ")[0])}</span>
            <div>
              <strong className="text-sm">{r.device}</strong>
              <p className="typography-caption">{r.time}</p>
            </div>
          </div>
          {r.current ? (
            <span className="typography-caption">This device</span>
          ) : (
            <div className="flex gap-1">
              {confirm === r.id && (
                <Button
                  disabled={busy}
                  size="compact"
                  variant="ghost"
                  onClick={() => setConfirm("")}
                >
                  Cancel
                </Button>
              )}
              <Button
                disabled={busy}
                variant={confirm === r.id ? "destructive" : "secondary"}
                size="compact"
                onClick={async () => {
                  if (confirm !== r.id) {
                    setConfirm(r.id);
                    return;
                  }
                  setBusy(true);
                  try {
                    await onRevoke?.(r.id);
                    setRows(rows.filter((x) => x !== r));
                    setStatus(onRevoke ? "Session revoked." : "Removed from this preview only.");
                  } catch {
                    setStatus("Could not revoke session.");
                  } finally {
                    setBusy(false);
                    setConfirm("");
                  }
                }}
              >
                {confirm === r.id ? "Confirm" : "Sign out"}
              </Button>
            </div>
          )}
        </div>
      ))}
      <output className="typography-caption">{status}</output>
    </Card>
  );
});
