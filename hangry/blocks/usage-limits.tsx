"use client";
import { memo, useId, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Switch } from "@/hangry/components/switch";
import { Progress } from "@/hangry/components/progress";
const seed = [
  { name: "Storage (GB)", used: 42, limit: 50 },
  { name: "Build minutes", used: 340, limit: 1000 },
  { name: "Team seats", used: 8, limit: 10 },
];
export const UsageLimits = memo(function UsageLimits({
  resources = seed,
}: Readonly<{ resources?: typeof seed }>) {
  const id = useId();
  const [high, setHigh] = useState(false);
  const visible = resources.filter((x) => !high || x.used >= x.limit * 0.8);
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Usage Limits</h2>
        <label htmlFor={id + "high"} className="flex flex-wrap items-center justify-between gap-3">
          Show only 80% and above
          <Switch id={id + "high"} checked={high} onChange={() => setHigh(!high)} />
        </label>
        {visible.map((x) => (
          <Progress
            className="py-3"
            key={x.name}
            label={x.name + " · " + x.used + " / " + x.limit}
            value={Math.min(100, Math.round((x.used / Math.max(1, x.limit)) * 100))}
          />
        ))}
        {!visible.length && <output>No resources match</output>}
      </div>
    </Card>
  );
});
