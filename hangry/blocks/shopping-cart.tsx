"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Drawer } from "@/hangry/components/drawer";
import { ShoppingBag } from "lucide-react";
const seed = [
  { name: "Night bloom · A3", qty: 1, price: 38 },
  { name: "Ember · A4", qty: 1, price: 24 },
];
export const ShoppingCart = memo(function ShoppingCart({
  initial = seed,
  checkoutHref = "/blocks/checkout",
  onChange,
}: Readonly<{
  initial?: typeof seed;
  checkoutHref?: string;
  onChange?: (items: typeof seed) => void;
}>) {
  const [items, setItems] = useState(initial);
  const total = items.reduce((a, b) => a + b.price * b.qty, 0);
  function adjust(name: string, delta: number) {
    const next = items
      .map((i) => (i.name === name ? { ...i, qty: i.qty + delta } : i))
      .filter((i) => i.qty > 0);
    setItems(next);
    onChange?.(next);
  }
  return (
    <div className="grid justify-items-center gap-4">
      <ShoppingBag size={40} />
      <Drawer
        label={"View bag · " + items.reduce((a, b) => a + b.qty, 0)}
        title="Your bag"
        description={items.length ? "Review your items before checkout." : "Your bag is empty."}
      >
        {items.map((i) => (
          <div
            key={i.name}
            className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-3"
          >
            <div>
              <strong>{i.name}</strong>
              <p className="typography-caption">${(i.price * i.qty).toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                size="compact"
                variant="secondary"
                aria-label={"Decrease " + i.name}
                onClick={() => adjust(i.name, -1)}
              >
                −
              </Button>
              {i.qty}
              <Button
                size="compact"
                variant="secondary"
                aria-label={"Increase " + i.name}
                onClick={() => adjust(i.name, 1)}
              >
                +
              </Button>
            </div>
          </div>
        ))}
        {items.length > 0 ? (
          <Button href={checkoutHref}>Checkout · ${total.toFixed(2)}</Button>
        ) : (
          <Button
            onClick={() => {
              setItems(initial);
              onChange?.(initial);
            }}
          >
            Restore items
          </Button>
        )}
      </Drawer>
    </div>
  );
});
