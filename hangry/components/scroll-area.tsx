"use client";
import { memo } from "react";
import {
  ScrollArea as Root,
  ScrollAreaViewport,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
} from "@ui-sdk/react/scroll-area";
import { type ReactNode } from "react";

type ScrollAreaProps = Readonly<{ label: string; children: ReactNode; height?: number }>;
export const ScrollArea = memo(function ScrollArea({ label, children, height }: ScrollAreaProps) {
  return (
    <Root className="relative w-full overflow-hidden rounded-lg border border-border bg-card">
      <ScrollAreaViewport
        render={<section />}
        aria-label={label}
        style={{ height: height ?? 220 }}
        className="overflow-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      >
        <ScrollAreaContent className="p-4">{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar className="absolute inset-y-1 right-1 w-1.5 rounded-full bg-transparent">
        <ScrollAreaThumb className="w-full rounded-full bg-muted-foreground/50 hover:bg-muted-foreground" />
      </ScrollAreaScrollbar>
    </Root>
  );
});
