"use client";

import { memo, useEffect, useId, useRef, useSyncExternalStore } from "react";

const noSubscription = () => () => {};
type Props = {
  label?: string;
  links?: readonly { href: string; title: string; description?: string }[];
};

export const NavigationDropdown = memo(function NavigationDropdown({
  label = "Products",
  links = [
    { title: "Components", href: "/components", description: "Explore the UI library" },
    { title: "Shaders", href: "/shader", description: "Browse backgrounds" },
  ],
}: Props) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const listeners = useRef<AbortController | null>(null);
  const supportsPopover = useSyncExternalStore(
    noSubscription,
    () => "showPopover" in HTMLElement.prototype,
    () => false,
  );
  useEffect(() => {
    return () => listeners.current?.abort();
  }, []);
  function focusLink(index: number) {
    const anchors = panel.current?.querySelectorAll("a");
    if (anchors?.length) anchors[(index + anchors.length) % anchors.length].focus();
  }
  const items = (
    <ul className="grid gap-1 sm:grid-cols-2">
      {links.map(({ title, href, description }, index) => (
        <li key={href}>
          <a
            href={href}
            className="block rounded-md p-3 wrap-break-word hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
            onClick={() => panel.current?.hidePopover()}
            onKeyDown={(event) => {
              if (!supportsPopover) return;
              if (event.key === "Escape") {
                panel.current?.hidePopover();
                trigger.current?.focus();
                return;
              }
              const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
              if (step) {
                event.preventDefault();
                focusLink(index + step);
              }
            }}
          >
            <span className="font-medium">{title}</span>
            {description ? <span className="block typography-body">{description}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
  if (!supportsPopover) {
    return (
      <details
        className="max-w-full"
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
        <summary className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
          {label}
        </summary>
        <div className="rounded-lg border border-border bg-popover p-2 text-popover-foreground">
          {items}
        </div>
      </details>
    );
  }
  return (
    <>
      <button
        type="button"
        ref={trigger}
        popoverTarget={id}
        className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          event.preventDefault();
          panel.current?.showPopover();
          focusLink(event.key === "ArrowDown" ? 0 : -1);
        }}
      >
        {label} <span aria-hidden="true">⌄</span>
      </button>
      <div
        popover="auto"
        style={{ margin: 0 }}
        id={id}
        ref={panel}
        className="fixed inset-auto m-0 w-[min(30rem,calc(100vw-1rem))] overflow-auto rounded-lg border border-border bg-popover p-2 text-popover-foreground shadow-lg"
        onToggle={(event) => {
          const menu = event.currentTarget;
          listeners.current?.abort();
          if (!menu.matches(":popover-open")) return;
          const place = () => {
            if (!trigger.current) return;
            const rect = trigger.current.getBoundingClientRect();
            const below = innerHeight - rect.bottom - 12;
            const above = rect.top - 12;
            const up = below < menu.scrollHeight && above > below;
            menu.style.maxHeight = Math.max(0, up ? above : below) + "px";
            menu.style.left =
              Math.max(
                8,
                Math.min(
                  rect.left + (rect.width - menu.offsetWidth) / 2,
                  document.documentElement.clientWidth - menu.offsetWidth - 8,
                ),
              ) + "px";
            menu.style.top = (up ? rect.top - menu.offsetHeight - 4 : rect.bottom + 4) + "px";
          };
          place();
          const controller = new AbortController();
          listeners.current = controller;
          const options = { signal: controller.signal, capture: true };
          window.addEventListener("resize", place, options);
          window.addEventListener("scroll", place, options);
        }}
      >
        {items}
      </div>
    </>
  );
});
