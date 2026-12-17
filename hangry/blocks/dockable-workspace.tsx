"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
import { ResizablePanels } from "@/hangry/components/resizable-panels";

export const DockableWorkspace = memo(function DockableWorkspace() {
  const [side, setSide] = useState(false);
  const [page, setPage] = useState(0);
  const [docs, setDocs] = useState([
    "Plan the release and confirm owners.",
    "Review contrast and keyboard support.",
    "Publish the release notes.",
  ]);
  const outline = (
    <div className="grid min-w-0 gap-3">
      {["Brief", "Checks", "Launch"].map((name, i) => (
        <Button key={name} variant={i === page ? "secondary" : "ghost"} onClick={() => setPage(i)}>
          {name}
        </Button>
      ))}
    </div>
  );
  const editor = (
    <Textarea
      aria-label="Document"
      className="h-full"
      value={docs[page]}
      onChange={(e) => setDocs(docs.map((v, i) => (i === page ? e.target.value : v)))}
    />
  );
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Dockable Workspace</h2>
        <ResizablePanels
          label="Resize outline"
          start={side ? editor : outline}
          end={side ? outline : editor}
        />
        <Button variant="outline" onClick={() => setSide(!side)}>
          Move outline {side ? "left" : "right"}
        </Button>
      </div>
    </Card>
  );
});
