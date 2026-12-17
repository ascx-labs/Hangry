import { memo, type ComponentProps } from "react";
import { cn } from "cn";
import { fieldStyles } from "../lib/form-control-styles";

export const Input = memo(function Input({ className, ...props }: ComponentProps<"input">) {
  return <input {...props} className={cn(fieldStyles, "min-h-11", className)} />;
});
