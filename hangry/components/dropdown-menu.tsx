"use client";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { usePanelMotion } from "../lib/use-panel-motion";
import { memo } from "react";
import { Menu, MenuTrigger, MenuContent, MenuItem } from "@ui-sdk/react/menu";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

type DropdownMenuProps = Readonly<{
  label: string;
  items: readonly string[];
  onAction?: (value: string) => void;
}>;
export const DropdownMenu = memo(function DropdownMenu({
  label,
  items,
  onAction,
}: DropdownMenuProps) {
  const [last, setLast] = useState("");
  const panel = usePanelMotion();
  const reduced = useReducedMotion();
  return (
    <div className="grid justify-items-center gap-3">
      <Menu
        onAction={(value) => {
          setLast(String(value));
          onAction?.(String(value));
        }}
      >
        <MenuTrigger
          render={<motion.button whileTap={reduced ? undefined : { scale: 0.97 }} />}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-input bg-card px-4 text-sm font-medium shadow-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          {label}
          <ChevronDown size={16} />
        </MenuTrigger>
        <MenuContent
          render={panel}
          className="z-50 max-h-[min(18rem,var(--available-height))] min-w-44 overflow-auto rounded-2xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg"
        >
          {items.map((item) => (
            <MenuItem
              key={item}
              value={item}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-highlighted:bg-muted data-selected:font-semibold"
            >
              {item}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
      <output className="typography-caption">{last}</output>
    </div>
  );
});
