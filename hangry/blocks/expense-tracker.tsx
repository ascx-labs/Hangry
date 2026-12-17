"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Select } from "@/hangry/components/select";
import { X } from "lucide-react";
const categories = ["Tools", "Travel", "Other"];
const seed = [
  { id: "1", name: "Hosting", category: "Tools", cents: 1800 },
  { id: "2", name: "Train fare", category: "Travel", cents: 3250 },
];
export const ExpenseTracker = memo(function ExpenseTracker({
  initial = seed,
}: Readonly<{ initial?: typeof seed }>) {
  const [rows, setRows] = useState(initial);
  const [category, setCategory] = useState(categories[0]);
  const total = rows.reduce((a, b) => a + b.cents, 0);
  return (
    <Card className="max-w-xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Expenses</h2>
        <strong>${(total / 100).toFixed(2)}</strong>
      </header>
      <form
        className="grid gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          setRows([
            {
              name: String(data.get("name")),
              category,
              cents: Math.round(Number(data.get("amount")) * 100),
              id: crypto.randomUUID(),
            },
            ...rows,
          ]);
          e.currentTarget.reset();
        }}
      >
        <Input required name="name" placeholder="Description" aria-label="Description" />
        <Input
          required
          name="amount"
          inputMode="decimal"
          placeholder="Amount in USD"
          pattern="[0-9]+([.][0-9]{1,2})?"
          aria-label="Amount in USD"
        />
        <Select
          label="Category"
          value={category}
          options={categories.map((value) => ({ value, label: value }))}
          onValueChange={(v) => {
            if (v) setCategory(v);
          }}
        />
        <Button type="submit">Add expense</Button>
      </form>
      <div className="flex flex-wrap gap-3">
        {categories.map((c) => (
          <span className="typography-caption" key={c}>
            {c} · $
            {(rows.filter((r) => r.category === c).reduce((a, b) => a + b.cents, 0) / 100).toFixed(
              2,
            )}
          </span>
        ))}
      </div>
      {rows.map((r) => (
        <div
          key={r.id}
          className="flex flex-wrap items-center justify-between gap-3 text-sm wrap-anywhere"
        >
          {r.name} · ${(r.cents / 100).toFixed(2)}
          <Button
            variant="ghost"
            size="compact"
            aria-label={"Remove " + r.name}
            onClick={() => setRows(rows.filter((x) => x !== r))}
          >
            <X size={16} />
          </Button>
        </div>
      ))}
    </Card>
  );
});
