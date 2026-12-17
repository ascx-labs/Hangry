"use client";
import { memo, useSyncExternalStore } from "react";

import { Button } from "@/hangry/components/button";

function subscribe(update: () => void) {
  const timer = setInterval(update, 1000);
  return () => clearInterval(timer);
}
export const ProductLaunchCountdown = memo(function ProductLaunchCountdown({
  target = "2027-09-15T12:00:00Z",
  href = "/blocks/waitlist",
  launchHref = "/blocks/product-details",
}: Readonly<{ target?: string; href?: string; launchHref?: string }>) {
  const deadline = Date.parse(target);
  const remaining = useSyncExternalStore(
    subscribe,
    () => Math.max(0, Math.ceil((deadline - Date.now()) / 1000)),
    () => undefined,
  );
  if (!Number.isFinite(deadline)) return <output>Invalid launch date</output>;
  const t = remaining ?? 0;
  const times = [Math.floor(t / 86400), Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60];
  return (
    <section className="grid max-w-full justify-items-center gap-6 text-center">
      <h2 className="typography-section-title">
        {remaining === 0 ? "Now available" : "The next drop"}
      </h2>
      <dl className="flex flex-wrap justify-center gap-2">
        {["Days", "Hours", "Mins", "Secs"].map((unit, i) => (
          <div
            key={unit}
            className="flex min-w-14 flex-col-reverse gap-1 rounded-xl border border-border bg-card p-2 sm:min-w-24 sm:p-4"
          >
            <dt className="typography-caption">{unit}</dt>
            <dd className="font-mono text-2xl font-semibold sm:text-4xl">
              {remaining === undefined ? "--" : String(times[i]).padStart(2, "0")}
            </dd>
          </div>
        ))}
      </dl>
      <Button href={remaining === 0 ? launchHref : href}>
        {remaining === 0 ? "Explore product" : "Join waitlist"}
      </Button>
    </section>
  );
});
