"use client";

import { lazy, memo, Suspense, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs } from "@/hangry/components/tabs";
import { Search } from "lucide-react";
import type { CommandItem } from "@/hangry/components/command";
import * as motion from "motion/react-client";

const CommandDialog = lazy(() =>
  import("@/components/command-dialog").then((module) => ({ default: module.CommandDialog })),
);

export const CatalogSearchControl = memo(function CatalogSearchControl({
  items,
}: {
  items: readonly CommandItem[];
}) {
  const id = useId();
  const layoutId = `${id}-catalog-command`;
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.repeat ||
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== "k"
      ) {
        return;
      }
      if (!open && document.querySelector("dialog:modal")) return;
      event.preventDefault();
      setLoaded(true);
      setOpen((current) => !current);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <motion.button
        ref={triggerRef}
        layoutId={layoutId}
        type="button"
        aria-label="Search catalog"
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
        className="ml-auto inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground transition-colors hover:bg-secondary/15 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring dark:bg-[#1f1f1f]"
      >
        <Search aria-hidden="true" className="size-4" />
      </motion.button>
      {loaded && (
        <Suspense fallback={<output className="sr-only">Loading search…</output>}>
          <CommandDialog
            id={id}
            layoutId={layoutId}
            open={open}
            onClose={() => setOpen(false)}
            onClosed={() => triggerRef.current?.focus()}
            items={items}
            onSelect={(item) => router.push(item.id)}
          />
        </Suspense>
      )}
    </>
  );
});

export const CatalogTabs = memo(function CatalogTabs({
  filters,
  children,
}: {
  filters: string[];
  children: ReactNode;
}) {
  const searchParams = useSearchParams();
  const requested = searchParams.get("type");
  const selected = requested && filters.includes(requested) ? requested : "All";

  return (
    <Tabs
      value={selected}
      onValueChange={(value) => {
        const url = new URL(window.location.href);
        if (value === "All") url.searchParams.delete("type");
        else url.searchParams.set("type", value);
        window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
      }}
      className="mt-8"
    >
      {children}
    </Tabs>
  );
});
