import { memo, type ComponentProps } from "react";
import { cn } from "cn";
import { fieldStyles } from "../lib/form-control-styles";

export const Textarea = memo(function Textarea({
  className,
  ...props
}: ComponentProps<"textarea">) {
  return <textarea {...props} className={cn(fieldStyles, "min-h-28 resize-y", className)} />;
});
