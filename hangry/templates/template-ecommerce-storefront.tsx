"use client";
import { memo, useState } from "react";
import { ProductDetails } from "@/hangry/blocks/product-details";
import { Checkout } from "@/hangry/blocks/checkout";
import { OrderTracking } from "@/hangry/blocks/order-tracking";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const catalog = [
  ["Night bloom", "/1.webp"],
  ["Drift", "/2.webp"],
  ["Smoke", "/3.webp"],
];
const sizes = [
  { label: "A4", price: 24 },
  { label: "A3", price: 38 },
  { label: "A2", price: 56 },
];
export const EcommerceStorefront = memo(function EcommerceStorefront({
  brand = "Edition Studio",
}: Readonly<{ brand?: string }>) {
  const [page, setPage] = useState(0);
  const reduced = useReducedMotion();
  const [product, setProduct] = useState(0);
  const [cart, setCart] = useState<
    { id: string; title: string; size: string; quantity: number; price: number }[]
  >([]);
  const total = cart.reduce((sum, x) => sum + x.price * x.quantity, 0);
  return (
    <section className="grid min-w-0 w-full grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <h1 className="typography-page-title">{brand}</h1>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {["Prints", "Basket", "Orders"].map((label, i) => (
            <Button
              variant={page === i ? "secondary" : "ghost"}
              key={label}
              aria-current={page === i ? "page" : undefined}
              onClick={() => setPage(i)}
            >
              {label}
            </Button>
          ))}
        </nav>
      </header>
      <motion.div
        className="min-w-0"
        animate={{ opacity: reduced ? 1 : [0.75, 1], y: reduced ? 0 : [page % 2 ? 4 : -4, 0] }}
        transition={{ duration: 0.16 }}
      >
        <div hidden={page !== 0}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {catalog.map(([title], i) => (
                <Button
                  key={title}
                  variant={i === product ? "secondary" : "ghost"}
                  onClick={() => setProduct(i)}
                >
                  {title}
                </Button>
              ))}
            </div>
            <ProductDetails
              key={product}
              sizes={sizes}
              title={catalog[product][0]}
              image={catalog[product][1]}
              onAdd={(size, quantity) =>
                setCart([
                  ...cart,
                  {
                    id: crypto.randomUUID(),
                    title: catalog[product][0],
                    size,
                    quantity,
                    price: sizes.find((s) => s.label === size)?.price ?? 0,
                  },
                ])
              }
            />
            <Button onClick={() => setPage(1)}>
              View basket · {cart.reduce((sum, x) => sum + x.quantity, 0)}
            </Button>
          </div>
        </div>
        <div hidden={page !== 1}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <Card className="max-w-xl">
              <h2 className="typography-section-title">Basket · ${total}</h2>
              {cart.map((item, i) => (
                <div className="flex flex-wrap items-center justify-between gap-3" key={item.id}>
                  {item.title} · {item.size} × {item.quantity}
                  <Button variant="outline" onClick={() => setCart(cart.filter((_, j) => i !== j))}>
                    Remove
                  </Button>
                </div>
              ))}
              <Button onClick={() => setPage(0)}>Continue shopping</Button>
            </Card>
            {total > 0 && <Checkout subtotal={total} />}
          </div>
        </div>
        <div hidden={page !== 2}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <OrderTracking />
          </div>
        </div>
      </motion.div>
    </section>
  );
});
