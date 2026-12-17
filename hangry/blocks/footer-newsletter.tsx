"use client";
import Link from "next/link";
import { memo, useState } from "react";

import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { SiteWordmark } from "./site-wordmark.shared";

export const NewsletterFooter = memo(function NewsletterFooter({
  brand = "Hangry UI",
  subscribe,
}: Readonly<{ brand?: string; subscribe?: (email: string) => Promise<void> }>) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <footer className="grid min-w-0 gap-3 w-full gap-y-6 border-t py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="typography-section-title">Studio letters</h2>
          <p className="typography-body">Monthly releases and design notes from {brand}.</p>
        </div>
        <form
          className="grid min-w-0 gap-3 max-w-full"
          onSubmit={async (e) => {
            e.preventDefault();
            if (busy) return;
            const form = e.currentTarget;
            setBusy(true);
            setMessage("");
            try {
              await subscribe?.(String(new FormData(form).get("email")));
              setMessage(subscribe ? "You’re subscribed." : "Demo only. No email was sent.");
              form.reset();
            } catch {
              setMessage("Couldn’t subscribe. Try again.");
            } finally {
              setBusy(false);
            }
          }}
        >
          <div className="flex flex-wrap gap-2">
            <Input
              type="email"
              autoComplete="email"
              name="email"
              required
              disabled={busy}
              aria-label="Email address"
              placeholder="you@example.com"
              className="min-w-0 flex-1 basis-44"
            />
            <Button type="submit" disabled={busy}>
              {busy ? "Joining…" : "Subscribe"}
            </Button>
          </div>
          <output className="typography-caption">{message}</output>
        </form>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
        <SiteWordmark brand={brand} />
        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link href="/components">Components</Link>
          <Link href="/blocks">Blocks</Link>
          <Link href="/templates">Templates</Link>
        </div>
      </div>
    </footer>
  );
});
