import { memo, type ComponentProps } from "react";
import { cn } from "cn";
import { choiceStyles } from "../lib/form-control-styles";

export const Checkbox = memo(function Checkbox({
  className,
  ...props
}: Omit<ComponentProps<"input">, "type" | "size">) {
  return <input {...props} type="checkbox" className={cn(choiceStyles, className)} />;
});
