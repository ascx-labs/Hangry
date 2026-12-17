"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { CreditCard, Trash2 } from "lucide-react";
const seed = [
  { id: "a", brand: "Visa", lastFour: "4242", expires: "08/29" },
  { id: "b", brand: "Mastercard", lastFour: "0023", expires: "10/30" },
];
export const PaymentMethods = memo(function PaymentMethods({
  methods = seed,
  onChange,
}: Readonly<{ methods?: typeof seed; onChange?: (methods: typeof seed) => void }>) {
  const [rows, setRows] = useState(methods);
  function update(next: typeof seed) {
    setRows(next);
    onChange?.(next);
  }
  return (
    <Card className="max-w-xl">
      <h2 className="typography-section-title">Payment methods</h2>
      {rows.map((m) => (
        <div
          key={m.id}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4"
        >
          <div className="flex items-center gap-3">
            <CreditCard size={20} />
            <div>
              <strong className="text-sm">
                {m.brand} · {m.lastFour}
              </strong>
              <p className="typography-caption">Expires {m.expires}</p>
            </div>
          </div>
          {rows[0] === m ? (
            <span className="rounded-full bg-muted px-3 py-1 text-xs">Default</span>
          ) : (
            <div className="flex flex-wrap gap-1">
              <Button
                variant="outline"
                size="compact"
                onClick={() => update([m, ...rows.filter((x) => x !== m)])}
              >
                Set default
              </Button>
              <Button
                size="compact"
                variant="ghost"
                aria-label={"Remove " + m.lastFour}
                onClick={() => update(rows.filter((x) => x !== m))}
              >
                <Trash2 size={16} />
              </Button>
            </div>
          )}
        </div>
      ))}
      {!rows.length && <output>No saved methods</output>}
    </Card>
  );
});
