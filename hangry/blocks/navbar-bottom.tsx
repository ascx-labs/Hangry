"use client";
import { memo, useState, useId } from "react";

import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";
import { House, Compass, Inbox, UserRound } from "lucide-react";
const tabs = [
  { name: "Home", Icon: House },
  { name: "Explore", Icon: Compass },
  { name: "Inbox", Icon: Inbox },
  { name: "Profile", Icon: UserRound },
];
export const BottomTabNavbar = memo(function BottomTabNavbar({
  brand = "Hangry UI",
  onNavigate,
}: Readonly<{ brand?: string; onNavigate?: (tab: string) => void }>) {
  const [active, setActive] = useState("Home");
  const [unread, setUnread] = useState(true);
  const reduced = useReducedMotion();
  const id = useId();
  return (
    <nav
      aria-label="Mobile destinations"
      className="sticky bottom-0 z-10 w-full max-w-lg rounded-2xl border bg-card p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-2 pt-1 pb-3">
        <SiteWordmark brand={brand} />
        <output className="typography-caption">{active}</output>
      </div>
      <div className="mt-2 grid grid-cols-4">
        {tabs.map(({ name, Icon }) => (
          <button
            key={name}
            type="button"
            aria-pressed={active === name}
            onClick={() => {
              setActive(name);
              if (name === "Inbox") setUnread(false);
              onNavigate?.(name);
            }}
            className="relative isolate grid justify-items-center gap-1 rounded-xl py-2 text-xs font-medium"
          >
            {active === name && (
              <motion.span
                layoutId={id}
                className="absolute inset-0 -z-10 rounded-xl bg-muted"
                transition={{ duration: reduced ? 0 : 0.2 }}
              />
            )}
            <span className="relative">
              <Icon size={20} />
              {name === "Inbox" && unread ? (
                <span className="absolute -top-1 -right-3 rounded-full bg-primary px-1 text-xs text-primary-foreground">
                  3
                </span>
              ) : null}
            </span>
            {name}
          </button>
        ))}
      </div>
    </nav>
  );
});
