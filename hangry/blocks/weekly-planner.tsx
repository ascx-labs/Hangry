"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Checkbox } from "@/hangry/components/checkbox";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { X } from "lucide-react";
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const seed = ["Review brief", "Send mix", "Edit covers", "Record intro", "Share draft"].map(
  (text, i) => ({ id: text, text, day: Math.max(0, i - 1), done: i === 0 }),
);
export const WeeklyPlanner = memo(function WeeklyPlanner() {
  const [tasks, setTasks] = useState(seed);
  const [day, setDay] = useState(0);
  const [draft, setDraft] = useState("");
  const active = tasks.filter((t) => t.day === day);
  const reduced = useReducedMotion();
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Weekly Planner</h2>
        <div className="grid grid-cols-7 gap-1">
          {days.map((name, i) => (
            <button
              type="button"
              key={name}
              aria-label={name}
              aria-pressed={day === i}
              className="grid justify-items-center gap-2 rounded-lg py-3 text-xs aria-pressed:bg-foreground aria-pressed:text-background"
              onClick={() => setDay(i)}
            >
              {name.slice(0, 2)}
              <strong>{tasks.filter((t) => t.day === i && !t.done).length}</strong>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="typography-subsection-title">{days[day]}</h3>
          <output className="typography-caption">
            {active.filter((t) => t.done).length} / {active.length} complete
          </output>
        </div>
        {active.map((t) => (
          <motion.div
            key={t.id}
            layout={!reduced}
            className="flex flex-wrap items-center justify-between gap-3 border-b pb-2"
          >
            <label className="flex min-w-0 flex-1 items-center gap-2 text-sm">
              <Checkbox
                aria-label={t.text}
                checked={t.done}
                onChange={() => setTasks(tasks.map((x) => (x === t ? { ...x, done: !x.done } : x)))}
              />
              <span className={t.done ? "break-all line-through" : "break-all"}>{t.text}</span>
            </label>
            <Button
              size="icon"
              variant="ghost"
              aria-label={"Remove " + t.text}
              onClick={() => setTasks(tasks.filter((x) => x !== t))}
            >
              <X size={15} />
            </Button>
          </motion.div>
        ))}
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            setTasks([...tasks, { id: crypto.randomUUID(), day, done: false, text: draft.trim() }]);
            setDraft("");
          }}
        >
          <Input
            aria-label="New task"
            placeholder="New task"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <Button type="submit" disabled={!draft.trim()}>
            Add
          </Button>
        </form>
      </div>
    </Card>
  );
});
