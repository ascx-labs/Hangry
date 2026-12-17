"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const metrics = [
  { name: "Steps", goal: 8000 },
  { name: "Minutes", goal: 45 },
  { name: "Km", goal: 6 },
];
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const week = [
  [4800, 30, 3.7],
  [7600, 40, 5.5],
  [3500, 20, 2.5],
  [8600, 51, 6.1],
  [7140, 37, 5.4],
  [9400, 60, 7.2],
  [5100, 28, 4.2],
];
export const ActivityDashboard = memo(function ActivityDashboard() {
  const [day, setDay] = useState(4);
  const [metric, setMetric] = useState(0);
  const reduced = useReducedMotion();
  const active = metrics[metric];
  const ratio = week[day][metric] / active.goal;
  return (
    <Card className="@container w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Activity Dashboard</h2>
        <div className="grid items-center gap-5 @lg:grid-cols-2">
          <div className="relative mx-auto grid size-48 place-items-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                strokeWidth="7"
                stroke="currentColor"
                opacity=".08"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                strokeWidth="7"
                strokeLinecap="round"
                className="text-lime-600 dark:text-lime-400"
                stroke="currentColor"
                animate={{ pathLength: Math.min(1, ratio) }}
                transition={{ duration: reduced ? 0 : 0.3 }}
              />
            </svg>
            <div className="grid text-center">
              <strong className="text-3xl">{Math.round(ratio * 100)}%</strong>
              <span className="typography-caption">{days[day]}</span>
            </div>
          </div>
          <div className="grid min-w-0 gap-3">
            {metrics.map((m, i) => (
              <button
                type="button"
                key={m.name}
                aria-pressed={i === metric}
                onClick={() => setMetric(i)}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl p-3 text-sm aria-pressed:bg-muted"
              >
                {m.name}
                <strong>
                  {week[day][i]} / {m.goal}
                </strong>
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2 border-t pt-4">
          {days.map((d, i) => (
            <button
              key={d}
              type="button"
              className="grid justify-items-center gap-2 text-xs"
              aria-label={d + " · " + week[i][metric] + " " + active.name}
              aria-pressed={day === i}
              onClick={() => setDay(i)}
            >
              <span className="flex h-20 w-full items-end rounded-lg bg-muted">
                <motion.span
                  className={
                    "w-full rounded-lg " + (day === i ? "bg-lime-500" : "bg-foreground/40")
                  }
                  animate={{ height: Math.min(100, (week[i][metric] / active.goal) * 80) + "%" }}
                  transition={{ duration: reduced ? 0 : 0.2 }}
                />
              </span>
              {d.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
});
