"use client";

import { memo, type ReactNode } from "react";
import { LayoutGroup } from "motion/react";
import { usePathname } from "next/navigation";
import Sidebar, { type SidebarCategory } from "@/components/Sidebar";

const SidebarPageLayout = memo(function SidebarPageLayout({
  children,
  category,
  className = "md:flex",
  contentClassName = "min-w-0 flex-1",
  sidebarClassName,
}: {
  children: ReactNode;
  category: SidebarCategory;
  className?: string;
  contentClassName?: string;
  sidebarClassName?: string;
}) {
  const pathname = usePathname();
  const showSidebar = pathname !== `/${category}` && pathname !== "/sound/studio";

  return (
    <LayoutGroup id="documentation-sidebar-layout">
      <div data-sidebar-layout className={className}>
        {showSidebar ? <Sidebar category={category} className={sidebarClassName} /> : null}
        <div data-preview-host className={contentClassName}>
          {children}
        </div>
      </div>
    </LayoutGroup>
  );
});

export default SidebarPageLayout;
