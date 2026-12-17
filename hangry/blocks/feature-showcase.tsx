"use client";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";

const steps = [
  {
    label: "Plan",
    title: "Start with a shared brief",
    text: "Agree on the audience, owner and launch date.",
    tasks: ["Define audience", "Assign owner", "Set milestones"],
  },
  {
    label: "Build",
    title: "Keep drafts together",
    text: "Review work in progress with your team.",
    tasks: ["Upload concepts", "Compare versions", "Resolve comments"],
  },
  {
    label: "Launch",
    title: "Publish with confidence",
    text: "Work through the final release checks.",
    tasks: ["Check links", "Send announcement", "Measure reach"],
  },
];
export const FeatureShowcase = memo(function FeatureShowcase({
  features = steps,
}: { features?: typeof steps } = {}) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const current = features[index] ?? features[0];
  if (!current) return null;
  return (
    <section className="grid w-full gap-6">
      <div className="flex flex-wrap gap-2">
        {features.map((f, i) => (
          <Button
            key={f.label}
            aria-pressed={current === f}
            variant={current === f ? "primary" : "secondary"}
            onClick={() => setIndex(i)}
          >
            {f.label}
          </Button>
        ))}
      </div>
      <motion.div
        key={current.label}
        initial={reduced ? false : { opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
        className="grid items-center gap-6 md:grid-cols-2"
      >
        <div aria-live="polite">
          <h2 className="typography-section-title">{current.title}</h2>
          <p className="typography-body mt-2">{current.text}</p>
        </div>
        <Card className="max-w-none">
          {current.tasks.map((t, i) => (
            <div key={t} className="flex items-center gap-3 text-sm">
              <span className="grid size-8 place-items-center rounded-full bg-muted font-mono">
                {i + 1}
              </span>
              {t}
            </div>
          ))}
        </Card>
      </motion.div>
    </section>
  );
});
