import { memo, type ComponentProps, type ReactNode } from "react";
import { cn } from "cn";
import { choiceStyles } from "../lib/form-control-styles";

type RadioGroupProps = Omit<ComponentProps<"fieldset">, "children" | "name" | "onChange"> & {
  legend: ReactNode;
  name: string;
  options: readonly { value: string; label: ReactNode; disabled?: boolean }[];
  required?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: ComponentProps<"input">["onChange"];
};

export const RadioGroup = memo(function RadioGroup({
  legend,
  name,
  options,
  required,
  value,
  defaultValue,
  onChange,
  className,
  ...props
}: RadioGroupProps) {
  return (
    <fieldset {...props} className={cn("min-w-0 text-foreground", className)}>
      <legend className="mb-2 text-sm font-medium">{legend}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex min-h-10 cursor-pointer items-center gap-3 text-sm has-disabled:cursor-not-allowed has-disabled:text-muted-foreground"
        >
          <input
            type="radio"
            className={cn(
              choiceStyles,
              "rounded-full checked:before:size-2 checked:before:rounded-full checked:before:bg-current",
            )}
            name={name}
            value={option.value}
            required={required}
            disabled={option.disabled}
            checked={value === undefined ? undefined : value === option.value}
            defaultChecked={value === undefined ? defaultValue === option.value : undefined}
            onChange={onChange}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
});
