"use client";
import { memo, useId, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import { CopyButton } from "@/hangry/components/copy-button";

export const ComponentPlayground = memo(function ComponentPlayground() {
  const id = useId();
  const [label, setLabel] = useState("Continue");
  const [disabled, setDisabled] = useState(false);
  const [outline, setOutline] = useState(false);
  const variant = outline ? "outline" : "primary";
  const code =
    '<Button variant="' +
    variant +
    '"' +
    (disabled ? " disabled" : "") +
    ">{" +
    JSON.stringify(label) +
    "}</Button>";
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Component Playground</h2>
        <div className="grid min-h-40 place-items-center overflow-auto rounded-xl bg-muted">
          <Button variant={variant} disabled={disabled}>
            {label}
          </Button>
        </div>
        <Input aria-label="Button text" value={label} onChange={(e) => setLabel(e.target.value)} />
        <label
          htmlFor={id + "outline"}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          Outline
          <Switch id={id + "outline"} checked={outline} onChange={() => setOutline(!outline)} />
        </label>
        <label
          htmlFor={id + "disabled"}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          Disabled
          <Switch id={id + "disabled"} checked={disabled} onChange={() => setDisabled(!disabled)} />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3">
          <code className="min-w-0 break-all">{code}</code>
          <CopyButton text={code} />
        </div>
      </div>
    </Card>
  );
});
