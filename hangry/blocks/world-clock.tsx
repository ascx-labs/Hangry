"use client";
import { memo, useState } from "react";
import { useSyncExternalStore } from "react";
import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
function subscribe(update: () => void) {
  const id = setInterval(update, 1000);
  return () => clearInterval(id);
}
const zones = [
  { id: "Europe/London", city: "London" },
  { id: "America/New_York", city: "New York" },
  { id: "Asia/Kathmandu", city: "Kathmandu" },
  { id: "Asia/Tokyo", city: "Tokyo" },
];
export const DigitalWorldClock = memo(function DigitalWorldClock() {
  const now = useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 1000),
    () => 0,
  );
  const [zone, setZone] = useState(zones[0]);
  const [short, setShort] = useState(false);
  const reduced = useReducedMotion();
  function display(timeZone: string, seconds = false) {
    if (!now) return "--:--";
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hourCycle: short ? "h12" : "h23",
      hour: "2-digit",
      minute: "2-digit",
      second: seconds ? "2-digit" : undefined,
    }).format(now * 1000);
  }
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Digital World Clock</h2>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span>{zone.city}</span>
          <Button size="compact" variant="secondary" onClick={() => setShort(!short)}>
            {short ? "12 hour" : "24 hour"}
          </Button>
        </div>
        <div className="grid gap-3 rounded-xl bg-zinc-950 p-5 text-amber-300">
          <motion.time
            key={zone.id}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-mono text-[11cqw] leading-none tracking-tight tabular-nums"
          >
            {display(zone.id, true)}
          </motion.time>
          <span className="text-sm">
            {now
              ? new Intl.DateTimeFormat("en-GB", {
                  timeZone: zone.id,
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                }).format(now * 1000)
              : "Loading time"}
          </span>
        </div>
        {zones.map((z) => (
          <button
            key={z.id}
            type="button"
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm aria-pressed:bg-muted"
            aria-pressed={z === zone}
            onClick={() => setZone(z)}
          >
            {z.city}
            <span className="font-mono">{display(z.id)}</span>
          </button>
        ))}
      </div>
    </Card>
  );
});
