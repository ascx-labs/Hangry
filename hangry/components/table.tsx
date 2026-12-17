import { memo, type ComponentProps } from "react";
import { cn } from "cn";

export const Table = memo(function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div
      tabIndex={0}
      className="focus-visible:outline-2 focus-visible:outline-ring w-full overflow-x-auto rounded-lg border border-border"
    >
      <table
        {...props}
        data-slot="table"
        className={cn("w-full caption-bottom text-left text-sm text-foreground", className)}
      />
    </div>
  );
});

export const TableHeader = memo(function TableHeader({
  className,
  ...props
}: ComponentProps<"thead">) {
  return (
    <thead
      {...props}
      data-slot="table-header"
      className={cn("bg-muted text-muted-foreground [&_tr]:border-b", className)}
    />
  );
});

export const TableBody = memo(function TableBody({ className, ...props }: ComponentProps<"tbody">) {
  return (
    <tbody
      {...props}
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
    />
  );
});

export const TableFooter = memo(function TableFooter({
  className,
  ...props
}: ComponentProps<"tfoot">) {
  return (
    <tfoot
      {...props}
      data-slot="table-footer"
      className={cn("border-t border-border bg-muted font-medium", className)}
    />
  );
});

export const TableRow = memo(function TableRow({ className, ...props }: ComponentProps<"tr">) {
  return (
    <tr
      {...props}
      data-slot="table-row"
      className={cn(
        "border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
        className,
      )}
    />
  );
});

export const TableHead = memo(function TableHead({
  className,
  scope = "col",
  ...props
}: ComponentProps<"th">) {
  return (
    <th
      {...props}
      scope={scope}
      data-slot="table-head"
      className={cn("px-4 py-3 align-middle font-medium", className)}
    />
  );
});

export const TableCell = memo(function TableCell({ className, ...props }: ComponentProps<"td">) {
  return <td {...props} data-slot="table-cell" className={cn("px-4 py-3 align-top", className)} />;
});

export const TableCaption = memo(function TableCaption({
  className,
  ...props
}: ComponentProps<"caption">) {
  return (
    <caption
      {...props}
      data-slot="table-caption"
      className={cn("border-t border-border px-4 py-3 text-sm text-muted-foreground", className)}
    />
  );
});
