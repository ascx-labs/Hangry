"use client";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { memo } from "react";
import { Button } from "./button";
import { Input } from "./input";
import { useState, useMemo } from "react";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "./table";
import { Pagination } from "./pagination";

type DataTableProps = Readonly<{
  label: string;
  columns: readonly string[];
  rows: readonly (Record<string, string | number> & { id: string })[];
  pageSize?: number;
}>;
export const DataTable = memo(function DataTable({
  label,
  columns,
  rows,
  pageSize,
}: DataTableProps) {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: string; reverse: boolean }>();
  const size = pageSize && Number.isSafeInteger(pageSize) && pageSize > 0 ? pageSize : 10;
  const filtered = useMemo(() => {
    const list = rows.filter((row) =>
      columns.some((key) => String(row[key]).toLowerCase().includes(query.toLowerCase())),
    );
    if (sort)
      list.sort(
        (a, b) =>
          String(a[sort.key]).localeCompare(String(b[sort.key]), "en", { numeric: true }) *
          (sort.reverse ? -1 : 1),
      );
    return list;
  }, [query, columns, rows, sort]);
  const pages = Math.ceil(filtered.length / size);
  const current = Math.min(page, Math.max(1, pages));
  const order = sort?.reverse ? "descending" : "ascending";

  const reduced = useReducedMotion();
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Input
        type="search"
        aria-label={`Search ${label}`}
        placeholder="Search…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
        }}
      />
      <Table aria-label={label}>
        <TableHeader>
          <TableRow>
            {columns.map((key) => (
              <TableHead key={key} aria-sort={sort?.key === key ? order : undefined}>
                <Button
                  size="compact"
                  variant="ghost"
                  onClick={() => {
                    setSort({ key, reverse: sort?.key === key && !sort.reverse });
                    setPage(1);
                  }}
                >
                  {key}
                  <motion.svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    initial={false}
                    animate={{
                      rotate: sort?.key === key && sort.reverse ? 180 : 0,
                      opacity: sort?.key === key ? 1 : 0.4,
                    }}
                    transition={{ duration: reduced ? 0 : 0.18 }}
                  >
                    <path
                      d="M8 14V2m-5 5 5-5 5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </motion.svg>
                </Button>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.slice((current - 1) * size, current * size).map((row) => (
            <TableRow key={row.id}>
              {columns.map((key) => (
                <TableCell key={key}>{row[key]}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <output className="typography-caption">{filtered.length} results</output>
      <Pagination pageCount={pages} page={current} onPageChange={setPage} />
    </div>
  );
});
