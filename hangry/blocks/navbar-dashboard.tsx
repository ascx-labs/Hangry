"use client";
import Link from "next/link";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Avatar } from "@/hangry/components/avatar";
import { Select } from "@/hangry/components/select";
import { SiteWordmark } from "./site-wordmark.shared";
import { Bell } from "lucide-react";

export const DashboardNavbar = memo(function DashboardNavbar({
  brand = "Hangry UI",
}: Readonly<{ brand?: string }>) {
  const [team, setTeam] = useState("Studio");
  const [read, setRead] = useState<string[]>([]);
  const unread = !read.includes(team);
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Workspace" className="grid min-w-0 gap-3 w-full rounded-xl border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <div className="w-44">
          <Select
            label="Workspace"
            options={["Studio", "Personal"].map((value) => ({ value, label: value }))}
            value={team}
            onValueChange={(v) => {
              if (v) setTeam(v);
            }}
          />
        </div>
        <Link className="typography-caption" href="/blocks/dashboard">
          {team} / Overview
        </Link>
        <Button
          variant="outline"
          aria-label="Notifications"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Bell size={16} />
          {unread ? 1 : 0} alerts
        </Button>
        <Link href="/blocks/account-settings" aria-label="Account">
          <Avatar name="Mira Lee" size={36} />
        </Link>
      </div>
      {open ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <output>{unread ? "A teammate joined " + team : "All caught up"}</output>
          {unread ? (
            <Button variant="secondary" onClick={() => setRead([...read, team])}>
              Mark read
            </Button>
          ) : null}
        </div>
      ) : null}
    </nav>
  );
});
