"use client";

import { createContext, memo, type ReactNode, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

type Destination = { name: string; href: string };
export const PreviewControls = createContext<ReactNode>(null);

function ownsArrowKeys(target: EventTarget | null) {
  return (
    target instanceof Element &&
    ((target instanceof HTMLElement && target.isContentEditable) ||
      target.closest(
        '[role="grid"], [role="tree"], [role="slider"], [aria-roledescription="carousel"], input, textarea, select, audio, video, dialog, [role="dialog"], [role="menu"], [role="tablist"], [role="listbox"], [role="combobox"], [role="radiogroup"], [role="toolbar"]',
      ))
  );
}

const PreviewNavigation = memo(function PreviewNavigation({
  label,
  children,
  previous,
  next,
}: Readonly<{ label: string; children?: ReactNode; previous: Destination; next: Destination }>) {
  const left = useRef<HTMLAnchorElement>(null);
  const right = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    function navigate(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        ownsArrowKeys(event.target)
      )
        return;
      event.preventDefault();
      const link = event.key === "ArrowLeft" ? left : right;
      link.current?.click();
    }
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, []);

  return (
    <nav
      aria-label={`Browse ${label}s`}
      className="absolute right-8 bottom-8 z-20 flex gap-1 rounded-xl border border-border bg-card p-1 shadow-sm"
    >
      {children}
      <Link
        className={buttonVariants({ size: "icon-lg", variant: "outline" })}
        href={previous.href}
        scroll={false}
        ref={left}
        aria-keyshortcuts="ArrowLeft"
        title={`Previous ${label} (←)`}
        aria-label={`Previous ${label}, ${previous.name}`}
      >
        <ChevronLeft aria-hidden="true" />
      </Link>
      <Link
        className={buttonVariants({ size: "icon-lg", variant: "outline" })}
        href={next.href}
        scroll={false}
        ref={right}
        aria-keyshortcuts="ArrowRight"
        title={`Next ${label} (→)`}
        aria-label={`Next ${label}, ${next.name}`}
      >
        <ChevronRight aria-hidden="true" />
      </Link>
    </nav>
  );
});

export default PreviewNavigation;
