"use client";
import { memo, useState } from "react";
import { CRMPipeline } from "@/hangry/blocks/crm-pipeline";
import { BookingScheduler } from "@/hangry/blocks/booking-scheduler";
import { ActivityFeed } from "@/hangry/blocks/activity-feed";
import { TeamMembers } from "@/hangry/blocks/team-members";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const CRMDashboard = memo(function CRMDashboard({
  brand = "Studio sales",
}: Readonly<{ brand?: string }>) {
  const [page, setPage] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section className="grid w-full min-w-0 grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <h1 className="typography-page-title">{brand}</h1>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {["Pipeline", "Meetings", "Activity", "Team"].map((label, i) => (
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
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <CRMPipeline />
          </div>
        </div>
        <div hidden={page !== 1}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <BookingScheduler />
          </div>
        </div>
        <div hidden={page !== 2}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <ActivityFeed />
          </div>
        </div>
        <div hidden={page !== 3}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <TeamMembers />
          </div>
        </div>
      </motion.div>
    </section>
  );
});
