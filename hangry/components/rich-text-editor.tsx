"use client";
import { memo, useRef, useId } from "react";

import { Button } from "@/hangry/components/button";
import { Bold, Italic, Underline } from "lucide-react";
const tools = [
  { tag: "strong", label: "Bold", icon: Bold },
  { tag: "em", label: "Italic", icon: Italic },
  { tag: "u", label: "Underline", icon: Underline },
];
export const RichTextEditor = memo(function RichTextEditor({
  initial = "Select some text and try the formatting tools.",
  onChange,
}: Readonly<{ initial?: string; onChange?: (html: string, text: string) => void }>) {
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const original = useRef(initial);
  function report() {
    const el = root.current;
    if (el) onChange?.(el.innerHTML, el.innerText);
  }
  function apply(tag: string) {
    const node = root.current;
    const selection = window.getSelection();
    if (!node || !selection?.rangeCount) return;
    const range = selection.getRangeAt(0);
    if (!node.contains(range.commonAncestorContainer) || range.collapsed) {
      node.focus();
      return;
    }
    const wrap = document.createElement(tag);
    wrap.append(range.extractContents());
    range.insertNode(wrap);
    range.selectNodeContents(wrap);
    selection.removeAllRanges();
    selection.addRange(range);
    report();
  }
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap gap-1 border-b border-border p-2">
        {tools.map(({ tag, label, icon: Icon }) => (
          <Button
            key={tag}
            variant="ghost"
            size="compact"
            aria-label={label}
            aria-controls={id}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => apply(tag)}
          >
            <Icon size={16} />
          </Button>
        ))}
        <Button
          variant="ghost"
          size="compact"
          onClick={() => {
            const el = root.current;
            if (el) {
              el.innerText = el.innerText;
              report();
            }
          }}
        >
          Clear formatting
        </Button>
      </div>
      {/* A textarea cannot preserve formatted text ranges. */}
      {/* eslint-disable-next-line jsx-a11y/prefer-tag-over-role */}
      <div
        ref={root}
        id={id}
        role="textbox"
        tabIndex={0}
        aria-multiline="true"
        aria-label="Document"
        contentEditable
        suppressContentEditableWarning
        onInput={report}
        onDrop={(e) => e.preventDefault()}
        onPaste={(e) => {
          e.preventDefault();
          const selection = window.getSelection();
          if (!selection?.rangeCount) return;
          const range = selection.getRangeAt(0);
          if (!root.current?.contains(range.commonAncestorContainer)) return;
          range.deleteContents();
          const node = document.createTextNode(e.clipboardData.getData("text/plain"));
          range.insertNode(node);
          selection.collapse(node, node.length);
          report();
        }}
        className="min-h-48 p-4 leading-7 whitespace-pre-wrap wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      >
        {original.current}
      </div>
    </div>
  );
});
