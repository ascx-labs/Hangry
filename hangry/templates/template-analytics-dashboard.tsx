"use client";
import { memo, useState } from "react";
import { AnalyticsOverview } from "@/hangry/blocks/analytics-overview";
import { DatabaseExplorer } from "@/hangry/blocks/database-explorer";
import { UsageLimits } from "@/hangry/blocks/usage-limits";
import { ExpenseTracker } from "@/hangry/blocks/expense-tracker";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const AnalyticsDashboard = memo(function AnalyticsDashboard({
  brand = "Store reports",
}: Readonly<{ brand?: string }>) {
  const [page, setPage] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section className="grid min-w-0 w-full grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <h1 className="typography-page-title">{brand}</h1>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {["Overview", "Records", "Expenses", "Quotas"].map((label, i) => (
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
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <AnalyticsOverview />
          </div>
        </div>
        <div hidden={page !== 1}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <DatabaseExplorer />
          </div>
        </div>
        <div hidden={page !== 2}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <ExpenseTracker />
          </div>
        </div>
        <div hidden={page !== 3}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <UsageLimits />
          </div>
        </div>
      </motion.div>
    </section>
  );
});
