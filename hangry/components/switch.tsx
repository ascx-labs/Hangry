import { memo, type ComponentProps } from "react";
import { cn } from "cn";

type SwitchProps = Omit<ComponentProps<"input">, "type" | "role" | "size" | "aria-checked">;

export const Switch = memo(function Switch({ className, ...props }: SwitchProps) {
  return (
    <input
      {...props}
      type="checkbox"
      {...{ switch: "" }}
      role="switch"
      className={cn(
        "h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full border border-border bg-muted p-0.5 shadow-inner checked:border-primary checked:bg-primary",
        "before:block before:size-4.5 before:rounded-full before:bg-muted-foreground before:shadow-xs checked:before:ms-auto checked:before:bg-primary-foreground",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 forced-colors:appearance-auto forced-colors:before:hidden",
        className,
      )}
    />
  );
});
