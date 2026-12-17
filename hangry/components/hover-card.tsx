"use client";
import { usePanelMotion } from "../lib/use-panel-motion";
import { memo } from "react";
import { HoverCard as Root, HoverCardTrigger, HoverCardContent } from "@ui-sdk/react/hover-card";

type HoverCardProps = Readonly<{ href: string; label: string; description: string }>;
export const HoverCard = memo(function HoverCard({ href, label, description }: HoverCardProps) {
  const panel = usePanelMotion();
  return (
    <Root>
      <HoverCardTrigger
        href={href}
        className="inline-flex w-fit items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-sm hover:bg-muted focus-visible:outline-ring"
      >
        {label}
      </HoverCardTrigger>
      <HoverCardContent
        render={panel}
        className="z-50 max-h-[min(18rem,var(--available-height))] w-64 overflow-auto rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg"
      >
        <p className="typography-body">{description}</p>
      </HoverCardContent>
    </Root>
  );
});
