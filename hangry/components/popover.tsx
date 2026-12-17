"use client";
import { usePanelMotion } from "../lib/use-panel-motion";
import { memo } from "react";
import {
  Popover as Root,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
  PopoverClose,
} from "@ui-sdk/react/popover";
import { type ReactNode } from "react";

type PopoverProps = Readonly<{
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
}>;
export const Popover = memo(function Popover({
  label,
  title,
  description,
  children,
}: PopoverProps) {
  const panel = usePanelMotion();
  return (
    <Root>
      <PopoverTrigger className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-input bg-card px-4 text-sm font-medium shadow-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
        {label}
      </PopoverTrigger>
      <PopoverContent
        render={panel}
        className="z-50 grid max-h-[min(18rem,var(--available-height))] w-[min(20rem,85vw)] gap-3 overflow-auto rounded-xl border border-border bg-popover p-5 text-popover-foreground shadow-lg"
      >
        <PopoverTitle className="typography-section-title">{title}</PopoverTitle>
        <PopoverDescription className="typography-body">{description}</PopoverDescription>
        {children}
        <PopoverClose className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-input bg-card px-4 text-sm font-medium shadow-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
          Close
        </PopoverClose>
      </PopoverContent>
    </Root>
  );
});
