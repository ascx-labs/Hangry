"use client";
import { memo, useState } from "react";

import { Select } from "@/hangry/components/select";
const options = Array.from({ length: 60 }, (_, i) => {
  const value = String(i).padStart(2, "0");
  return { value, label: value };
});
export const TimePicker = memo(function TimePicker({
  label = "Start time",
  initial = "09:30",
  name = "time",
  onChange,
}: Readonly<{
  label?: string;
  initial?: string;
  name?: string;
  onChange?: (value: string) => void;
}>) {
  const [value, setValue] = useState(initial);
  const [hour, minute] = value.split(":");
  function select(time: string) {
    setValue(time);
    onChange?.(time);
  }
  return (
    <fieldset className="w-full max-w-xs">
      <legend className="mb-3 text-sm font-semibold">{label}</legend>
      <input type="hidden" name={name} value={value} />
      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Hour"
          options={options.slice(0, 24)}
          value={hour}
          onValueChange={(v) => {
            if (v) select(v + ":" + minute);
          }}
        />
        <Select
          label="Minute"
          options={options}
          value={minute}
          onValueChange={(v) => {
            if (v) select(hour + ":" + v);
          }}
        />
      </div>
    </fieldset>
  );
});
