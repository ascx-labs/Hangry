"use client";
import { memo, useState, useRef } from "react";
import { Select } from "@/hangry/components/select";
import { ArrowUp, Paperclip, X } from "lucide-react";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";

export type Prompt = { text: string; model: string; file?: File };
export const AIPromptInput = memo(function AIPromptInput({
  onSend,
  models = ["Fast", "Reasoning"],
  placeholder = "Ask a question…",
}: {
  onSend?: (prompt: Prompt) => Promise<void>;
  models?: string[];
  placeholder?: string;
}) {
  const [text, setText] = useState("");
  const [model, setModel] = useState(models[0] ?? "");
  const [file, setFile] = useState<File>();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  function clearFile() {
    setFile(undefined);
    if (input.current) input.current.value = "";
  }
  return (
    <form
      className="mx-auto grid w-full max-w-2xl min-w-0 gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm focus-within:border-ring"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!text.trim() || busy) return;
        setBusy(true);
        setStatus("");
        try {
          await onSend?.({ text: text.trim(), model, file });
          if (!onSend) setStatus("Demo only. Nothing was sent.");
          setText("");
          clearFile();
        } catch {
          setStatus("Unable to send. Try again.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <Textarea
        aria-label="Prompt"
        placeholder={placeholder}
        disabled={busy}
        rows={2}
        className="field-sizing-content max-h-52 min-h-20! resize-none border-0! bg-transparent! shadow-none! focus-visible:outline-none!"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            e.currentTarget.form?.requestSubmit();
          }
        }}
      />
      {file !== undefined && (
        <Button disabled={busy} className="min-w-0" variant="secondary" onClick={clearFile}>
          <span className="truncate">{file.name}</span>
          <X size={16} />
          <span className="sr-only">Remove attachment</span>
        </Button>
      )}
      <div className="flex flex-wrap items-end gap-2">
        <input hidden type="file" ref={input} onChange={(e) => setFile(e.target.files?.[0])} />
        <Button
          disabled={busy}
          size="icon"
          variant="ghost"
          aria-label="Attach file"
          onClick={() => input.current?.click()}
        >
          <Paperclip size={18} />
        </Button>
        <div className="min-w-0 flex-1 basis-24 **:data-[slot=select-label]:sr-only">
          <Select
            label="Model"
            disabled={busy}
            value={model}
            options={models.map((value) => ({ value, label: value }))}
            onValueChange={(v) => {
              if (v) setModel(v);
            }}
          />
        </div>
        <Button
          type="submit"
          className="rounded-full!"
          size="icon"
          aria-label="Send message"
          disabled={busy || !text.trim()}
        >
          <ArrowUp size={18} />
        </Button>
      </div>
      {Boolean(status) && <output className="typography-caption">{status}</output>}
    </form>
  );
});
