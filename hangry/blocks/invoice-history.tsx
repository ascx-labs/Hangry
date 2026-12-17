"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Download } from "lucide-react";
const seed = ["May", "April", "March"].map((month, i) => ({
  id: "INV-" + (1042 - i),
  product: "Studio Pro",
  date: month + " 1, 2026",
  amount: 24,
}));
export const InvoiceHistory = memo(function InvoiceHistory({
  invoices = seed,
}: Readonly<{ invoices?: typeof seed }>) {
  const [q, setQ] = useState("");
  const rows = invoices.filter((i) => i.id.toLowerCase().includes(q.toLowerCase()));
  return (
    <Card className="max-w-2xl">
      <h2 className="typography-section-title">Invoice history</h2>
      <Input
        type="search"
        value={q}
        aria-label="Find invoice"
        placeholder="Invoice reference"
        onChange={(e) => setQ(e.target.value)}
      />
      {rows.map((i) => (
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3"
          key={i.id}
        >
          <div>
            <strong className="text-sm">{i.id}</strong>
            <p className="typography-caption">
              {i.date} · {i.product}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm">${i.amount.toFixed(2)}</span>
            <Button
              href={
                "data:text/plain;charset=utf-8," +
                encodeURIComponent(
                  [i.id, i.product, i.date, "Paid USD " + i.amount.toFixed(2)].join("\n"),
                )
              }
              download={i.id + ".txt"}
              variant="secondary"
              size="icon"
              aria-label={"Download " + i.id}
            >
              <Download size={16} />
            </Button>
          </div>
        </div>
      ))}
      {!rows.length && <output>No invoices found</output>}
    </Card>
  );
});
