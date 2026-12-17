"use client";
import { memo, useState } from "react";
import { NumberTicker } from "@/hangry/components/number-ticker";
import { Button } from "@/hangry/components/button";
export const NumberTickerDemo = memo(function NumberTickerDemo() {
  const [value, setValue] = useState(12840);
  return (
    <div className="grid justify-items-center gap-5">
      <NumberTicker value={value} prefix="$" />
      <Button variant="outline" onClick={() => setValue(value + 125)}>
        Add $125
      </Button>
    </div>
  );
});
