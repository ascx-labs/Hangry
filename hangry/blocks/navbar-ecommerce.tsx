"use client";
import { memo, useState } from "react";

import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { SiteWordmark } from "./site-wordmark.shared";
import { Heart, ShoppingBag } from "lucide-react";
const products = [
  ["Night bloom", "Art"],
  ["Drift", "Photo"],
  ["Dusk", "Art"],
];
function toggle(list: string[], name: string) {
  return list.includes(name) ? list.filter((x) => x !== name) : [...list, name];
}
export const EcommerceNavbar = memo(function EcommerceNavbar({
  brand = "Hangry UI",
  onCheckout,
}: Readonly<{ brand?: string; onCheckout?: (items: string[]) => void }>) {
  const [query, setQuery] = useState("");
  const [view, setView] = useState("All");
  const [saved, setSaved] = useState(["Night bloom"]);
  const [basket, setBasket] = useState(["Drift"]);
  const visible = products.filter(([name, kind]) => {
    if (view === "Saved") return saved.includes(name);
    if (view === "Basket") return basket.includes(name);
    return (view === "All" || view === kind) && name.toLowerCase().includes(query.toLowerCase());
  });
  return (
    <nav
      aria-label="Shop"
      className="grid w-full max-w-5xl min-w-0 gap-3 rounded-xl border bg-card p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <Input
          className="min-w-0 flex-1 basis-44"
          type="search"
          placeholder="Search prints"
          aria-label="Search prints"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setView("All");
          }}
        />
        <Button
          variant="ghost"
          aria-label={"Saved items · " + saved.length}
          aria-pressed={view === "Saved"}
          onClick={() => setView("Saved")}
        >
          <Heart size={18} />
          {saved.length}
        </Button>
        <Button
          variant="outline"
          aria-label={"Basket · " + basket.length}
          aria-pressed={view === "Basket"}
          onClick={() => setView("Basket")}
        >
          <ShoppingBag size={18} />
          {basket.length}
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {["All", "Art", "Photo"].map((x) => (
          <Button
            key={x}
            size="compact"
            variant={view === x ? "secondary" : "ghost"}
            onClick={() => {
              setView(x);
              setQuery("");
            }}
          >
            {x}
          </Button>
        ))}
      </div>
      {view !== "All" || query ? (
        <div className="grid min-w-0 gap-3 border-t pt-3">
          <strong>{view}</strong>
          {visible.map(([name]) => (
            <div key={name} className="flex flex-wrap items-center justify-between gap-3">
              <span>{name} · $24</span>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={"Save " + name}
                  aria-pressed={saved.includes(name)}
                  onClick={() => setSaved(toggle(saved, name))}
                >
                  <Heart size={17} fill={saved.includes(name) ? "currentColor" : "none"} />
                </Button>
                <Button size="compact" onClick={() => setBasket(toggle(basket, name))}>
                  {basket.includes(name) ? "Remove" : "Add"}
                </Button>
              </div>
            </div>
          ))}
          {!visible.length && <output>No items</output>}
          {view === "Basket" && basket.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <output>Subtotal · ${basket.length * 24}</output>
              {onCheckout ? <Button onClick={() => onCheckout(basket)}>Checkout</Button> : null}
            </div>
          )}
        </div>
      ) : null}
    </nav>
  );
});
