"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
import { Select } from "@/hangry/components/select";

export const Checkout = memo(function Checkout({
  subtotal = 62,
  onCheckout,
}: Readonly<{ subtotal?: number; onCheckout?: (details: FormData) => Promise<void> }>) {
  const [shipping, setShipping] = useState("Standard");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <Card className="max-w-lg">
      <h2 className="typography-section-title">Checkout</h2>
      <form
        className="grid min-w-0 gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          data.set("shipping", shipping);
          setBusy(true);
          try {
            await onCheckout?.(data);
            setStatus(
              onCheckout ? "Order submitted." : "Demo complete. No order or payment was made.",
            );
          } catch {
            setStatus("Could not submit your order.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <Input
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="Email"
          aria-label="Email"
        />
        <Textarea
          name="address"
          autoComplete="street-address"
          required
          placeholder="Delivery address"
          aria-label="Delivery address"
        />
        <Select
          label="Delivery"
          value={shipping}
          onValueChange={(v) => v && setShipping(v)}
          options={[
            { value: "Standard", label: "Standard · Free" },
            { value: "Express", label: "Express · $8" },
          ]}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span>Total</span>
          <output className="font-semibold">
            ${(subtotal + (shipping === "Express" ? 8 : 0)).toFixed(2)}
          </output>
        </div>
        <Button type="submit" disabled={busy}>
          {onCheckout ? "Continue to payment" : "Preview checkout"}
        </Button>
        <output className="typography-caption">{status}</output>
      </form>
    </Card>
  );
});
