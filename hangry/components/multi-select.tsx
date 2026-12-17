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
  ComboboxChips,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxValue,
} from "@ui-sdk/react/combobox";
import { Check, ChevronDown, X } from "lucide-react";

type MultiSelectProps = Readonly<{
  label: string;
  options: readonly string[];
  name?: string;
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
}>;
export const MultiSelect = memo(function MultiSelect({
  label,
  options,
  name,
  defaultValue,
  onValueChange,
}: MultiSelectProps) {
  const panel = usePanelMotion();
  const reduced = useReducedMotion();
  return (
    <div className="grid w-full gap-2">
      <Root multiple name={name} defaultValue={defaultValue} onValueChange={onValueChange}>
        <ComboboxLabel className="typography-label">{label}</ComboboxLabel>
        <div className="flex items-center gap-2 rounded-xl border border-input bg-card px-3 py-2 text-foreground shadow-sm focus-within:ring-2 focus-within:ring-ring">
          <ComboboxChips className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <ComboboxValue>
              {(state) =>
                (state.value as string[]).map((value, i) => (
                  <ComboboxChip
                    render={
                      <motion.span
                        layout={!reduced && "position"}
                        initial={reduced ? false : { scale: 0.92, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.16 }}
                      />
                    }
                    key={value}
                    value={value}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary py-1 pr-1 pl-3 text-sm"
                  >
                    {state.labels[i]}
                    <ComboboxChipRemove
                      aria-label={`Remove ${state.labels[i]}`}
                      className="rounded-full p-1 hover:bg-foreground/10 focus-visible:outline-2"
                    >
                      <X size={14} />
                    </ComboboxChipRemove>
                  </ComboboxChip>
                ))
              }
            </ComboboxValue>
            <ComboboxInput
              className="w-24 min-w-0 flex-1 appearance-none bg-transparent text-sm outline-none"
              placeholder="Search…"
            />
          </ComboboxChips>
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
                className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-highlighted:bg-muted data-selected:font-semibold"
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
