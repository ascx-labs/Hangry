"use client";
import { usePanelMotion } from "../lib/use-panel-motion";
import { memo, useId, useRef, type InputEventHandler } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import {
  DatePicker as Root,
  DatePickerInput,
  DatePickerContent,
  DatePickerTrigger,
  CalendarHeading,
  CalendarGrid,
  CalendarPrevious,
  CalendarNext,
  CalendarWeeks,
  CalendarWeekdays,
  CalendarDay,
} from "@ui-sdk/react/date-picker";

type DatePickerProps = Readonly<{
  label: string;
  name: string;
  min?: string;
  max?: string;
  defaultValue?: string;
  required?: boolean;
  disabled?: boolean;
  onChange?: InputEventHandler<HTMLInputElement>;
}>;
const stepStyle =
  "grid size-9 place-items-center rounded-lg hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-40";
export const DatePicker = memo(function DatePicker({
  label,
  name,
  min,
  max,
  defaultValue,
  required,
  disabled,
  onChange,
}: DatePickerProps) {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const panel = usePanelMotion();
  return (
    <Root
      className="grid gap-2"
      min={min}
      max={max}
      required={required}
      disabled={disabled}
      defaultValue={defaultValue}
      onValueChange={(value) => {
        const input = field.current;
        if (!input) return;
        input.value = typeof value === "string" ? value : "";
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }}
    >
      <input
        type="hidden"
        name={name}
        disabled={disabled}
        ref={field}
        defaultValue={defaultValue}
        onInput={onChange}
      />
      <label htmlFor={id} className="typography-label">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-xl border border-input bg-card p-1 shadow-sm focus-within:ring-2 focus-within:ring-ring">
        <DatePickerInput
          id={id}
          className="min-w-0 flex-1 px-3 text-sm font-medium tabular-nums outline-none disabled:opacity-50"
        />
        <DatePickerTrigger className="grid size-10 place-items-center rounded-lg bg-secondary text-secondary-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50">
          <CalendarDays size={18} />
        </DatePickerTrigger>
      </div>
      <DatePickerContent
        render={panel}
        sideOffset={6}
        className="z-50 max-h-[var(--available-height)] w-[min(20rem,calc(100vw-2rem))] overflow-auto rounded-2xl border border-border bg-popover p-3 text-popover-foreground shadow-xl"
      >
        <div className="mb-2 flex items-center justify-between">
          <CalendarPrevious className={stepStyle}>
            <ChevronLeft size={16} />
          </CalendarPrevious>
          <CalendarHeading className="text-sm font-semibold" />
          <CalendarNext className={stepStyle}>
            <ChevronRight size={16} />
          </CalendarNext>
        </div>
        <CalendarGrid className="w-full table-fixed border-separate border-spacing-0.5 text-center text-sm tabular-nums">
          <CalendarWeekdays className="[&_th]:h-8 [&_th]:text-xs [&_th]:font-medium [&_th]:text-muted-foreground" />
          <CalendarWeeks>
            {(cell) => (
              <CalendarDay
                value={cell.date}
                className="h-9 cursor-pointer rounded-lg hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-disabled:cursor-default aria-disabled:opacity-30 aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:hover:bg-primary data-today:ring-1 data-today:ring-inset data-today:ring-ring"
              />
            )}
          </CalendarWeeks>
        </CalendarGrid>
      </DatePickerContent>
    </Root>
  );
});
