"use client";

import { memo, type ComponentProps } from "react";
import {
  Progress as Root,
  ProgressLabel,
  ProgressValue,
  ProgressTrack,
  ProgressIndicator,
} from "@ui-sdk/react/progress";
import { cn } from "cn";

type ProgressProps = Omit<ComponentProps<typeof Root>, "children" | "className" | "value"> & {
  label: string;
  value: number;
  className?: string;
};

export const Progress = memo(function Progress({ label, className, ...props }: ProgressProps) {
  return (
    <Root {...props} className={cn("grid min-w-0 gap-3 text-foreground", className)}>
      <div className="flex items-center justify-between gap-3 text-sm font-medium">
        <ProgressLabel>{label}</ProgressLabel>
        <ProgressValue className="text-muted-foreground tabular-nums" />
      </div>
      <ProgressTrack className="h-2 overflow-hidden rounded-full bg-muted-foreground/40">
        <ProgressIndicator className="h-full rounded-full bg-primary" />
      </ProgressTrack>
    </Root>
  );
});
