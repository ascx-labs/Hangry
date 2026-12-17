"use client";
import { memo, useState } from "react";
import { PaymentMethods } from "./payment-methods";
import { SubscriptionManagement } from "./subscription-management";
import { InvoiceHistory } from "./invoice-history";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";

export const BillingSettings = memo(function BillingSettings({
  email = "studio@example.com",
  onEmailChange,
}: Readonly<{ email?: string; onEmailChange?: (email: string) => void }>) {
  const [saved, setSaved] = useState(email);
  const [section, setSection] = useState("Methods");
  return (
    <section className="mx-auto grid w-full max-w-2xl gap-5">
      <h2 className="typography-section-title">Billing settings</h2>
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const value = String(new FormData(e.currentTarget).get("email"));
          setSaved(value);
          onEmailChange?.(value);
        }}
      >
        <Input
          type="email"
          aria-label="Billing email"
          required
          name="email"
          defaultValue={email}
          className="flex-1 basis-44"
        />
        <Button type="submit">Update email</Button>
      </form>
      <output className="typography-caption wrap-anywhere">Receipts go to {saved}</output>
      <div className="flex flex-wrap gap-2">
        {["Methods", "Plan", "Invoices"].map((t) => (
          <Button
            key={t}
            size="compact"
            variant={section === t ? "primary" : "secondary"}
            aria-pressed={section === t}
            onClick={() => setSection(t)}
          >
            {t}
          </Button>
        ))}
      </div>
      <div hidden={section !== "Methods"}>
        <PaymentMethods />
      </div>
      <div hidden={section !== "Plan"}>
        <SubscriptionManagement />
      </div>
      <div hidden={section !== "Invoices"}>
        <InvoiceHistory />
      </div>
    </section>
  );
});
