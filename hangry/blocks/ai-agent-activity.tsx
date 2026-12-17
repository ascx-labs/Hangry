"use client";
import { memo, useState, useEffect } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Progress } from "@/hangry/components/progress";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const seed = [
  { name: "Read brief", detail: "Loaded campaign goals from brief.md" },
  { name: "Search files", detail: "Matched 12 product screenshots" },
  { name: "Export draft", detail: "Saved the first draft to release.md" },
];
export const AIAgentActivity = memo(function AIAgentActivity({
  steps = seed,
}: Readonly<{ steps?: typeof seed }>) {
  const [count, setCount] = useState(steps.length);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (count >= steps.length) return;
    const timer = setTimeout(() => setCount((x) => x + 1), 650);
    return () => clearTimeout(timer);
  }, [count, steps.length]);
  function phase(i: number) {
    if (i < count) return "Done";
    return i === count ? "Running" : "Queued";
  }
  return (
    <Card className="max-w-xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Agent activity</h2>
        <Button
          size="compact"
          disabled={count < steps.length}
          variant="outline"
          onClick={() => setCount(reduced ? steps.length : 0)}
        >
          Replay
        </Button>
      </header>
      <Progress
        label={count === steps.length ? "Complete" : "Working"}
        value={(100 * count) / Math.max(1, steps.length)}
      />
      {steps.map((s, i) => (
        <motion.details
          key={s.name}
          animate={{ opacity: i <= count ? 1 : 0.55 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          className="rounded-xl bg-muted p-4"
        >
          <summary className="cursor-pointer text-sm font-medium">
            {s.name} · {phase(i)}
          </summary>
          <p className="mt-2 typography-body">{i < count ? s.detail : "Waiting for result"}</p>
        </motion.details>
      ))}
    </Card>
  );
});
