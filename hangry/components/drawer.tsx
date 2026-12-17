"use client";
import { usePanelMotion } from "../lib/use-panel-motion";
import { memo } from "react";
import {
  Drawer as Root,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
  DrawerBackdrop,
} from "@ui-sdk/react/drawer";
import { type ReactNode } from "react";

type DrawerProps = Readonly<{
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
}>;
export const Drawer = memo(function Drawer({ label, title, description, children }: DrawerProps) {
  const panel = usePanelMotion("drawer");
  const backdrop = usePanelMotion("backdrop");
  return (
    <Root>
      <DrawerTrigger className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-input bg-card shadow-sm px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
        {label}
      </DrawerTrigger>
      <DrawerBackdrop render={backdrop} className="fixed inset-0 z-40 bg-foreground/20" />
      <DrawerContent
        render={panel}
        className="fixed inset-x-0 bottom-0 z-50 mx-auto grid max-h-[85dvh] max-w-lg gap-3 overflow-auto rounded-t-2xl border border-border bg-card p-5!"
      >
        <span aria-hidden="true" className="mx-auto h-1 w-10 rounded-full bg-muted-foreground/50" />
        <DrawerTitle className="typography-section-title">{title}</DrawerTitle>
        <DrawerDescription className="typography-body">{description}</DrawerDescription>
        {children}
        <DrawerClose className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-input bg-card shadow-sm px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
          Close
        </DrawerClose>
      </DrawerContent>
    </Root>
  );
});
