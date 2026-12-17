import { memo, type ReactNode } from "react";
import DocsPageEntrance from "@/components/registry/docs-page-entrance";
import DocsToc from "@/components/registry/docs-toc";

export const DocsLayout = memo(function DocsLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div data-registry-detail className="isolate flex min-h-dvh w-full min-w-0 flex-col">
      <DocsPageEntrance className="relative z-10 min-h-dvh w-full min-w-0 flex-1 bg-background px-6 pt-6 pb-10 sm:px-10 md:px-12 md:pb-14 [&>*:not([data-slot=component-preview])]:mx-auto [&>*:not([data-slot=component-preview])]:w-full [&>*:not([data-slot=component-preview])]:max-w-4xl">
        <DocsToc />
        {children}
      </DocsPageEntrance>
    </div>
  );
});
