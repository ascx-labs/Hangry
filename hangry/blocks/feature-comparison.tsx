"use client";
import { memo, useState, useId } from "react";
import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
  TableBody,
  TableCell,
} from "@/hangry/components/table";
import { Card } from "@/hangry/components/card";
import { Switch } from "@/hangry/components/switch";
const seed = [
  { name: "Editors", a: "2", b: "Unlimited" },
  { name: "Storage", a: "5 GB", b: "100 GB" },
  { name: "Comments", a: "Included", b: "Included" },
  { name: "Brand kit", a: "Basic", b: "Advanced" },
  { name: "Support", a: "Email", b: "Priority" },
];
export const FeatureComparison = memo(function FeatureComparison({
  features = seed,
  left = "Starter",
  right = "Studio",
}: Readonly<{ features?: typeof seed; left?: string; right?: string }>) {
  const [different, setDifferent] = useState(false);
  const id = useId();
  return (
    <Card className="max-w-3xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Compare features</h2>
        <label htmlFor={id} className="flex items-center gap-2 text-sm">
          <Switch id={id} checked={different} onChange={(e) => setDifferent(e.target.checked)} />
          Differences only
        </label>
      </header>
      <div className="overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Feature</TableHead>
              <TableHead>{left}</TableHead>
              <TableHead>{right}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {features
              .filter((f) => !different || f.a !== f.b)
              .map((f) => (
                <TableRow key={f.name}>
                  <TableCell>{f.name}</TableCell>
                  <TableCell>{f.a}</TableCell>
                  <TableCell>{f.b}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
});
