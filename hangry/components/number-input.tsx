"use client";

import { memo, type ComponentProps } from "react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  NumberInput as Root,
  NumberInputGroup,
  NumberInputControl,
  NumberInputIncrement,
  NumberInputDecrement,
} from "@ui-sdk/react/number-input";
import { Minus, Plus } from "lucide-react";
import { cn } from "cn";
import { fieldStyles } from "../lib/form-control-styles";

type NumberInputProps = Omit<ComponentProps<typeof Root>, "children" | "className"> & {
  label: string;
  className?: string;
};

const stepStyles =
  "grid size-10 shrink-0 place-items-center rounded-md hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring data-disabled:cursor-not-allowed data-disabled:opacity-40";

export const NumberInput = memo(function NumberInput({
  label,
  className,
  ...props
}: NumberInputProps) {
  return (
    <Field className={cn("grid min-w-0 gap-2", className)}>
      <FieldLabel className="text-sm font-medium text-foreground">{label}</FieldLabel>
      <Root {...props}>
        <NumberInputGroup
          className={cn(
            fieldStyles,
            "flex items-center p-0.5 focus-within:outline-2 focus-within:outline-ring",
          )}
        >
          <NumberInputDecrement aria-label={`Decrease ${label}`} className={stepStyles}>
            <Minus size={16} aria-hidden="true" />
          </NumberInputDecrement>
          <NumberInputControl className="w-full min-w-0 bg-transparent text-center tabular-nums outline-none" />
          <NumberInputIncrement aria-label={`Increase ${label}`} className={stepStyles}>
            <Plus size={16} aria-hidden="true" />
          </NumberInputIncrement>
        </NumberInputGroup>
      </Root>
    </Field>
  );
});
