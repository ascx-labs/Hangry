"use client";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { usePanelMotion } from "../lib/use-panel-motion";
import { memo } from "react";
import {
  Combobox as Root,
  ComboboxContent,
  ComboboxItem,
  ComboboxList,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxTrigger,
  ComboboxInput,
  ComboboxEmpty,
} from "@ui-sdk/react/combobox";
import { Check, ChevronDown } from "lucide-react";

type ComboboxProps = Readonly<{
  label: string;
  options: readonly string[];
  name?: string;
  defaultValue?: string;
  onValueChange?: (value: string | null) => void;
}>;
export const Combobox = memo(function Combobox({
  label,
  options,
  name,
  defaultValue,
  onValueChange,
}: ComboboxProps) {
  const panel = usePanelMotion();
  const reduced = useReducedMotion();
  return (
    <div className="grid w-full gap-2">
      <Root name={name} defaultValue={defaultValue} onValueChange={onValueChange}>
        <ComboboxLabel className="typography-label">{label}</ComboboxLabel>
        <div className="flex items-center gap-2 rounded-xl border border-input bg-card shadow-sm px-3 py-2 text-foreground focus-within:ring-2 focus-within:ring-ring">
          <ComboboxInput
            className="w-24 min-w-0 flex-1 appearance-none bg-transparent text-sm outline-none"
            placeholder="Search…"
          />
          <ComboboxTrigger
            aria-label={`Show ${label}`}
            className="grid size-8 place-items-center rounded-lg bg-muted text-muted-foreground hover:text-foreground focus-visible:outline-2"
          >
            <ChevronDown size={16} />
          </ComboboxTrigger>
        </div>
        <ComboboxContent
          render={panel}
          sideOffset={6}
          className="z-50 max-h-[min(18rem,var(--available-height))] w-[min(24rem,calc(100vw-2rem))] overflow-auto rounded-2xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg"
        >
          <ComboboxEmpty className="p-3 text-sm">No matches</ComboboxEmpty>
          <ComboboxList>
            {options.map((option) => (
              <ComboboxItem
                key={option}
                value={option}
                label={option}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted data-highlighted:bg-muted data-selected:font-semibold"
              >
                {option}
                <ComboboxItemIndicator>
                  <motion.span
                    className="grid size-5 place-items-center rounded-full bg-primary text-primary-foreground"
                    initial={reduced ? false : { scale: 0.65 }}
                    animate={{ scale: 1 }}
                  >
                    <Check size={13} />
                  </motion.span>
                </ComboboxItemIndicator>
              </ComboboxItem>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Root>
    </div>
  );
});
