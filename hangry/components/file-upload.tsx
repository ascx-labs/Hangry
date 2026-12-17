"use client";

import { memo, useEffect, useId, useRef, useState, type ComponentProps } from "react";
import { FileText, Upload } from "lucide-react";
import { Button } from "./button";

type FileUploadProps = Readonly<
  Pick<
    ComponentProps<"input">,
    "name" | "accept" | "multiple" | "required" | "disabled" | "form"
  > & {
    label: string;
    hint?: string;
    onFilesChange?: (files: File[]) => void;
  }
>;

export const FileUpload = memo(function FileUpload({
  label,
  hint,
  onFilesChange,
  ...props
}: FileUploadProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    const field = input.current;
    const form = field?.form;
    if (!form) return;
    function reset(event: Event) {
      queueMicrotask(() => {
        if (event.defaultPrevented) return;
        setFiles([]);
        onFilesChange?.([]);
      });
    }
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [props.form, onFilesChange]);

  function update(files: File[]) {
    setFiles(files);
    onFilesChange?.(files);
  }

  return (
    <div className="grid w-full gap-3">
      <label htmlFor={id} className="typography-label">
        {label}
      </label>
      <div className="relative grid justify-items-center gap-2 rounded-lg border border-dashed border-input bg-card p-6 text-center hover:border-foreground/50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring has-disabled:opacity-50">
        <Upload aria-hidden="true" className="size-6 text-muted-foreground" />
        <span className="text-sm font-medium">
          Drop {props.multiple ? "files" : "a file"} here or{" "}
          <span className="underline underline-offset-4">browse</span>
        </span>
        {hint ? (
          <span id={`${id}-hint`} className="typography-caption">
            {hint}
          </span>
        ) : null}
        <input
          {...props}
          type="file"
          ref={input}
          id={id}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          onChange={(event) => update(Array.from(event.currentTarget.files ?? []))}
        />
      </div>
      {files.length > 0 && (
        <div className="flex min-w-0 items-center gap-2">
          <FileText aria-hidden="true" className="size-4 shrink-0" />
          <output
            htmlFor={id}
            className="min-w-0 flex-1 truncate text-sm"
            title={files.map((file) => file.name).join(", ")}
          >
            {files.length === 1 ? files[0].name : `${files.length} files selected`}
          </output>
          <Button
            size="compact"
            variant="ghost"
            disabled={props.disabled}
            onClick={() => {
              if (input.current) input.current.value = "";
              update([]);
            }}
          >
            Clear
          </Button>
        </div>
      )}
    </div>
  );
});
