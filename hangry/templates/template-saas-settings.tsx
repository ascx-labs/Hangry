"use client";
import { memo, useState } from "react";
import { BillingSettings } from "@/hangry/blocks/billing-settings";
import { SessionManagement } from "@/hangry/blocks/session-management";
import { AccountSettings } from "@/hangry/blocks/account-settings";
import { APIKeys } from "@/hangry/blocks/api-keys";
import { TeamMembers } from "@/hangry/blocks/team-members";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const SaaSSettingsPortal = memo(function SaaSSettingsPortal({
  brand = "Workspace settings",
}: Readonly<{ brand?: string }>) {
  const [page, setPage] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section className="grid w-full min-w-0 grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <h1 className="typography-page-title">{brand}</h1>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {["Profile", "Team", "Billing", "Sessions", "API keys"].map((label, i) => (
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
            <AccountSettings />
          </div>
        </div>
        <div hidden={page !== 1}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <TeamMembers />
          </div>
        </div>
        <div hidden={page !== 2}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <BillingSettings />
          </div>
        </div>
        <div hidden={page !== 3}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <SessionManagement />
          </div>
        </div>
        <div hidden={page !== 4}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <APIKeys />
          </div>
        </div>
      </motion.div>
    </section>
  );
});
