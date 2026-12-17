"use client";
import { memo, useState } from "react";
import { Dashboard } from "@/hangry/blocks/dashboard";
import { AccountSettings } from "@/hangry/blocks/account-settings";
import { TeamMembers } from "@/hangry/blocks/team-members";
import { ProjectOverview } from "@/hangry/blocks/project-overview";
import { ActivityFeed } from "@/hangry/blocks/activity-feed";
import { BillingSettings } from "@/hangry/blocks/billing-settings";
import { Button } from "@/hangry/components/button";
import { Avatar } from "@/hangry/components/avatar";

export const SaaSDashboard = memo(function SaaSDashboard({
  workspace = "North Studio",
}: Readonly<{ workspace?: string }>) {
  const [section, setSection] = useState("Overview");
  return (
    <section className="grid w-full min-w-0 grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <h1 className="typography-page-title">{workspace}</h1>
        <Avatar name={workspace} size={40} className="rounded-xl" />
      </header>
      <nav className="flex flex-wrap gap-2" aria-label="Workspace pages">
        {["Overview", "Members", "Billing", "Account"].map((t) => (
          <Button
            size="compact"
            key={t}
            variant={section === t ? "primary" : "secondary"}
            aria-pressed={section === t}
            onClick={() => setSection(t)}
          >
            {t}
          </Button>
        ))}
      </nav>
      <div hidden={section !== "Overview"}>
        <Dashboard />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <ProjectOverview />
          <ActivityFeed />
        </div>
      </div>
      <div hidden={section !== "Members"}>
        <TeamMembers />
      </div>
      <div hidden={section !== "Billing"}>
        <BillingSettings />
      </div>
      <div hidden={section !== "Account"}>
        <AccountSettings />
      </div>
    </section>
  );
});
