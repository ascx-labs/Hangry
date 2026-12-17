"use client";
import { memo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Checkbox } from "@/hangry/components/checkbox";
import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";

export const HeroSplit = memo(function HeroSplit({
  title = "A clearer view of your next release.",
  description = "Track work from the first draft to launch. Try checking off a task in the release plan.",
  href = "/blocks/dashboard",
  tasks = ["Review the brief", "Approve artwork", "Schedule launch"],
}: { title?: string; description?: string; href?: string; tasks?: string[] } = {}) {
  const [done, setDone] = useState<string[]>(() => tasks.slice(0, 1));
  const count = tasks.filter((t) => done.includes(t)).length;
  return (
    <section className="@container w-full">
      <div className="grid items-center gap-8 py-10 @2xl:grid-cols-2">
        <div className="grid justify-items-start gap-5">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          <p className="typography-body">{description}</p>
          <Button href={href}>
            Open dashboard <ArrowRight size={16} />
          </Button>
        </div>
        <Card className="max-w-none">
          <h2 className="typography-section-title">Release plan</h2>
          <output className="typography-caption">
            {count} of {tasks.length} complete
          </output>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-emerald-500"
              style={{ width: (100 * count) / Math.max(1, tasks.length) + "%" }}
            />
          </div>
          <div>
            {tasks.map((t) => (
              <label
                key={t}
                className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-border text-sm last:border-0 has-checked:text-muted-foreground has-checked:line-through"
              >
                <Checkbox
                  checked={done.includes(t)}
                  onChange={() =>
                    setDone((d) => (d.includes(t) ? d.filter((x) => x !== t) : [...d, t]))
                  }
                />
                {t}
              </label>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
});
