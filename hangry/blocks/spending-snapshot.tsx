"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Eye, EyeOff } from "lucide-react";
const categories = [
  { name: "Rent", amount: [1180, 1180], color: "bg-sky-500" },
  { name: "Groceries", amount: [380, 560], color: "bg-lime-500" },
  { name: "Travel", amount: [290, 130], color: "bg-violet-500" },
  { name: "Leisure", amount: [150, 220], color: "bg-amber-500" },
];
export const SpendingSnapshot = memo(function SpendingSnapshot() {
  const [month, setMonth] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const total = categories.reduce((sum, x) => sum + x.amount[month], 0);
  const money = (n: number) => (hidden ? "••••" : "$" + n.toLocaleString("en-US"));
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Spending Snapshot</h2>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {["May", "June"].map((label, i) => (
              <Button
                variant={month === i ? "secondary" : "ghost"}
                size="compact"
                aria-pressed={month === i}
                key={label}
                onClick={() => setMonth(i)}
              >
                {label}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label={hidden ? "Show amounts" : "Hide amounts"}
            onClick={() => setHidden(!hidden)}
          >
            {hidden ? <Eye size={17} /> : <EyeOff size={17} />}
          </Button>
        </div>
        <output className="text-4xl font-semibold tabular-nums">{money(total)}</output>
        <div className="flex h-8 gap-1 overflow-hidden rounded-lg" aria-hidden>
          {categories.map((cat) => (
            <motion.span
              key={cat.name}
              animate={{ width: (cat.amount[month] / total) * 100 + "%" }}
              transition={{ duration: reduced ? 0 : 0.24 }}
              className={cat.color}
            />
          ))}
        </div>
        {categories.map((cat, i) => (
          <button
            key={cat.name}
            type="button"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl p-3 text-sm aria-pressed:bg-muted"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <span className="inline-flex items-center gap-2">
              <span className={["size-3 rounded-full", cat.color].join(" ")} />
              {cat.name}
            </span>
            <strong>{money(cat.amount[month])}</strong>
          </button>
        ))}
        <output className="typography-caption">
          {categories[selected].name} ·{" "}
          {Math.round((categories[selected].amount[month] / total) * 100)}% of spending
        </output>
      </div>
    </Card>
  );
});
