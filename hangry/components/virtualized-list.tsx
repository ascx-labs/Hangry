"use client";
import { memo, useState } from "react";
import type { ReactNode } from "react";

export const VirtualizedList = memo(function VirtualizedList({
  count = 10000,
  label = "Items",
  renderRow,
}: Readonly<{ count?: number; label?: string; renderRow?: (index: number) => ReactNode }>) {
  const [top, setTop] = useState(0);
  const start = Math.max(0, Math.min(count - 7, Math.floor(top / 44)) - 4);
  return (
    <section
      tabIndex={0}
      aria-label={label}
      className="h-72 w-full max-w-lg overflow-auto rounded-xl border border-border bg-card focus-visible:outline-ring"
      onScroll={(e) => setTop(e.currentTarget.scrollTop)}
    >
      <ol className="relative" style={{ height: count * 44 }}>
        {Array.from({ length: Math.max(0, Math.min(16, count - start)) }, (_, i) => i + start).map(
          (i) => (
            <li
              key={i}
              aria-posinset={i + 1}
              aria-setsize={count}
              className="absolute inset-x-0 flex h-11 items-center overflow-hidden border-b border-border px-4 text-sm"
              style={{ top: i * 44 }}
            >
              {renderRow ? renderRow(i) : "Record " + String(i + 1).padStart(5, "0")}
            </li>
          ),
        )}
      </ol>
    </section>
  );
});
