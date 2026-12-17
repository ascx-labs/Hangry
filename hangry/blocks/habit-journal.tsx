"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
const habits = ["Read", "Walk", "Practice"];
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const seed = [
  [true, true, false, true, false, false, false],
  [true, true, true, true, true, false, false],
  [false, true, true, false, true, false, false],
];
export const HabitJournal = memo(function HabitJournal() {
  const [entries, setEntries] = useState(seed);
  const reduced = useReducedMotion();
  function toggle(row: number, col: number) {
    const next = entries.map((values) => [...values]);
    next[row][col] = !next[row][col];
    setEntries(next);
  }
  const total = entries.flat().filter(Boolean).length;
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Habit Journal</h2>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <strong className="text-4xl tabular-nums">{total} / 21</strong>
          <span className="typography-caption">Weekly check-ins</span>
        </div>
        {habits.map((name, row) => (
          <div className="grid min-w-0 gap-3 border-t pt-4" key={name}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <strong>{name}</strong>
              <span className="typography-caption">{entries[row].filter(Boolean).length} days</span>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {days.map((day, col) => (
                <motion.button
                  key={day}
                  type="button"
                  aria-label={name + " " + day}
                  aria-pressed={entries[row][col]}
                  whileTap={reduced ? undefined : { scale: 0.94 }}
                  className="grid h-11 place-items-center rounded-lg bg-muted text-xs aria-pressed:bg-emerald-700 aria-pressed:text-white"
                  onClick={() => toggle(row, col)}
                >
                  {entries[row][col] ? <Check size={15} /> : day.slice(0, 2)}
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
});
