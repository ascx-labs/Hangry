"use client";

import { memo, useEffect, useId, useRef, useState, type ComponentProps } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Search } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/hangry/components/button";
import { Kbd } from "@/hangry/components/kbd";
import { ThemeSwitcher } from "@/hangry/components/theme-switcher";
import Logo from "@/components/ui/Logo";

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  keywords?: readonly string[];
  shortcut?: string;
  disabled?: boolean;
}

export interface CommandProps extends Omit<ComponentProps<"div">, "onSelect"> {
  items?: readonly CommandItem[];
  onSelect?: (item: CommandItem) => void;
  placeholder?: string;
  label?: string;
  emptyMessage?: string;
}

const DEFAULT_ITEMS: readonly CommandItem[] = [
  {
    id: "components",
    label: "Components",
    group: "Components",
    shortcut: "G C",
  },
  { id: "blocks", label: "Blocks", group: "Blocks", shortcut: "G B" },
  { id: "shaders", label: "Shaders", group: "Shaders", shortcut: "G S" },
  { id: "bookmarks", label: "Bookmarks", group: "Menu", shortcut: "G M" },
  {
    id: "insights",
    label: "Insights",
    group: "Menu",
    shortcut: "G I",
    disabled: true,
  },
];

export const Command = memo(function Command({
  items = DEFAULT_ITEMS,
  onSelect,
  placeholder = "Type a command or search…",
  label = "Search commands",
  emptyMessage = "No commands found.",
  className,
  ...props
}: CommandProps = {}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const reducedMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [category, setCategory] = useState("");
  const groups = [...new Set(items.map((item) => item.group ?? "Commands"))];
  const scope = groups.includes(category) ? category : "";
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const filtered = items.filter((item) => {
    const text = [item.label, item.group, ...(item.keywords ?? [])].join(" ").toLocaleLowerCase();
    return (
      (!scope || (item.group ?? "Commands") === scope) && words.every((word) => text.includes(word))
    );
  });
  const enabled = filtered.filter((item) => !item.disabled);
  const active = enabled.find((item) => item.id === activeId) ?? enabled[0];
  const optionId = (item: CommandItem) => `${id}-option-${encodeURIComponent(item.id)}`;
  const selectedOptionId = active ? optionId(active) : undefined;

  useEffect(() => {
    if (selectedOptionId && document.activeElement === inputRef.current)
      document.getElementById(selectedOptionId)?.scrollIntoView({ block: "nearest" });
  }, [selectedOptionId]);

  const renderOption = (item: CommandItem) => (
    <Button
      key={item.id}
      id={optionId(item)}
      role="option"
      aria-selected={item.id === active?.id}
      disabled={item.disabled}
      tabIndex={-1}
      onPointerMove={() => {
        if (!item.disabled && item.id !== active?.id) setActiveId(item.id);
      }}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => {
        inputRef.current?.focus();
        onSelect?.(item);
      }}
      variant="ghost"
      className="relative min-h-11! w-full! justify-start! gap-3! rounded-lg! px-2.5! py-0! text-left! text-base! font-normal! focus-visible:-outline-offset-2"
    >
      {item.id === active?.id && (
        <motion.span
          aria-hidden="true"
          layoutId={`${id}-active`}
          initial={false}
          transition={
            reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 38 }
          }
          className="absolute inset-0 rounded-lg bg-muted"
        />
      )}
      <span className="relative min-w-0 flex-1 truncate">{item.label}</span>
      {!scope && item.group && item.group !== item.label && (
        <span className="relative truncate text-xs text-muted-foreground">{item.group}</span>
      )}
      {item.shortcut && (
        <span className="relative shrink-0 font-mono text-xs tracking-widest text-muted-foreground">
          {item.shortcut}
        </span>
      )}
    </Button>
  );

  return (
    <div
      {...props}
      data-slot="command"
      className={cn(
        "w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-xl text-card-foreground",
        className,
      )}
    >
      <div className="flex items-center gap-3 rounded-xl px-3 focus-within:ring-2 focus-within:ring-ring">
        <Search aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
        <input
          ref={inputRef}
          role="combobox"
          aria-label={label}
          aria-expanded
          aria-autocomplete="list"
          aria-controls={`${id}-list`}
          aria-describedby={`${id}-hint`}
          aria-activedescendant={active ? optionId(active) : undefined}
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.currentTarget.value);
            setActiveId(null);
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (!enabled.length) return;
              const current = enabled.findIndex((item) => item.id === active?.id);
              const direction = event.key === "ArrowDown" ? 1 : -1;
              setActiveId(enabled[(current + direction + enabled.length) % enabled.length].id);
            } else if (event.key === "Enter") {
              event.preventDefault();
              if (active) onSelect?.(active);
            } else if (event.key === "Escape" && query) {
              event.preventDefault();
              event.stopPropagation();
              setQuery("");
              setActiveId(null);
            }
          }}
          className="h-14 min-w-0 flex-1 appearance-none bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
        <Kbd label="Esc" aria-hidden="true" className="shrink-0" />
      </div>
      {groups.length > 1 && (
        <div
          role="group"
          aria-label="Filter by category"
          className="flex gap-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden px-1 py-2"
        >
          {["", ...groups].map((group) => (
            <Button
              key={group}
              size="compact"
              variant="ghost"
              aria-pressed={scope === group}
              className="relative shrink-0 rounded-full! px-3! text-sm! text-muted-foreground aria-pressed:text-foreground"
              onClick={() => {
                setCategory(group);
                setActiveId(null);
                inputRef.current?.focus({ preventScroll: true });
                document.getElementById(id + "-list")?.scrollTo(0, 0);
              }}
            >
              {scope === group && (
                <motion.span
                  aria-hidden="true"
                  layoutId={reducedMotion ? undefined : id + "-filter"}
                  transition={{ type: "spring", stiffness: 520, damping: 40 }}
                  className="absolute inset-0 rounded-full bg-muted"
                />
              )}
              <span className="relative">{group || "All pages"}</span>
            </Button>
          ))}
        </div>
      )}
      <div className="relative overflow-hidden rounded-xl border border-border bg-background">
        <motion.div
          layoutScroll
          id={id + "-list"}
          role="listbox"
          aria-label="Commands"
          style={{ height: `${Math.min(items.length, 8) * 2.75 + 0.5}rem` }}
          className="min-h-28 max-h-[min(22rem,max(7rem,calc(100dvh-15rem)))] overflow-y-auto overscroll-contain p-1 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {filtered.map(renderOption)}
        </motion.div>
        {!filtered.length && (
          <output className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-muted-foreground">
            {emptyMessage}
          </output>
        )}
      </div>
      <div className="flex items-center justify-between gap-4 px-3 py-2.5 text-sm">
        <div className="flex items-center gap-2">
          <Logo variant="logo" className="size-7" />
          <ThemeSwitcher />
        </div>
        <span className="inline-flex items-center gap-2">
          <span className="hidden sm:inline">Select command</span>
          <Kbd label="↵" aria-label="Enter" />
        </span>
        <span id={`${id}-hint`} className="sr-only">
          Use the up and down arrow keys to navigate, and Enter to select. Escape clears the search.
        </span>
      </div>
    </div>
  );
});
