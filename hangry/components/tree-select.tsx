"use client";
import { memo, useRef, useState } from "react";
import { type TreeNode } from "@/hangry/components/tree-view";
import { TreeView } from "@/hangry/components/tree-view";
const seed = [
  {
    value: "design",
    label: "Design",
    children: [
      { value: "assets", label: "Assets" },
      { value: "concepts", label: "Concepts" },
    ],
  },
  { value: "engineering", label: "Engineering" },
];
function findLabel(nodes: readonly TreeNode[], id: string): string {
  for (const n of nodes) {
    if (n.value === id) return n.label;
    const result = findLabel(n.children ?? [], id);
    if (result) return result;
  }
  return "";
}
export const TreeSelect = memo(function TreeSelect({
  label = "Destination",
  nodes = seed,
  onChange,
}: Readonly<{ label?: string; nodes?: TreeNode[]; onChange?: (id: string) => void }>) {
  const [selected, setSelected] = useState("");
  const root = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={root} className="w-full max-w-xs">
      <summary className="cursor-pointer rounded-xl border border-input bg-card px-4 py-3 text-sm">
        {label} · {findLabel(nodes, selected) || "Choose folder"}
      </summary>
      <div className="mt-2">
        <TreeView
          label={label}
          nodes={nodes}
          defaultExpanded={nodes.slice(0, 1).map((n) => n.value)}
          onValueChange={(v) => {
            if (!v || !root.current) return;
            setSelected(v);
            onChange?.(v);
            root.current.open = false;
            root.current.querySelector("summary")?.focus();
          }}
        />
      </div>
    </details>
  );
});
