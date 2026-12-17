"use client";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { memo, useState } from "react";
import { LayoutDashboard, Users, MessageCircle, Settings, PanelLeft } from "lucide-react";
import { Select } from "@/hangry/components/select";
import { Button } from "@/hangry/components/button";
import { Avatar } from "@/hangry/components/avatar";

const links = [
  { label: "Overview", href: "/blocks/dashboard", icon: LayoutDashboard },
  { label: "Members", href: "/blocks/team-members", icon: Users },
  { label: "Assistant", href: "/blocks/ai-chat", icon: MessageCircle },
  { label: "Settings", href: "/blocks/account-settings", icon: Settings },
];
export const AppSidebar = memo(function AppSidebar({
  items = links,
  workspaces = ["Studio", "Personal"],
  current = "/blocks/dashboard",
  name = "Alex Morgan",
  onWorkspaceChange,
}: {
  items?: typeof links;
  workspaces?: string[];
  current?: string;
  name?: string;
  onWorkspaceChange?: (name: string) => void;
}) {
  const [small, setSmall] = useState(false);
  const reduced = useReducedMotion();
  return (
    <motion.aside
      initial={false}
      animate={{ width: small ? 76 : 276 }}
      transition={{ duration: reduced ? 0 : 0.2 }}
      className="mx-auto flex max-w-full flex-col gap-5 overflow-hidden rounded-2xl border border-border bg-card p-3"
    >
      <Button
        aria-label={small ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!small}
        variant="ghost"
        size="icon"
        onClick={() => setSmall(!small)}
      >
        <PanelLeft size={19} />
      </Button>
      <div hidden={small}>
        <Select
          label="Workspace"
          defaultValue={workspaces[0]}
          options={workspaces.map((value) => ({ value, label: value }))}
          onValueChange={(v) => {
            if (v) onWorkspaceChange?.(v);
          }}
        />
      </div>
      <nav aria-label="Workspace" className="grid gap-1">
        {items.map(({ label, href, icon: Icon }) => (
          <Button
            key={href}
            href={href}
            title={label}
            aria-label={label}
            aria-current={href === current ? "page" : undefined}
            variant={href === current ? "secondary" : "ghost"}
            className="justify-start! px-3!"
          >
            <Icon size={18} className="shrink-0" />
            {!small && label}
          </Button>
        ))}
      </nav>
      <div className="mt-10 flex items-center gap-3 border-t border-border pt-4 text-sm">
        <Avatar size={40} name={name} className="rounded-full" />
        {!small && name}
      </div>
    </motion.aside>
  );
});
