"use client";
import { memo } from "react";
import { Button } from "./button";
import { Input } from "./input";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Search, X } from "lucide-react";
import { useState, useRef } from "react";

type MorphingSearchProps = Readonly<{
  items: readonly string[];
  label: string;
  onSelect?: (item: string) => void;
}>;
export const MorphingSearch = memo(function MorphingSearch({
  items,
  label,
  onSelect,
}: MorphingSearchProps) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const results = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()));

  function close() {
    setQuery("");
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }
  return (
    <div className="grid justify-items-center gap-3">
      <motion.div
        layout={!reduced}
        transition={{ duration: reduced ? 0 : 0.22 }}
        className={open ? "w-full" : "w-fit"}
      >
        {open ? (
          <div className="flex items-center gap-1">
            <Input
              ref={input}
              type="search"
              aria-label={label}
              placeholder={label}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  close();
                }
              }}
            />
            <Button size="icon" variant="ghost" aria-label="Close search" onClick={close}>
              <X size={16} />
            </Button>
          </div>
        ) : (
          <Button
            ref={triggerRef}
            onClick={() => {
              setOpen(true);
              requestAnimationFrame(() => input.current?.focus());
            }}
          >
            <Search size={16} />
            {label}
          </Button>
        )}
      </motion.div>
      {open ? (
        <motion.ul
          initial={reduced ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="grid w-full rounded-lg border border-border bg-card p-1"
        >
          {results.map((item) => (
            <li key={item}>
              <Button
                variant="ghost"
                className="w-full justify-start!"
                onClick={() => {
                  setSelected(item);
                  onSelect?.(item);
                  close();
                }}
              >
                {item}
              </Button>
            </li>
          ))}
          {results.length === 0 && <li className="p-3 text-sm">No matches</li>}
        </motion.ul>
      ) : (
        <output className="text-sm">{selected}</output>
      )}
    </div>
  );
});
