"use client";

import { lazy, memo, Suspense, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs, TabsContent } from "@/hangry/components/tabs";
import { Search } from "lucide-react";
import type { CommandItem } from "@/hangry/components/command";
import Image from "next/image";
import Link from "next/link";
import { AspectRatio } from "@/hangry/components/aspect-ratio";
import SharedPreviewLayout from "./shared-preview-layout";
import type { RegistryCategory } from "@/lib/registry";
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
        className="ml-auto inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
      >
        <Search aria-hidden="true" className="size-4" />
      </motion.button>
      {Boolean(loaded) && (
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
  category,
  filters,
  children,
}: Readonly<{
  category: RegistryCategory;
  filters: CatalogGroup[];
  children: ReactNode;
}>) {
  const searchParams = useSearchParams();
  const requested = searchParams.get("type");
  const selected = filters.find((group) => group.title === requested) ?? filters[0];

  return (
    <Tabs
      value={selected.title}
      onValueChange={(value) => {
        const url = new URL(window.location.href);
        if (value === "All") url.searchParams.delete("type");
        else url.searchParams.set("type", value);
        window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
      }}
      className="mt-8"
    >
      {children}
      {filters.map((group) => (
        <TabsContent key={group.title} value={group.title}>
          {group === selected && <CatalogGrid category={category} group={group} />}
        </TabsContent>
      ))}
    </Tabs>
  );
});

type CatalogGroup = {
  title: string;
  items: { name: string; title: string; href: string; gpu: boolean }[];
};

// Match the container padding and the outer and inner grid gutters.
const previewSizes =
  "auto, (min-width: 1280px) 368px, (min-width: 1024px) calc(33.33vw - 58px), (min-width: 768px) calc(50vw - 64px), (min-width: 640px) calc(50vw - 40px), calc(100vw - 32px)";

const desktopGutters = [
  "lg:border-l-0 lg:pr-8 lg:pl-0",
  "lg:border-l lg:border-border lg:px-8",
  "lg:border-l lg:border-border lg:pr-0 lg:pl-8",
];

const CatalogGrid = memo(function CatalogGrid({
  category,
  group,
}: Readonly<{ category: RegistryCategory; group: CatalogGroup }>) {
  return (
    <section className="mt-12 first:mt-0" aria-label={group.title}>
      <ul className="mt-6 grid items-stretch gap-x-0 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {group.items.map((item, index) => (
          <li
            key={item.name}
            className={`min-w-0 ${index % 2 === 1 ? "sm:border-l sm:border-border sm:pl-6" : "sm:pr-6"} ${desktopGutters[index % 3]}`}
          >
            <Link href={item.href} className="flex h-full flex-col">
              <SharedPreviewLayout
                className="pointer-events-auto! opacity-100!"
                layoutId={
                  category === "components" ? `catalog-preview-${category}-${item.name}` : undefined
                }
              >
                <AspectRatio
                  ratio={16 / 9}
                  className="overflow-hidden rounded-lg border border-border bg-background"
                >
                  <Image
                    src={`/previews/${item.name}.png`}
                    alt={`${item.title} ${category === "shader" && item.gpu ? "vgpu WebGPU shader" : "React component"} preview`}
                    fill
                    sizes={previewSizes}
                    className={`size-full object-cover ${category === "shader" ? "hidden dark:block" : ""}`}
                  />
                  {category === "shader" && (
                    <Image
                      src={`/previews/light/${item.name}.png`}
                      alt={`${item.title} light mode preview`}
                      fill
                      sizes={previewSizes}
                      className="size-full object-cover dark:hidden"
                    />
                  )}
                </AspectRatio>
              </SharedPreviewLayout>
              <h3 className="mt-5 typography-section-title">{item.title}</h3>
              {category === "shader" && (
                <p className="mt-2 text-sm/6 text-muted-foreground">
                  {item.gpu ? "vgpu · React · WebGPU" : "React · CSS / SVG"}
                </p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
});
