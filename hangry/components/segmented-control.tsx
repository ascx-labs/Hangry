import { memo, type ChangeEventHandler, type ReactNode } from "react";

type SegmentedControlProps = Readonly<{
  label: string;
  name: string;
  options: readonly { value: string; label: ReactNode; disabled?: boolean }[];
  defaultValue?: string;
  value?: string;
  disabled?: boolean;
  required?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
}>;

export const SegmentedControl = memo(function SegmentedControl({
  label,
  name,
  options,
  defaultValue,
  value,
  disabled,
  required,
  onChange,
}: SegmentedControlProps) {
  return (
    <fieldset disabled={disabled} className="min-w-0">
      <legend className="mb-2 typography-label">{label}</legend>
      <div className="flex flex-wrap gap-1 rounded-xl bg-muted p-1">
        {options.map((option) => (
          <label
            key={option.value}
            className="relative flex min-h-10 min-w-0 flex-auto cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-center text-sm font-medium wrap-anywhere text-muted-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-ring has-disabled:cursor-not-allowed has-disabled:opacity-50"
          >
            <input
              className="sr-only"
              type="radio"
              name={name}
              value={option.value}
              disabled={option.disabled}
              required={required}
              checked={value === undefined ? undefined : value === option.value}
              defaultChecked={value === undefined ? defaultValue === option.value : undefined}
              onChange={onChange}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
});
