"use client";
import { memo } from "react";
import { OTPInput as Root, OTPInputGroup, OTPInputSlot } from "@ui-sdk/react/otp-input";
import { Field, FieldLabel } from "@ui-sdk/react/field";

type OTPInputProps = Readonly<{
  label: string;
  name: string;
  length?: number;
  onValueChange?: (value: string) => void;
}>;
export const OTPInput = memo(function OTPInput({
  label,
  name,
  length,
  onValueChange,
}: OTPInputProps) {
  const count = length && Number.isInteger(length) ? Math.max(4, Math.min(8, length)) : 6;
  return (
    <Field className="grid min-w-0 grid-cols-1 gap-3">
      <FieldLabel className="typography-label">{label}</FieldLabel>
      <Root name={name} maxLength={count} onValueChange={onValueChange}>
        <OTPInputGroup className="flex min-w-0 gap-2">
          {Array.from({ length: count }, (_, i) => (
            <OTPInputSlot
              key={i}
              index={i}
              className="grid h-12 w-10 min-w-0 place-items-center rounded-xl border border-input bg-card shadow-sm text-xl font-medium data-active:bg-muted tabular-nums data-active:ring-2 data-active:ring-ring"
            />
          ))}
        </OTPInputGroup>
      </Root>
    </Field>
  );
});
