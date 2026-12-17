"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Checkbox } from "@/hangry/components/checkbox";

export const TransferList = memo(function TransferList({
  items = ["Design", "Engineering", "Finance", "Marketing"],
  initial = ["Design"],
  onChange,
}: Readonly<{ items?: string[]; initial?: string[]; onChange?: (items: string[]) => void }>) {
  const [chosen, setChosen] = useState(initial);
  const [checked, setChecked] = useState<string[]>([]);
  function move(add: boolean) {
    const next = items.filter((x) => (checked.includes(x) ? add : chosen.includes(x)));
    setChosen(next);
    setChecked([]);
    onChange?.(next);
  }
  return (
    <div className="@container w-full max-w-xl">
      <div className="grid gap-3 @sm:grid-cols-2">
        {[false, true].map((side) => {
          const rows = items.filter((x) => chosen.includes(x) === side);
          return (
            <Card key={String(side)} size="sm">
              <h3 className="typography-subsection-title">{side ? "Selected" : "Available"}</h3>
              <div className="min-h-24">
                {rows.map((x) => (
                  <label key={x} className="flex min-h-10 items-center gap-3 text-sm">
                    <Checkbox
                      checked={checked.includes(x)}
                      onChange={(e) =>
                        setChecked(
                          e.target.checked ? [...checked, x] : checked.filter((v) => v !== x),
                        )
                      }
                    />
                    {x}
                  </label>
                ))}
              </div>
              <Button
                variant="secondary"
                disabled={!rows.some((x) => checked.includes(x))}
                onClick={() => move(!side)}
              >
                {side ? "Remove" : "Add"}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
});
