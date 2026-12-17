"use client";
import { memo, useState } from "react";

import { DatePicker } from "@/hangry/components/date-picker";

export const DateRangePicker = memo(function DateRangePicker({
  start = "2027-04-10",
  end = "2027-04-16",
  onChange,
}: Readonly<{ start?: string; end?: string; onChange?: (from: string, to: string) => void }>) {
  const [from, setFrom] = useState(start);
  const [to, setTo] = useState(end);
  function update(a: string, b: string) {
    setFrom(a);
    setTo(b);
    if (a && b && a <= b) onChange?.(a, b);
  }
  return (
    <div className="@container w-full max-w-lg">
      <div className="grid min-w-0 grid-cols-1 gap-3 @sm:grid-cols-2">
        <DatePicker
          name="start"
          label="From"
          defaultValue={start}
          max={to || undefined}
          onChange={(e) => update(e.currentTarget.value, to)}
        />
        <DatePicker
          name="end"
          label="Until"
          defaultValue={end}
          min={from || undefined}
          onChange={(e) => update(from, e.currentTarget.value)}
        />
      </div>
      <output className="typography-caption mt-3 block">
        {from && to && from <= to
          ? Math.round((Date.parse(to) - Date.parse(from)) / 86400000) + 1 + " days inclusive"
          : "Choose a valid range"}
      </output>
    </div>
  );
});
