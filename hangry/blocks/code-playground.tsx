"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
import { CopyButton } from "@/hangry/components/copy-button";
const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">`;
const example = `<style>
body {display:grid;place-items:center;background:#e9ecff;font:16px system-ui}
button {padding:14px 26px;border:0;border-radius:24px;color:white;background:#4740da;font:inherit}
</style>
<button>Hello, Studio</button>`;
export const CodePlayground = memo(function CodePlayground({
  initial = example,
}: Readonly<{ initial?: string }>) {
  const [source, setSource] = useState(initial);
  return (
    <Card className="@container max-w-4xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">HTML playground</h2>
        <Button variant="secondary" onClick={() => setSource(initial)}>
          Reset
        </Button>
      </header>
      <div className="grid min-w-0 gap-4 @xl:grid-cols-2">
        <Textarea
          className="min-h-64 font-mono text-sm"
          aria-label="HTML and CSS"
          spellCheck={false}
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />
        <iframe
          sandbox=""
          title="Local HTML preview"
          className="h-64 w-full rounded-xl border border-border bg-white"
          srcDoc={policy + source}
        />
      </div>
      <CopyButton text={source} />
    </Card>
  );
});
