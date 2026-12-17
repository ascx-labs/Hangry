"use client";
import { memo } from "react";
import { Separator as Root } from "@ui-sdk/react/separator";

type SeparatorProps = Readonly<{ orientation?: "horizontal" | "vertical"; decorative?: boolean }>;
export const Separator = memo(function Separator({ orientation, decorative }: SeparatorProps) {
  return (
    <Root
      orientation={orientation}
      decorative={decorative}
      className={orientation === "vertical" ? "h-full w-px bg-border" : "h-px w-full bg-border"}
    />
  );
});
