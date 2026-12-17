import { memo } from "react";

import { Card } from "@/hangry/components/card";
const seed = ["API", "Dashboard", "Storage"].map((name) => ({
  name,
  history: Array.from({ length: 30 }, (_, i) => name !== "API" || i !== 12),
}));
const reports = [
  {
    title: "Resolved · Elevated API latency",
    detail: "A slow query delayed responses for 14 minutes. Service recovered after a rollback.",
  },
];
export const StatusPage = memo(function StatusPage({
  services = seed,
  incidents = reports,
}: Readonly<{ services?: typeof seed; incidents?: typeof reports }>) {
  const healthy = services.every((s) => s.history.at(-1));
  return (
    <Card className="max-w-2xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Service status</h2>
        <span className={healthy ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600"}>
          {healthy ? "All systems operational" : "Service disruption"}
        </span>
      </header>
      {services.map((s) => (
        <div key={s.name}>
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-medium">
            {s.name}
            <span>
              {s.history.filter(Boolean).length} of {s.history.length} days operational
            </span>
          </div>
          <div className="mt-3 flex gap-1">
            {s.history
              .map((ok, i) => ({ ok, day: s.history.length - i }))
              .map(({ ok, day }) => (
                <span
                  key={day}
                  className={"h-9 flex-1 rounded-sm " + (ok ? "bg-emerald-500" : "bg-amber-500")}
                  title={day + " days back · " + (ok ? "Operational" : "Incident")}
                />
              ))}
          </div>
        </div>
      ))}
      <h3 className="typography-subsection-title">Incident history</h3>
      {incidents.map((r) => (
        <details key={r.title}>
          <summary className="cursor-pointer text-sm">{r.title}</summary>
          <p className="typography-body mt-2">{r.detail}</p>
        </details>
      ))}
    </Card>
  );
});
