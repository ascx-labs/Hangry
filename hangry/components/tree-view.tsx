"use client";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { memo } from "react";
import { Tree, TreeItem, TreeItemLabel, TreeGroup, TreeItemIndicator } from "@ui-sdk/react/tree";
import { Folder, File, ChevronRight } from "lucide-react";

export type TreeNode = { value: string; label: string; children?: readonly TreeNode[] };
const Branches = memo(function BranchList({ nodes }: Readonly<{ nodes: readonly TreeNode[] }>) {
  const reduced = useReducedMotion();
  return (
    <>
      {nodes.map((node) => (
        <TreeItem
          key={node.value}
          value={node.value}
          className="group/node rounded-md outline-ring"
        >
          <TreeItemLabel className="flex cursor-pointer items-center gap-2 rounded-md p-2 text-sm group-aria-selected/node:bg-muted hover:bg-muted">
            {node.children ? (
              <>
                <TreeItemIndicator>
                  <ChevronRight className="group-aria-expanded/node:rotate-90" size={14} />
                </TreeItemIndicator>
                <Folder
                  className="text-muted-foreground group-aria-expanded/node:fill-muted-foreground/25"
                  size={16}
                />
              </>
            ) : (
              <File size={16} />
            )}
            {node.label}
          </TreeItemLabel>
          {node.children ? (
            <TreeGroup
              render={
                <motion.div
                  initial={reduced ? false : { opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.16 }}
                />
              }
              className="ms-4 border-s border-border ps-2"
            >
              <Branches nodes={node.children} />
            </TreeGroup>
          ) : null}
        </TreeItem>
      ))}
    </>
  );
});
type TreeViewProps = Readonly<{
  label: string;
  nodes: readonly TreeNode[];
  defaultExpanded?: string[];
  onValueChange?: (value: string | null) => void;
}>;
export const TreeView = memo(function TreeView({
  label,
  nodes,
  defaultExpanded,
  onValueChange,
}: TreeViewProps) {
  return (
    <Tree
      aria-label={label}
      defaultExpanded={defaultExpanded}
      onValueChange={onValueChange}
      className="rounded-xl border border-border bg-card p-3"
    >
      <Branches nodes={nodes} />
    </Tree>
  );
});
