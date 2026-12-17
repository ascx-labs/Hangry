"use client";

import { memo, type ComponentProps } from "react";
import {
  Slider as Root,
  SliderValue,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from "@ui-sdk/react/slider";
import { cn } from "cn";

type SliderProps = Omit<
  ComponentProps<typeof Root<number>>,
  "children" | "className" | "orientation"
> & { label: string; className?: string };

export const Slider = memo(function Slider({ label, className, ...props }: SliderProps) {
  return (
    <Root
      {...props}
      aria-label={label}
      className={cn("min-w-0 text-foreground data-disabled:opacity-50", className)}
    >
      <div className="flex items-center justify-between gap-3 text-sm font-medium">
        <span>{label}</span>
        <SliderValue className="text-muted-foreground tabular-nums" />
      </div>
      <SliderControl className="flex h-11 w-full touch-none items-center px-2">
        <SliderTrack className="relative h-1.5 w-full rounded-full bg-muted-foreground/40">
          <SliderIndicator className="absolute h-full rounded-full bg-primary" />
          <SliderThumb
            aria-label={label}
            className="size-5 rounded-full border-2 border-primary bg-background shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
          />
        </SliderTrack>
      </SliderControl>
    </Root>
  );
});
