"use client";

import { memo, type ComponentProps } from "react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  PasswordInput as Root,
  PasswordInputControl,
  PasswordInputToggle,
} from "@ui-sdk/react/password-input";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "cn";
import { fieldStyles } from "../lib/form-control-styles";

type PasswordInputProps = Omit<ComponentProps<typeof Root>, "children" | "className"> & {
  label: string;
  className?: string;
  inputProps?: Omit<ComponentProps<typeof PasswordInputControl>, "className">;
};

export const PasswordInput = memo(function PasswordInput({
  label,
  className,
  inputProps,
  ...props
}: PasswordInputProps) {
  return (
    <Field className={cn("grid min-w-0 gap-2", className)}>
      <FieldLabel className="text-sm font-medium text-foreground">{label}</FieldLabel>
      <Root {...props} className="relative">
        <PasswordInputControl {...inputProps} className={cn(fieldStyles, "min-h-11 pe-12")} />
        <PasswordInputToggle
          aria-label="Show password"
          className="absolute inset-y-0 inset-e-0 grid w-11 place-items-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50"
        >
          {({ visible }) =>
            visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />
          }
        </PasswordInputToggle>
      </Root>
    </Field>
  );
});
