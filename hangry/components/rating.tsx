import { memo, type ChangeEventHandler } from "react";
import { Star } from "lucide-react";

type RatingProps = Readonly<{
  label: string;
  name: string;
  defaultValue?: number;
  value?: number;
  disabled?: boolean;
  required?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
}>;

export const Rating = memo(function Rating({
  label,
  name,
  defaultValue,
  value,
  required,
  disabled,
  onChange,
}: RatingProps) {
  return (
    <fieldset disabled={disabled} className="min-w-0 disabled:opacity-50">
      <legend className="mb-2 typography-label">{label}</legend>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((score) => (
          <label
            key={score}
            className="grid size-11 min-w-0 cursor-pointer place-items-center rounded-md text-muted-foreground has-checked:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-ring has-disabled:cursor-not-allowed [&:has(input:checked)_svg]:fill-current [&:has(~_label_input:checked)]:text-foreground [&:has(~_label_input:checked)_svg]:fill-current"
          >
            <input
              className="sr-only"
              type="radio"
              name={name}
              value={score}
              required={required}
              checked={value === undefined ? undefined : value === score}
              defaultChecked={value === undefined ? defaultValue === score : undefined}
              onChange={onChange}
            />
            <span className="sr-only">
              {score} {score === 1 ? "star" : "stars"}
            </span>
            <Star aria-hidden="true" className="size-7 max-w-full" strokeWidth={1.5} />
          </label>
        ))}
      </div>
    </fieldset>
  );
});
