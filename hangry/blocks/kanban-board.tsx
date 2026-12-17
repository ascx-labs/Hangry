"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Avatar } from "@/hangry/components/avatar";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Grip, ArrowLeft, ArrowRight } from "lucide-react";
type Task = { id: string; title: string; owner: string; priority: string; stage: number };
const columns = ["Backlog", "In progress", "Complete"];
const seed = [
  { id: "brief", title: "Review launch copy", owner: "Sam Li", priority: "High", stage: 0 },
  { id: "assets", title: "Export social cards", owner: "Rui Bell", priority: "Medium", stage: 0 },
  { id: "mobile", title: "Test mobile layouts", owner: "Ari Chen", priority: "High", stage: 1 },
  { id: "invite", title: "Invite reviewers", owner: "Jo Park", priority: "Low", stage: 2 },
];
export const KanbanBoard = memo(function KanbanBoard({
  initial = seed,
  onChange,
}: Readonly<{ initial?: Task[]; onChange?: (tasks: Task[]) => void }>) {
  const [tasks, setTasks] = useState(initial);
  const reduced = useReducedMotion();
  function move(id: string, stage: number) {
    if (stage < 0 || stage > 2) return;
    const next = tasks.map((t) => (t.id === id ? { ...t, stage } : t));
    setTasks(next);
    onChange?.(next);
  }
  return (
    <section className="@container w-full">
      <h2 className="mb-5 typography-section-title">Launch board</h2>
      <div className="grid gap-4 @2xl:grid-cols-3">
        {columns.map((name, i) => (
          <section
            key={name}
            aria-label={name}
            className="min-h-52 rounded-2xl bg-muted/50 p-3"
            onDragOverCapture={(e) => e.preventDefault()}
            onDropCapture={(e) => {
              e.preventDefault();
              move(e.dataTransfer.getData("application/x-task"), i);
            }}
          >
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold">
              <span
                className={
                  [
                    "size-2 rounded-full bg-amber-500",
                    "size-2 rounded-full bg-indigo-500",
                    "size-2 rounded-full bg-emerald-500",
                  ][i]
                }
              />
              {name}{" "}
              <span className="ml-auto text-muted-foreground">
                {tasks.filter((t) => t.stage === i).length}
              </span>
            </h3>
            {tasks
              .filter((t) => t.stage === i)
              .map((t) => (
                <div
                  key={t.id}
                  draggable
                  onDragStartCapture={(e) => e.dataTransfer.setData("application/x-task", t.id)}
                >
                  <motion.div
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-3 cursor-grab"
                  >
                    <Card size="sm" className="max-w-none">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="typography-caption">{t.priority}</span>
                        <Grip size={16} />
                      </div>
                      <strong className="text-sm">{t.title}</strong>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <Avatar name={t.owner} size={32} className="rounded-full" />
                        <div>
                          <Button
                            size="compact"
                            variant="ghost"
                            disabled={!i}
                            aria-label={"Move " + t.title + " back"}
                            onClick={() => move(t.id, i - 1)}
                          >
                            <ArrowLeft size={15} />
                          </Button>
                          <Button
                            size="compact"
                            variant="ghost"
                            disabled={i === 2}
                            aria-label={"Advance " + t.title}
                            onClick={() => move(t.id, i + 1)}
                          >
                            <ArrowRight size={15} />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </div>
              ))}
          </section>
        ))}
      </div>
    </section>
  );
});
