"use client";

import { memo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";

type PaginationProps = Readonly<{
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label?: string;
}>;

export const Pagination = memo(function Pagination({
  page,
  pageCount,
  onPageChange,
  label = "Pagination",
}: PaginationProps) {
  if (!Number.isSafeInteger(pageCount) || pageCount < 2) return null;
  const current = Number.isSafeInteger(page) ? Math.max(1, Math.min(pageCount, page)) : 1;
  const start = Math.max(1, Math.min(current - 2, pageCount - 4));
  const pages = Array.from({ length: Math.min(5, pageCount) }, (_, i) => start + i);

  return (
    <nav aria-label={label} className="@container w-full">
      <div className="flex flex-wrap items-center justify-center gap-1">
        <Button
          size="icon"
          variant="ghost"
          aria-label="Previous page"
          disabled={current === 1}
          onClick={() => onPageChange(current - 1)}
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </Button>
        <span className="px-2 text-sm tabular-nums @sm:hidden">
          Page {current} of {pageCount}
        </span>
        <div className="hidden items-center gap-1 @sm:flex">
          {pages.map((number) => (
            <Button
              key={number}
              size="compact"
              variant={number === current ? "primary" : "ghost"}
              className="min-w-9 tabular-nums"
              aria-label={`Page ${number} of ${pageCount}`}
              aria-current={number === current ? "page" : undefined}
              onClick={() => onPageChange(number)}
            >
              {number}
            </Button>
          ))}
        </div>
        <Button
          size="icon"
          variant="ghost"
          aria-label="Next page"
          disabled={current === pageCount}
          onClick={() => onPageChange(current + 1)}
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </Button>
      </div>
    </nav>
  );
});
