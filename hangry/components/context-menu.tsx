"use client";
import { usePanelMotion } from "../lib/use-panel-motion";
import { memo } from "react";
import { Menu, MenuContextTrigger, MenuContent, MenuItem } from "@ui-sdk/react/menu";
import { useState } from "react";

type ContextMenuProps = Readonly<{
  label: string;
  items: readonly string[];
  onAction?: (value: string) => void;
}>;
export const ContextMenu = memo(function ContextMenu({ label, items, onAction }: ContextMenuProps) {
  const [last, setLast] = useState("");
  const panel = usePanelMotion();
  return (
    <div className="grid justify-items-center gap-3">
      <Menu
        onAction={(value) => {
          setLast(String(value));
          onAction?.(String(value));
        }}
      >
        <MenuContextTrigger
          tabIndex={0}
          onKeyDown={(event) => {
            if (
              event.defaultPrevented ||
              !(event.key === "ContextMenu" || (event.shiftKey && event.key === "F10"))
            )
              return;
            event.preventDefault();
            const target = event.currentTarget;
            const rect = target.getBoundingClientRect();
            target.dispatchEvent(
              new MouseEvent("contextmenu", {
                bubbles: true,
                cancelable: true,
                button: 2,
                clientX: rect.left + rect.width / 2,
                clientY: rect.top + rect.height / 2,
              }),
            );
          }}
          className="inline-flex min-h-32 w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-muted-foreground/40 bg-muted/40 px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          {label}
        </MenuContextTrigger>
        <MenuContent
          render={panel}
          className="z-50 max-h-[min(18rem,var(--available-height))] min-w-44 overflow-auto rounded-2xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg"
        >
          {items.map((item) => (
            <MenuItem
              key={item}
              value={item}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted data-highlighted:bg-muted data-selected:font-semibold"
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
