import { memo, type ComponentProps } from "react";
import { cn } from "cn";
import { choiceStyles } from "../lib/form-control-styles";

export const Checkbox = memo(function Checkbox({
  className,
  ...props
}: Omit<ComponentProps<"input">, "type" | "size">) {
  return (
    <input
      {...props}
      type="checkbox"
      className={cn(
        choiceStyles,
        "rounded-md checked:before:h-2.5 checked:before:w-1.5 checked:before:-translate-y-px checked:before:rotate-45 checked:before:border-r-2 checked:before:border-b-2 indeterminate:border-primary indeterminate:bg-primary indeterminate:before:h-0.5 indeterminate:before:w-2.5 indeterminate:before:bg-current",
        className,
      )}
    />
  );
});
