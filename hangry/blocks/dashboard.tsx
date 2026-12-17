"use client";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";

const visits = [124, 148, 109, 203, 248, 177, 215, 260, 243, 214, 320, 198, 245, 362];
export const Dashboard = memo(function Dashboard({
  daily = visits,
  activity = [
    "Mira published Launch notes",
    "Alex invited a new editor",
    "Jo exported the weekly report",
  ],
}: {
  daily?: number[];
  activity?: string[];
}) {
  const [period, setPeriod] = useState(7);
  const reduced = useReducedMotion();
  const data = daily.slice(-period);
  const bars = data.map((v, i) => ({ day: data.length - i, v }));
  const peak = Math.max(1, ...data);
  const total = data.reduce((a, b) => a + b, 0);
  return (
    <section className="@container grid w-full gap-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Site overview</h2>
        <div className="flex gap-1">
          {[7, 14].map((n) => (
            <Button
              key={n}
              size="compact"
              variant={period === n ? "primary" : "secondary"}
              aria-pressed={period === n}
              onClick={() => setPeriod(n)}
            >
              {n} days
            </Button>
          ))}
        </div>
      </header>
      <div className="grid gap-4 @2xl:grid-cols-5">
        <Card className="max-w-none @2xl:col-span-3">
          <div>
            <p className="typography-caption">Total visits</p>
            <output className="typography-section-title tabular-nums">
              {total.toLocaleString("en-US")}
            </output>
          </div>
          <ol aria-label="Daily visits, oldest first" className="flex h-40 items-end gap-1">
            {bars.map(({ day, v }) => (
              <motion.li
                key={day}
                className="flex-1 rounded-t-md bg-indigo-500 last:bg-foreground"
                initial={false}
                animate={{ height: (100 * v) / peak + "%" }}
                transition={{ duration: reduced ? 0 : 0.25 }}
                title={String(v)}
              >
                <span className="sr-only">
                  Day {data.length - day + 1}, {v} visits
                </span>
              </motion.li>
            ))}
          </ol>
          <p className="typography-caption">
            Daily average · {Math.round(total / Math.max(1, data.length))}
          </p>
        </Card>
        <Card className="max-w-none @2xl:col-span-2">
          <h3 className="typography-subsection-title">Recent activity</h3>
          <ul>
            {activity.map((a) => (
              <li key={a} className="border-b border-border py-3 text-sm last:border-0">
                {a}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  );
});
