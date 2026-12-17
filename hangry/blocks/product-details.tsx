"use client";
import Image from "next/image";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
const prints = [
  { label: "A4", price: 24 },
  { label: "A3", price: 38 },
  { label: "A2", price: 56 },
];
export const ProductDetails = memo(function ProductDetails({
  title = "Night bloom",
  image = "/1.webp",
  sizes = prints,
  onAdd,
}: Readonly<{
  title?: string;
  image?: string;
  sizes?: typeof prints;
  onAdd?: (size: string, quantity: number) => void;
}>) {
  const [size, setSize] = useState(sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [count, setCount] = useState(0);
  if (!size) return <output>Sold out</output>;
  return (
    <Card className="@container max-w-4xl">
      <div className="grid items-center gap-6 @xl:grid-cols-2">
        <Image
          width={480}
          height={480}
          sizes="(max-width: 520px) 90vw, 420px"
          src={image}
          alt={title + " print"}
          className="aspect-square w-full rounded-xl bg-muted object-cover"
        />
        <div className="grid gap-5">
          <p className="typography-caption">Fine art print · Unframed</p>
          <h2 className="typography-section-title">{title}</h2>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Print size</legend>
            <div className="flex flex-wrap gap-2">
              {sizes.map((s) => (
                <Button
                  key={s.label}
                  size="compact"
                  aria-pressed={s === size}
                  variant={s === size ? "primary" : "secondary"}
                  onClick={() => setSize(s)}
                >
                  {s.label}
                </Button>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              aria-label="Decrease quantity"
              variant="secondary"
              disabled={quantity === 1}
              onClick={() => setQuantity(quantity - 1)}
            >
              −
            </Button>
            <output>{quantity}</output>
            <Button
              aria-label="Increase quantity"
              variant="secondary"
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </Button>
          </div>
          <Button
            onClick={() => {
              setCount(count + quantity);
              onAdd?.(size.label, quantity);
            }}
          >
            Add to basket · ${(size.price * quantity).toFixed(2)}
          </Button>
          <output className="typography-caption">{count ? count + " prints added" : ""}</output>
        </div>
      </div>
    </Card>
  );
});
