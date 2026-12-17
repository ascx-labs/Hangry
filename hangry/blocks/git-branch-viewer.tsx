"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Select } from "@/hangry/components/select";
const history: Record<string, string[][]> = {
  main: [
    ["531de42", "Release v2.1"],
    ["130df87", "Update examples"],
  ],
  "feat/search": [["ba4c334", "Index project titles"]],
};
const common = [
  ["0482bf3", "Add workspace routes"],
  ["691bca1", "Initialize project"],
];
export const GitBranchViewer = memo(function GitBranchViewer() {
  const [branch, setBranch] = useState("main");
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Git Branch Viewer</h2>
        <Select
          label="Branch"
          value={branch}
          options={Object.keys(history).map((value) => ({ value, label: value }))}
          onValueChange={(v) => {
            if (v) setBranch(v);
          }}
        />
        <ol className="px-3">
          {[...history[branch], ...common].map(([hash, subject], i) => (
            <li
              key={hash}
              className={
                "relative border-l py-4 pl-5 " +
                (branch !== "main" && i < history[branch].length
                  ? "ml-5 border-indigo-500"
                  : "border-border")
              }
            >
              <span className="absolute top-6 -left-1.5 size-3 rounded-full bg-primary" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                {subject}
                <code className="typography-caption">{hash}</code>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
});
