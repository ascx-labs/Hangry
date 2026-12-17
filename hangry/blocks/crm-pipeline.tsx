"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { ArrowLeft } from "lucide-react";
const seed = [
  { name: "Atlas", owner: "Mo", amount: 4500, stage: 0 },
  { name: "Clarity", owner: "Jo", amount: 2400, stage: 0 },
  { name: "Olive", owner: "Ari", amount: 12800, stage: 1 },
  { name: "Forma", owner: "Sam", amount: 8400, stage: 2 },
];
function money(list: typeof seed) {
  return "$" + list.reduce((sum, d) => sum + d.amount, 0).toLocaleString("en-US");
}
export const CRMPipeline = memo(function CRMPipeline({
  deals = seed,
  onChange,
}: Readonly<{ deals?: typeof seed; onChange?: (value: typeof seed) => void }>) {
  const [rows, setRows] = useState(deals);
  const reduced = useReducedMotion();
  function move(name: string, stage: number) {
    const next = rows.map((d) => (d.name === name ? { ...d, stage } : d));
    setRows(next);
    onChange?.(next);
  }
  return (
    <section className="@container grid w-full gap-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Sales pipeline</h2>
        <output className="typography-caption">{money(rows)} total</output>
      </header>
      <div className="grid gap-3 @2xl:grid-cols-3">
        {["Discovery", "Proposal", "Won"].map((stage, i) => {
          const list = rows.filter((d) => d.stage === i);
          return (
            <section
              key={stage}
              aria-label={stage}
              className="min-h-44 rounded-xl bg-muted/50 p-3"
              onDragOverCapture={(e) => e.preventDefault()}
              onDropCapture={(e) => {
                e.preventDefault();
                move(e.dataTransfer.getData("application/x-deal"), i);
              }}
            >
              <header className="flex flex-wrap items-center justify-between gap-3 mb-3 text-sm font-semibold">
                {stage}
                <span className="typography-caption">{money(list)}</span>
              </header>
              {list.map((d) => (
                <div
                  key={d.name}
                  draggable
                  onDragStartCapture={(e) => e.dataTransfer.setData("application/x-deal", d.name)}
                >
                  <motion.div
                    className="mb-3 cursor-grab"
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card size="sm">
                      <strong>{d.name}</strong>
                      <p className="typography-caption">
                        {d.owner} · {money([d])}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <Button
                          variant="ghost"
                          size="compact"
                          aria-label={"Move back " + d.name}
                          disabled={i === 0}
                          onClick={() => move(d.name, i - 1)}
                        >
                          <ArrowLeft size={16} />
                        </Button>
                        <Button
                          variant="secondary"
                          size="compact"
                          disabled={i === 2}
                          onClick={() => move(d.name, i + 1)}
                        >
                          Advance
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                </div>
              ))}
            </section>
          );
        })}
      </div>
    </section>
  );
});
