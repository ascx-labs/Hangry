"use client";

import { memo, useState } from "react";
import { Pagination } from "@/hangry/components/pagination";

export const PaginationDemo = memo(function PaginationDemo() {
  const [page, setPage] = useState(3);
  return (
    <div className="grid w-full max-w-lg justify-items-center gap-4">
      <Pagination page={page} pageCount={12} onPageChange={setPage} label="Search results" />
      <output className="typography-caption">
        Showing {page * 10 - 9}–{page * 10} of 120 results
      </output>
    </div>
  );
});
