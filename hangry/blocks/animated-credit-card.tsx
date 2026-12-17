"use client";
import { memo, useId, useState } from "react";

import { Input } from "@/hangry/components/input";
import { InteractiveCreditCard } from "@/hangry/components/interactive-credit-card";

export const AnimatedCreditCard = memo(function AnimatedCreditCard({
  brand = "Studio",
}: Readonly<{ brand?: string }>) {
  const id = useId();
  const [holder, setHolder] = useState("Alex Morgan");
  const [digits, setDigits] = useState("4242");
  const [expiry, setExpiry] = useState("09/29");
  return (
    <div className="grid w-full max-w-sm grid-cols-1 gap-5">
      <InteractiveCreditCard holder={holder} lastFour={digits} expiry={expiry} brand={brand} />
      <p className="typography-caption">Tap to flip. Use sample details only.</p>
      <label htmlFor={id + "-0"} className="grid min-w-0 gap-3 text-sm">
        Display name
        <Input
          id={id + "-0"}
          autoComplete="off"
          maxLength={32}
          value={holder}
          onChange={(e) => setHolder(e.target.value)}
        />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label htmlFor={id + "-1"} className="grid min-w-0 gap-3 text-sm">
          Last four
          <Input
            id={id + "-1"}
            autoComplete="off"
            inputMode="numeric"
            maxLength={4}
            value={digits}
            onChange={(e) => setDigits(e.target.value.replace(/\D/g, ""))}
          />
        </label>
        <label htmlFor={id + "-2"} className="grid min-w-0 gap-3 text-sm">
          Expiry
          <Input
            id={id + "-2"}
            autoComplete="off"
            inputMode="numeric"
            placeholder="MM/YY"
            value={expiry}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, "").slice(0, 4);
              setExpiry(v.length > 2 ? v.slice(0, 2) + "/" + v.slice(2) : v);
            }}
          />
        </label>
      </div>
    </div>
  );
});
