"use client";

import { memo, useEffect, useRef, useState } from "react";
import { Button } from "./button";
import { CopyFeedback } from "./copy-feedback.shared";

export const CopyButton = memo(function CopyButton({
  text,
  label = "Copy",
  disabled = false,
}: Readonly<{ text: string; label?: string; disabled?: boolean }>) {
  const [result, setResult] = useState<{ text: string; status: "copied" | "failed" }>();
  const status = result?.text === text ? result.status : "idle";
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const request = useRef(0);

  useEffect(
    () => () => {
      request.current++;
      clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    const id = ++request.current;
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      if (request.current !== id) return;
      setResult({ text, status: "copied" });
    } catch {
      if (request.current !== id) return;
      setResult({ text, status: "failed" });
    }
    timer.current = setTimeout(() => setResult(undefined), 2400);
  }

  return (
    <span className="inline-flex flex-col items-center gap-1">
      <Button size="compact" variant="outline" disabled={disabled} onClick={copy}>
        <CopyFeedback copied={status === "copied"} />
        {status === "copied" ? "Copied" : label}
      </Button>
      <output className={status === "failed" ? "typography-caption" : "sr-only"}>
        {status === "copied" && "Copied to clipboard."}
        {status === "failed" && "Copy failed. Select the text and copy it manually."}
      </output>
    </span>
  );
});
