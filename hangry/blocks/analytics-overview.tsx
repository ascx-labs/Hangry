"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const seed = Array.from({ length: 60 }, (_, i) => ({
  day: i + 1,
  orders: 20 + ((i * 19) % 33),
  revenue: 400 + ((i * 137) % 771) + i * 9,
}));
export const AnalyticsOverview = memo(function AnalyticsOverview({
  series = seed,
}: Readonly<{ series?: typeof seed }>) {
  const [range, setRange] = useState(7);
  const [metric, setMetric] = useState<"orders" | "revenue">("revenue");
  const [day, setDay] = useState<number>();
  const reduced = useReducedMotion();
  const current = series.slice(-range),
    previous = series.slice(-2 * range, -range);
  const sum = (data: typeof seed) => data.reduce((a, b) => a + b[metric], 0);
  const peak = Math.max(1, ...current.map((d) => d[metric]));
  const total = sum(current),
    base = sum(previous);
  const prefix = metric === "revenue" ? "$" : "";
  return (
    <Card className="max-w-3xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Store analytics</h2>
        <div className="flex gap-1">
          {[7, 14, 30].map((n) => (
            <Button
              key={n}
              size="compact"
              aria-pressed={range === n}
              variant={range === n ? "primary" : "ghost"}
              onClick={() => {
                setRange(n);
                setDay(undefined);
              }}
            >
              {n}d
            </Button>
          ))}
        </div>
      </header>
      <div className="flex gap-2">
        {(["orders", "revenue"] as const).map((m) => (
          <Button
            key={m}
            size="compact"
            className="capitalize"
            variant={metric === m ? "secondary" : "ghost"}
            aria-pressed={metric === m}
            onClick={() => setMetric(m)}
          >
            {m}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <strong className="typography-section-title">
          {prefix}
          {total.toLocaleString("en-US")}
        </strong>
        <span className="typography-caption">
          {base
            ? Math.round((total / base - 1) * 100) + "% vs previous period"
            : "No previous period"}
        </span>
      </div>
      <div className="flex h-44 items-end gap-1">
        {current.map((d) => (
          <button
            key={d.day}
            type="button"
            onFocus={() => setDay(d.day)}
            onClick={() => setDay(d.day)}
            onPointerEnter={() => setDay(d.day)}
            className="flex h-full min-w-0 flex-1 items-end"
            aria-label={"Day " + d.day + " · " + d[metric]}
          >
            <motion.span
              initial={false}
              animate={{ height: (100 * d[metric]) / peak + "%" }}
              transition={{ duration: reduced ? 0 : 0.2 }}
              className={
                day === d.day ? "w-full rounded-t bg-foreground" : "w-full rounded-t bg-indigo-500"
              }
            />
          </button>
        ))}
      </div>
      <output className="typography-caption">
        {current
          .filter((d) => d.day === day || (!day && d === current.at(-1)))
          .map((d) => "Day " + d.day + " · " + prefix + d[metric])}
      </output>
    </Card>
  );
});
