"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { GitHubDark, Slack, Figma, Linear } from "@ridemountainpig/svgl-react";
const marks = new Map([
  ["GitHub", <GitHubDark key="github" className="size-7 invert dark:invert-0" />],
  ["Slack", <Slack key="slack" className="size-7" />],
  ["Linear", <Linear key="linear" className="size-7" />],
  ["Figma", <Figma key="figma" className="size-7" />],
]);
const seed = [
  { name: "GitHub", use: "Source control", enabled: true },
  { name: "Linear", use: "Issue tracking", enabled: false },
  { name: "Slack", use: "Team alerts", enabled: true },
  { name: "Figma", use: "Design files", enabled: false },
];
export const IntegrationHub = memo(function IntegrationHub({
  services = seed,
  onToggle,
}: Readonly<{
  services?: typeof seed;
  onToggle?: (name: string, enabled: boolean) => Promise<void>;
}>) {
  const [rows, setRows] = useState(services);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  return (
    <Card className="max-w-2xl">
      <h2 className="typography-section-title">Integrations</h2>
      <Input
        type="search"
        aria-label="Search integrations"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Find a service"
      />
      {rows
        .filter((r) => r.name.toLowerCase().includes(q.toLowerCase()))
        .map((r) => (
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4"
            key={r.name}
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true">{marks.get(r.name)}</span>
              <div>
                <strong>{r.name}</strong>
                <p className="typography-caption">{r.use}</p>
              </div>
            </div>
            <Button
              disabled={busy}
              variant={r.enabled ? "secondary" : "primary"}
              onClick={async () => {
                setBusy(true);
                try {
                  await onToggle?.(r.name, !r.enabled);
                  setRows(rows.map((x) => (x === r ? { ...x, enabled: !x.enabled } : x)));
                  setStatus(onToggle ? "Updated" : "Preview only. No service was contacted.");
                } catch {
                  setStatus("Connection failed.");
                } finally {
                  setBusy(false);
                }
              }}
            >
              {r.enabled ? "Disconnect" : "Connect"}
            </Button>
          </div>
        ))}
      <output className="typography-caption">{status}</output>
    </Card>
  );
});
