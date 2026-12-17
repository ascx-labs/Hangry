"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Checkbox } from "@/hangry/components/checkbox";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Folder } from "lucide-react";
const folders = ["Inbox", "Studio", "Archive"];
const sample = ["Notes.md", "Rough mix.wav", "Artwork.webp", "Master.wav", "Draft.pdf"].map(
  (name, i) => ({ name, folder: folders[Math.max(0, i - 2)] }),
);
export const FolderOrganizer = memo(function FolderOrganizer({
  initial = sample,
  onChange,
}: Readonly<{ initial?: typeof sample; onChange?: (files: typeof sample) => void }>) {
  const [files, setFiles] = useState(initial);
  const [folder, setFolder] = useState("Inbox");
  const [selected, setSelected] = useState<string[]>([]);
  const [last, setLast] = useState<typeof initial>();
  const reduced = useReducedMotion();
  const visible = files.filter((f) => f.folder === folder);
  function apply(next: typeof initial) {
    setSelected([]);
    setFiles(next);
    onChange?.(next);
  }
  return (
    <Card className="@container w-full max-w-xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Folder Organizer</h2>
        <div className="grid grid-cols-3 gap-2">
          {folders.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={folder === name}
              className="grid justify-items-center gap-2 rounded-xl border px-1 py-4 text-sm aria-pressed:bg-muted"
              onClick={() => {
                setFolder(name);
                setSelected([]);
              }}
            >
              <motion.span
                animate={{ rotate: folder === name ? -7 : 0 }}
                transition={{ duration: reduced ? 0 : 0.15 }}
              >
                <Folder className="fill-sky-200 text-sky-700" size={36} />
              </motion.span>
              {name}
              <span className="typography-caption">
                {files.filter((f) => f.folder === name).length}
              </span>
            </button>
          ))}
        </div>
        {visible.map((file) => (
          <label key={file.name} className="flex items-center gap-3 border-b py-2 text-sm">
            <Checkbox
              aria-label={file.name}
              checked={selected.includes(file.name)}
              onChange={(e) =>
                setSelected(
                  e.target.checked
                    ? [...selected, file.name]
                    : selected.filter((x) => x !== file.name),
                )
              }
            />
            <span className="break-all">{file.name}</span>
          </label>
        ))}
        {!visible.length && <output>Empty folder</output>}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {folders
            .filter((f) => f !== folder)
            .map((name) => (
              <Button
                key={name}
                disabled={!selected.length}
                size="compact"
                onClick={() => {
                  setLast(files);
                  apply(files.map((f) => (selected.includes(f.name) ? { ...f, folder: name } : f)));
                }}
              >
                Move to {name}
              </Button>
            ))}
          <Button
            size="compact"
            variant="ghost"
            disabled={!last}
            onClick={() => {
              if (last) apply(last);
              setLast(undefined);
            }}
          >
            Undo
          </Button>
        </div>
      </div>
    </Card>
  );
});
