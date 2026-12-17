"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { DataTable } from "@/hangry/components/data-table";
const seed = [
  {
    name: "Customers",
    columns: ["Name", "Plan"],
    rows: ["Mira", "Jon", "Lila", "Evan"].map((Name, i) => ({
      id: String(i),
      Name,
      Plan: i % 2 ? "Free" : "Pro",
    })),
  },
  {
    name: "Orders",
    columns: ["Order", "Total"],
    rows: [89, 44, 20].map((Total, i) => ({ id: String(i), Order: "#" + (124 + i), Total })),
  },
];
export const DatabaseExplorer = memo(function DatabaseExplorer({
  tables = seed,
}: Readonly<{
  tables?: {
    name: string;
    columns: string[];
    rows: (Record<string, string | number> & { id: string })[];
  }[];
}>) {
  const [table, setTable] = useState(0);
  const current = tables[table];
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Database Explorer</h2>
        <div className="flex flex-wrap gap-2">
          {tables.map((t, i) => (
            <Button
              key={t.name}
              variant={i === table ? "secondary" : "ghost"}
              aria-pressed={i === table}
              onClick={() => setTable(i)}
            >
              {t.name} · {t.rows.length}
            </Button>
          ))}
        </div>
        {current ? (
          <DataTable
            key={current.name}
            label={current.name}
            columns={current.columns}
            rows={current.rows}
          />
        ) : null}
      </div>
    </Card>
  );
});
