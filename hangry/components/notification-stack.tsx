"use client";
import { memo } from "react";
import { Button } from "./button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence } from "motion/react";

type NotificationStackProps = Readonly<{
  items: readonly { id: string; title: string; detail: string }[];
  onDismiss?: (id: string) => void;
}>;
export const NotificationStack = memo(function NotificationStack({
  items,
  onDismiss,
}: NotificationStackProps) {
  const [hidden, setHidden] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const remaining = items.filter((item) => !hidden.includes(item.id));
  const visible = open ? remaining : remaining.slice(0, 3);
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between">
        <output className="text-sm">
          {remaining.length} {remaining.length === 1 ? "notification" : "notifications"}
        </output>
        <Button
          size="compact"
          variant="ghost"
          aria-expanded={open}
          disabled={visible.length < 2}
          onClick={() => setOpen(!open)}
        >
          {open ? "Collapse" : "Show all"}
        </Button>
      </div>
      <AnimatePresence initial={false}>
        {visible.map((item, i) => (
          <motion.div
            key={item.id}
            layout={!reduced}
            aria-hidden={!open && i > 0}
            inert={!open && i > 0}
            className="relative flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"
            style={{ zIndex: visible.length - i }}
            animate={{ scale: open ? 1 : 1 - i * 0.05, marginTop: open || i === 0 ? 0 : -70 }}
            exit={{ opacity: 0, x: reduced ? 0 : 18 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            <div className="min-w-0">
              <strong className="block truncate text-sm">{item.title}</strong>
              <p className="truncate typography-caption">{item.detail}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Dismiss ${item.title}`}
              onClick={() => {
                setHidden([...hidden, item.id]);
                onDismiss?.(item.id);
              }}
            >
              <X size={16} />
            </Button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
});
