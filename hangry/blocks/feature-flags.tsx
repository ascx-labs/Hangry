"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Switch } from "@/hangry/components/switch";
import { Slider } from "@/hangry/components/slider";
const seed = ["New checkout", "Fast search", "Team inbox"].map((name, i) => ({
  name,
  enabled: i !== 1,
  percent: 25 * (i + 1),
}));
export const FeatureFlags = memo(function FeatureFlags({
  initial = seed,
  onUpdate,
}: Readonly<{ initial?: typeof seed; onUpdate?: (flag: (typeof seed)[number]) => void }>) {
  const [flags, setFlags] = useState(initial);
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Feature Flags</h2>
        {flags.map((x) => {
          function update(patch: Partial<typeof x>) {
            const next = { ...x, ...patch };
            setFlags(flags.map((y) => (x === y ? next : y)));
            onUpdate?.(next);
          }
          return (
            <section className="grid min-w-0 gap-3 border-t py-3" key={x.name}>
              <label className="flex flex-wrap items-center justify-between gap-3 font-medium">
                {x.name}
                <Switch checked={x.enabled} onChange={() => update({ enabled: !x.enabled })} />
              </label>
              {x.enabled ? (
                <Slider
                  label={"Audience · " + x.percent + "%"}
                  min={0}
                  max={100}
                  value={x.percent}
                  onValueChange={(v) => update({ percent: v })}
                />
              ) : (
                <span className="typography-caption">Disabled</span>
              )}
            </section>
          );
        })}
      </div>
    </Card>
  );
});
