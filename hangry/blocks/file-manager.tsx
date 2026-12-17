"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { FileUpload } from "@/hangry/components/file-upload";
import { ContextMenu } from "@/hangry/components/context-menu";
import { Grid2X2, List, Trash2 } from "lucide-react";

export const FileManager = memo(function FileManager({
  initial = ["Brand brief.pdf", "Studio.webp", "Launch notes.md"],
  onUpload,
}: Readonly<{ initial?: string[]; onUpload?: (files: File[]) => void }>) {
  const [files, setFiles] = useState(initial);
  const [list, setList] = useState(false);
  const [info, setInfo] = useState("");
  function action(name: string, op: string) {
    if (op === "Remove") {
      setFiles((f) => f.filter((x) => x !== name));
      setInfo("Removed " + name);
    } else if (op === "Copy name") {
      navigator.clipboard.writeText(name).then(
        () => setInfo("Name copied"),
        () => setInfo("Copy unavailable"),
      );
    } else setInfo(name);
  }
  return (
    <Card className="@container max-w-3xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Project files</h2>
        <Button variant="secondary" aria-pressed={list} onClick={() => setList(!list)}>
          {list ? <Grid2X2 /> : <List />}
          {list ? "Grid" : "List"}
        </Button>
      </header>
      <FileUpload
        multiple
        label="Add files"
        onFilesChange={(added) => {
          setFiles((f) => Array.from(new Set([...f, ...added.map((x) => x.name)])));
          onUpload?.(added);
        }}
      />
      <div className={list ? "grid min-w-0 gap-3" : "grid gap-3 @lg:grid-cols-3"}>
        {files.map((f) => (
          <div key={f} className="min-w-0 [&_button]:min-h-11 [&_button]:wrap-anywhere">
            <ContextMenu
              label={f}
              items={["Show name", "Copy name", "Remove"]}
              onAction={(op) => action(f, op)}
            />
            <div className="flex justify-center">
              <Button
                variant="ghost"
                size="compact"
                aria-label={"Remove " + f}
                onClick={() => action(f, "Remove")}
              >
                <Trash2 size={15} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <output className="typography-caption wrap-anywhere">
        {info || "Right-click a file for actions"}
      </output>
    </Card>
  );
});
