"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
const seed = [
  {
    env: "Production",
    hash: "a4f721",
    title: "Publish release notes",
    ok: true,
    log: "Build completed in 26s\n142 routes generated\nDeployment ready",
  },
  {
    env: "Preview",
    hash: "ac51ee",
    title: "Update dashboard layout",
    ok: false,
    log: "Type check failed in chart.tsx\nMissing required prop: series",
  },
  {
    env: "Preview",
    hash: "b331af",
    title: "Fix mobile navigation",
    ok: true,
    log: "Checks passed\nPreview ready",
  },
];
export const DeploymentStatus = memo(function DeploymentStatus({
  deployments = seed,
}: Readonly<{ deployments?: typeof seed }>) {
  const [env, setEnv] = useState("All");
  return (
    <Card className="max-w-2xl">
      <h2 className="typography-section-title">Deployments</h2>
      <div className="flex flex-wrap gap-2">
        {["All", ...new Set(deployments.map((d) => d.env))].map((e) => (
          <Button
            size="compact"
            variant={env === e ? "primary" : "secondary"}
            aria-pressed={env === e}
            key={e}
            onClick={() => setEnv(e)}
          >
            {e}
          </Button>
        ))}
      </div>
      {deployments
        .filter((d) => env === "All" || env === d.env)
        .map((d) => (
          <details key={d.hash} className="border-t border-border pt-3">
            <summary className="cursor-pointer text-sm font-medium">
              <span
                className={d.ok ? "text-emerald-600 dark:text-emerald-400" : "text-destructive"}
              >
                {d.ok ? "Ready" : "Failed"}
              </span>{" "}
              · {d.env} · <code>{d.hash}</code>
              <span className="block py-2 text-muted-foreground">{d.title}</span>
            </summary>
            <pre className="overflow-auto rounded-xl bg-muted p-4 text-xs/6">{d.log}</pre>
          </details>
        ))}
    </Card>
  );
});
