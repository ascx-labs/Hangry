"use client";
import Link from "next/link";
import { memo, useState } from "react";
import { PayPal, Stripe } from "@ridemountainpig/svgl-react";
import { Select } from "@/hangry/components/select";
import { SiteWordmark } from "./site-wordmark.shared";
const regions = [
  { label: "UK · GBP", value: "GBP", price: "£4" },
  { label: "USA · USD", value: "USD", price: "$7" },
  { label: "France · EUR", value: "EUR", price: "€6" },
];
export const EcommerceFooter = memo(function EcommerceFooter({
  brand = "Hangry UI",
  onRegion,
}: Readonly<{ brand?: string; onRegion?: (currency: string) => void }>) {
  const [region, setRegion] = useState("GBP");
  return (
    <footer className="grid w-full min-w-0 gap-3 border-t py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <Link href="/blocks/order-tracking">Track order</Link>
        <Link href="/blocks/support-ticket">Returns</Link>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
        <div className="w-48">
          <Select
            label="Ship to"
            value={region}
            options={regions.map(({ label, value }) => ({ label, value }))}
            onValueChange={(v) => {
              if (v) {
                setRegion(v);
                onRegion?.(v);
              }
            }}
          />
        </div>
        <output className="typography-caption">
          Standard shipping · {regions.find((x) => x.value === region)?.price}
        </output>
        <div className="flex items-center gap-4 rounded-lg bg-white p-3">
          <PayPal aria-label="PayPal" width={28} height={28} />
          <Stripe aria-label="Stripe" width={32} height={28} />
        </div>
      </div>
    </footer>
  );
});
