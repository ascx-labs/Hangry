"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
import { Select } from "@/hangry/components/select";
import { Check } from "lucide-react";

export const EnterprisePricing = memo(function EnterprisePricing({
  requestQuote,
}: Readonly<{ requestQuote?: (details: FormData) => Promise<void> }>) {
  const [team, setTeam] = useState("50–249");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  return (
    <Card className="@container w-full max-w-3xl">
      <div className="grid gap-8 @xl:grid-cols-2">
        <div className="grid min-w-0 gap-3 content-start">
          <h2 className="typography-section-title">Enterprise</h2>
          <p className="typography-body">
            Custom pricing for teams with dedicated infrastructure and support needs.
          </p>
          {["Single sign-on", "Regional hosting", "Dedicated support"].map((x) => (
            <div className="flex items-center gap-2 text-sm" key={x}>
              <Check size={16} />
              {x}
            </div>
          ))}
        </div>
        <form
          className="grid min-w-0 gap-3"
          onSubmit={async (e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            data.set("team", team);
            setBusy(true);
            setStatus("");
            try {
              await requestQuote?.(data);
              setStatus(requestQuote ? "Request sent." : "Preview only. No request was sent.");
            } catch {
              setStatus("Request failed. Please try again.");
            } finally {
              setBusy(false);
            }
          }}
        >
          <Input
            aria-label="Work email"
            placeholder="Work email"
            type="email"
            name="email"
            required
          />
          <Select
            label="Team size"
            options={["1–49", "50–249", "250+"].map((value) => ({ label: value, value }))}
            value={team}
            onValueChange={(v) => {
              if (v) setTeam(v);
            }}
          />
          <Textarea
            aria-label="Requirements"
            name="requirements"
            placeholder="Deployment requirements"
          />
          <Button type="submit" disabled={busy}>
            {busy ? "Sending…" : "Contact sales"}
          </Button>
          <output className="typography-caption">{status}</output>
        </form>
      </div>
    </Card>
  );
});
