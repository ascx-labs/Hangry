"use client";

import { memo } from "react";
import {
  Select as SelectRoot,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  type SelectProps as RootProps,
} from "@ui-sdk/react/select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "cn";
import { usePanelMotion } from "../lib/use-panel-motion";
import { fieldStyles } from "../lib/form-control-styles";

type SelectProps = Omit<
  Extract<RootProps<string, false>, { multiple?: false }>,
  "items" | "children" | "multiple"
> & {
  label: string;
  options: readonly { value: string; label: string; disabled?: boolean }[];
  className?: string;
};

export const Select = memo(function Select({
  label,
  options,
  className,
  placeholder = "Choose an option",
  ...props
}: SelectProps) {
  const panel = usePanelMotion();
  return (
    <div className={cn("grid min-w-0 gap-2", className)}>
      <SelectRoot {...props} items={[...options]} placeholder={placeholder}>
        <SelectLabel className="text-sm font-medium text-foreground">{label}</SelectLabel>
        <SelectTrigger
          className={cn(
            fieldStyles,
            "flex min-h-11 items-center justify-between gap-3 text-start aria-expanded:border-ring data-placeholder:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50",
          )}
        >
          <SelectValue className="truncate" />
          <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        </SelectTrigger>
        <SelectContent
          render={panel}
          sideOffset={6}
          collisionPadding={8}
          align="start"
          className="z-50 max-h-[min(18rem,var(--available-height))] w-(--anchor-width) overflow-y-auto rounded-2xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
        >
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              className="flex min-h-10 cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm wrap-break-word outline-none data-highlighted:bg-muted data-highlighted:text-foreground data-selected:font-medium data-disabled:cursor-not-allowed data-disabled:opacity-50"
            >
              {option.label}
              <SelectItemIndicator>
                <Check aria-hidden="true" className="size-4 shrink-0" />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>
    </div>
  );
});
