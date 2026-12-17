"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Select } from "@/hangry/components/select";
const zones = [
  "Europe/London",
  "America/New_York",
  "Asia/Kolkata",
  "Asia/Tokyo",
  "Australia/Sydney",
];
const seed = ["2027-03-15T14:00Z", "2027-03-15T15:00Z", "2027-03-16T09:00Z", "2027-03-16T12:00Z"];
export const BookingScheduler = memo(function BookingScheduler({
  slots = seed,
  onBook,
}: Readonly<{ slots?: string[]; onBook?: (utc: string) => Promise<void> }>) {
  const [zone, setZone] = useState("Europe/London");
  const [slot, setSlot] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const format = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: zone,
  });
  return (
    <Card className="max-w-lg">
      <h2 className="typography-section-title">Book a studio call</h2>
      <Select
        label="Time zone"
        options={zones.map((value) => ({ value, label: value.replaceAll("_", " ") }))}
        value={zone}
        onValueChange={(v) => {
          if (v) setZone(v);
        }}
      />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {slots.map((s) => (
          <Button
            key={s}
            disabled={busy}
            variant={slot === s ? "primary" : "outline"}
            aria-pressed={slot === s}
            onClick={() => {
              setSlot(s);
              setMessage("");
            }}
          >
            {format.format(new Date(s))}
          </Button>
        ))}
      </div>
      <Button
        disabled={busy || !slot}
        onClick={async () => {
          setBusy(true);
          try {
            await onBook?.(slot);
            setMessage(
              onBook ? "Booking confirmed" : "Preview confirmed. No appointment was created.",
            );
          } catch {
            setMessage("This time is unavailable.");
          } finally {
            setBusy(false);
          }
        }}
      >
        Confirm time
      </Button>
      <output className="typography-caption">{message}</output>
    </Card>
  );
});
