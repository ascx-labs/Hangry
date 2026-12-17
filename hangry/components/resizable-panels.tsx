"use client";
import { memo } from "react";
import { Resizable, ResizablePanel, ResizableHandle } from "@ui-sdk/react/resizable";
import { type ReactNode } from "react";
import { GripVertical } from "lucide-react";

type ResizablePanelsProps = Readonly<{ start: ReactNode; end: ReactNode; label: string }>;
export const ResizablePanels = memo(function ResizablePanels({
  start,
  end,
  label,
}: ResizablePanelsProps) {
  return (
    <Resizable className="flex h-52 w-full overflow-hidden rounded-xl border border-border bg-card">
      <ResizablePanel defaultSize={35} minSize={20} className="overflow-auto p-4">
        {start}
      </ResizablePanel>
      <ResizableHandle
        aria-label={label}
        className="grid w-3 cursor-col-resize place-items-center bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <GripVertical size={12} />
      </ResizableHandle>
      <ResizablePanel defaultSize={65} minSize={20} className="overflow-auto p-4">
        {end}
      </ResizablePanel>
    </Resizable>
  );
});
