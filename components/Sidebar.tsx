"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, PanelLeft, PanelLeftClose } from "lucide-react";
import {
  memo,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, LazyMotion, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { NavLine } from "@/hangry/components/nav-line";
import sounds from "@/app/(docs)/sound/sounds.json";
import sidebarData from "@/data/sidebar.json";
import { browseSection } from "@/data/Navlinks";
import type { RegistryCategory } from "@/lib/registry";
import ThemeToggle from "@/components/theme-toggle";
import Logo from "@/components/ui/Logo";
import { Outline } from "@/hangry/components/outline";
import { OutlineTrail } from "@/hangry/components/outline-trail";
import {
  getSidebarOpen,
  getServerSidebarOpen,
  setSidebarOpen,
  subscribeSidebarOpen,
} from "@/lib/sidebar-state";

import { Button } from "@/hangry/components/button";
import { Kbd } from "@/hangry/components/kbd";
const CommandDialog = lazy(() =>
  import("@/components/command-dialog").then((module) => ({ default: module.CommandDialog })),
);

export type SidebarCategory = RegistryCategory | "sound";
const categories = {
  ...sidebarData.categories,
  sound: {
    title: "Sound",
    items: sounds.map(({ name, slug, description, group }) => ({
      label: name,
      slug,
      description,
      group,
    })),
  },
};

const commandItems = [
  ...Object.entries(categories).flatMap(([category, config]) =>
    config.items.map((item) => ({
      id: `/${category}/${item.slug}`,
      label: item.label,
      group: config.title,
      keywords: [item.description],
    })),
  ),
];

const loadFeatures = () => import("./ui/sidebar-motion-features").then((module) => module.default);
let mobileSidebarOpen = false;

function Navigation({
  category,
  collapsed = false,
}: Readonly<{ category: SidebarCategory; collapsed?: boolean }>) {
  const pathname = usePathname();
  const categoryConfig = categories[category as keyof typeof categories];
  const toLinks = (entries: { label: string; slug: string; description?: string }[]) =>
    entries.map(({ label, slug, description }) => ({
      label,
      description,
      href: `/${category}/${slug}`,
    }));
  const entries: { label: string; slug: string; description?: string; group?: string }[] =
    categoryConfig?.items ?? [];
  const groupTitles = [
    ...new Set(entries.flatMap((item) => (item.group ? [item.group] : []))),
  ].sort((a, b) => a.localeCompare(b));
  const sections = categoryConfig?.items.length
    ? [
        {
          title: categoryConfig.title,
          links: toLinks(collapsed ? entries : entries.filter((item) => !item.group)).sort((a, b) =>
            a.label.localeCompare(b.label),
          ),
        },
      ]
    : [
        {
          title: browseSection.sidebarLabel,
          links: browseSection.links
            .map(({ label, href, description }) => ({ label, href, description }))
            .sort((a, b) => a.label.localeCompare(b.label)),
        },
      ];
  if (collapsed) {
    return (
      <div aria-label="Documentation navigation" className="flex min-h-0 flex-1 flex-col gap-6">
        {sections.map((section) => {
          const active = section.links.find((link) => pathname === link.href);
          return (
            <div
              key={section.title}
              className="absolute top-1/2 left-0 -translate-y-1/2"
              style={{ height: section.links.length * 18 }}
            >
              <NavLine
                variant="contained"
                size="sm"
                items={section.links.map((link) => ({
                  id: link.href,
                  label: link.label,
                  href: link.href,
                  card: { title: link.label, description: link.description },
                }))}
                activeId={active?.href ?? ""}
                className="pointer-events-auto gap-4!"
              />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-6">
      {sections.map((section) => {
        const links = section.links.map((link) => ({
          id: link.href,
          label: link.label,
          href: link.href,
        }));
        return (
          <div
            key={section.title}
            className="min-h-0 scrollbar-none overflow-y-auto [&::-webkit-scrollbar]:hidden"
          >
            {links.length > 0 && groupTitles.length === 0 && (
              <Outline
                title={section.title}
                variant="sidebar"
                items={links}
                className="w-full pl-2"
              />
            )}
            {section.title === categoryConfig?.title && groupTitles.length > 0 && (
              <OutlineTrail
                title={section.title}
                items={[
                  ...links,
                  ...groupTitles.flatMap((title) => {
                    const groupLinks = toLinks(entries.filter((item) => item.group === title)).sort(
                      (a, b) => a.label.localeCompare(b.label),
                    );
                    return [
                      { id: `group-${title}`, label: title },
                      ...groupLinks.map((link) => ({
                        id: link.href,
                        label: link.label,
                        href: link.href,
                        indent: true,
                      })),
                    ];
                  }),
                ]}
                className="w-full pl-2 [&>h2]:hidden"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Sidebar({
  category,
  className = "",
}: Readonly<{ category: SidebarCategory; className?: string }>) {
  const router = useRouter();
  const pathname = usePathname();
  const previewRoute = pathname.split("/").filter(Boolean).length > 1;

  const command = useSidebarCommand();
  const { commandLoaded, commandId, commandOpen, commandOrigin, setCommandOpen, commandTrigger } =
    command;
  const readDesktopOpen = useCallback(() => getSidebarOpen(!previewRoute), [previewRoute]);
  const desktopOpen = useSyncExternalStore(
    subscribeSidebarOpen,
    readDesktopOpen,
    getServerSidebarOpen,
  );
  const reducedMotion = useReducedMotion();
  return (
    <>
      {commandLoaded ? (
        <Suspense fallback={<output className="sr-only">Loading command menu…</output>}>
          <CommandDialog
            id={commandId}
            open={commandOpen}
            layoutId={commandOrigin}
            onClose={() => setCommandOpen(false)}
            onClosed={() => commandTrigger.current?.focus()}
            items={commandItems}
            onSelect={(item) => router.push(item.id)}
          />
        </Suspense>
      ) : null}
      <LazyMotion features={loadFeatures} strict>
        <AnimatePresence initial={false} mode="wait">
          {desktopOpen ? (
            <m.aside
              key="expanded"
              data-preview-sidebar={previewRoute ? "expanded" : undefined}
              layout
              layoutRoot
              initial={false}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.24, ease: "easeOut" }}
              className={`sticky top-0 hidden h-dvh w-70 shrink-0 scrollbar-none flex-col overflow-y-auto sidebar-surface px-4 py-6 text-sidebar-foreground [--surface-color:var(--sidebar)] md:flex [&::-webkit-scrollbar]:hidden ${className}`}
            >
              <SidebarHeader /> <SidebarActions category={category} command={command} />
              <Navigation category={category} />
            </m.aside>
          ) : (
            <m.aside
              key="collapsed"
              data-preview-sidebar={previewRoute || undefined}
              layout
              layoutRoot
              aria-label="Collapsed sidebar"
              className="sticky top-0 z-40 hidden h-dvh w-16 shrink-0 md:flex"
            >
              <CollapsedNavigation category={category} previewRoute={previewRoute} />
            </m.aside>
          )}
        </AnimatePresence>
        <MobileNavigation category={category} command={command} previewRoute={previewRoute} />{" "}
      </LazyMotion>
    </>
  );
}

function useMobileSidebar() {
  const mobileSidebar = useRef<HTMLDetailsElement>(null);
  const attachMobileSidebar = useCallback((sidebar: HTMLDetailsElement | null) => {
    mobileSidebar.current = sidebar;
    if (sidebar) sidebar.open = mobileSidebarOpen;
  }, []);
  const closeMobileSidebar = useCallback(() => {
    const sidebar = mobileSidebar.current;
    if (!sidebar?.open) return;
    sidebar.open = false;
    sidebar.querySelector("summary")?.focus();
  }, []);
  useEffect(() => {
    const dismiss = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.key !== "Escape" ||
        !(event.target instanceof Node) ||
        !mobileSidebar.current?.contains(event.target)
      )
        return;
      event.preventDefault();
      closeMobileSidebar();
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [closeMobileSidebar]);
  return attachMobileSidebar;
}
function useSidebarCommand() {
  const commandId = useId();
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandLoaded, setCommandLoaded] = useState(false);
  const [commandOrigin, setCommandOrigin] = useState<string>();
  const commandLayoutId = `${commandId}-surface`;
  const commandTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.repeat ||
        !(event.metaKey || event.ctrlKey) ||
        !["k", "p"].includes(event.key.toLowerCase())
      )
        return;
      if (!commandOpen && document.querySelector("dialog:modal")) return;
      event.preventDefault();
      if (!commandOpen) {
        setCommandLoaded(true);
        commandTrigger.current =
          Array.from(
            document.querySelectorAll<HTMLButtonElement>(
              'button[aria-label="Search documentation"]',
            ),
          ).find((button) => button.getClientRects().length > 0) ?? null;
        setCommandOrigin(commandTrigger.current?.closest("aside") ? commandLayoutId : undefined);
      }
      setCommandOpen(!commandOpen);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, commandLayoutId]);
  function openCommand(button: HTMLButtonElement, mobile: boolean) {
    setCommandLoaded(true);
    commandTrigger.current = button;
    setCommandOrigin(mobile ? undefined : commandLayoutId);
    setCommandOpen(true);
  }
  return {
    commandLoaded,
    commandId,
    commandOpen,
    commandOrigin,
    setCommandOpen,
    commandTrigger,
    commandLayoutId,
    openCommand,
  };
}
const SidebarActions = memo(function SidebarActions({
  mobile = false,
  category,
  command,
}: {
  mobile?: boolean;
  category: SidebarCategory;
  command: ReturnType<typeof useSidebarCommand>;
}) {
  const { commandId, commandOpen, commandLayoutId, openCommand } = command;
  const reducedMotion = useReducedMotion();
  const pageLabel = categories[category as keyof typeof categories]?.title ?? "Library";
  return (
    <div className="mb-4 flex shrink-0 items-center gap-2">
      <details
        className="group/category relative mr-auto min-w-0"
        ref={(details) => {
          if (!details) return;
          function close(event: KeyboardEvent) {
            if (event.key !== "Escape" || !details?.open) return;
            event.preventDefault();
            details.open = false;
            details.querySelector("summary")?.focus();
          }
          details.addEventListener("keydown", close);
          return () => details.removeEventListener("keydown", close);
        }}
      >
        <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-md bg-sidebar-foreground/20 px-2 py-1 text-sm font-medium hover:bg-sidebar-foreground/25 focus-visible:outline-2 focus-visible:outline-sidebar-ring [&::-webkit-details-marker]:hidden">
          <span className="truncate">{pageLabel}</span>
          <ChevronDown
            size={14}
            aria-hidden="true"
            className="shrink-0 group-open/category:rotate-180"
          />
        </summary>
        <nav
          aria-label="Browse categories"
          className="absolute top-full left-0 z-10 mt-1 min-w-32 rounded-md border border-sidebar-border bg-card p-1 shadow-lg"
        >
          {browseSection.links
            .filter(({ href }) => href !== `/${category}`)
            .map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="block rounded-sm px-2 py-1.5 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-sidebar-ring"
                onClick={(event) => {
                  const menu = event.currentTarget.closest("details");
                  if (menu) menu.open = false;
                }}
              >
                {label}
              </Link>
            ))}
        </nav>
      </details>
      <m.div
        layoutId={!mobile && !reducedMotion ? commandLayoutId : undefined}
        transition={{ layout: { duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] } }}
        className={commandOpen && !mobile ? "invisible!" : undefined}
      >
        <Button
          variant="ghost"
          aria-label="Search documentation"
          aria-haspopup="dialog"
          aria-controls={commandId}
          aria-keyshortcuts="Meta+K Control+K"
          onClick={(event) => {
            openCommand(event.currentTarget, mobile);
          }}
          className="h-9 min-h-9! p-1! font-normal"
        >
          <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-1">
            <Kbd label="⌘" className="min-h-6! px-1.5" />
            <Kbd label="K" className="min-h-6! px-1.5" />
          </span>
        </Button>
      </m.div>
      <ThemeToggle />
    </div>
  );
});

const MobileNavigation = memo(function MobileNavigation({
  category,
  command,
  previewRoute,
}: {
  category: SidebarCategory;
  command: ReturnType<typeof useSidebarCommand>;
  previewRoute: boolean;
}) {
  const attachMobileSidebar = useMobileSidebar();
  return (
    <details
      ref={attachMobileSidebar}
      onToggle={(event) => {
        mobileSidebarOpen = event.currentTarget.open;
      }}
      data-preview-sidebar={previewRoute || undefined}
      className="group sidebar-surface text-sidebar-foreground [--surface-color:var(--sidebar)] md:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 focus-visible:outline-2 focus-visible:outline-sidebar-ring [&::-webkit-details-marker]:hidden">
        <PanelLeft size={20} aria-hidden="true" />
        <span className={previewRoute ? "sr-only" : "flex-1 text-sm font-semibold"}>
          Library navigation
        </span>
        <ChevronDown
          size={18}
          aria-hidden="true"
          className={
            previewRoute
              ? "hidden"
              : "transition-transform group-open:rotate-180 motion-reduce:transition-none"
          }
        />
      </summary>
      <div className="max-h-[75dvh] scrollbar-none overflow-y-auto px-4 pb-6 [&::-webkit-scrollbar]:hidden">
        <SidebarActions mobile category={category} command={command} />
        <Navigation category={category} />
      </div>
    </details>
  );
});
const SidebarHeader = memo(function SidebarHeader() {
  const reducedMotion = useReducedMotion();
  return (
    <m.div
      initial={reducedMotion ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.18 }}
      className="mb-6 flex shrink-0 items-center gap-2"
    >
      <Link href="/" aria-label="Hangry UI home" className="mr-auto">
        <Logo variant="wordmark" className="w-28" />
      </Link>
      <div className="flex shrink-0 items-center gap-1">
        <m.button
          type="button"
          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          title="Close sidebar"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring motion-reduce:transition-none"
        >
          <PanelLeftClose size={22} aria-hidden="true" />
        </m.button>
      </div>
    </m.div>
  );
});

const CollapsedNavigation = memo(function CollapsedNavigation({
  category,
  previewRoute,
}: {
  category: SidebarCategory;
  previewRoute: boolean;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-y-0 left-0 flex min-h-0 w-16 flex-col gap-2 px-0 py-6">
      <m.button
        type="button"
        whileTap={reducedMotion ? undefined : { scale: 0.96 }}
        onClick={() => setSidebarOpen(true)}
        tabIndex={0}
        aria-label="Open sidebar"
        title="Open sidebar"
        className="group/toggle pointer-events-auto relative ml-3 inline-flex size-10 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors duration-200 ease-out hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring motion-reduce:transition-none"
      >
        {!previewRoute && (
          <span
            aria-hidden="true"
            className="scale-100 opacity-100 transition-[opacity,transform] duration-200 ease-out group-hover/toggle:scale-90 group-hover/toggle:opacity-0 group-focus-visible/toggle:scale-90 group-focus-visible/toggle:opacity-0 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <Logo variant="logo" className="size-8" />
          </span>
        )}
        <PanelLeft
          size={20}
          aria-hidden="true"
          className={
            previewRoute
              ? undefined
              : "absolute scale-90 opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover/toggle:scale-100 group-hover/toggle:opacity-100 group-focus-visible/toggle:scale-100 group-focus-visible/toggle:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
          }
        />
      </m.button>
      {!previewRoute && <Navigation category={category} collapsed />}
    </div>
  );
});
