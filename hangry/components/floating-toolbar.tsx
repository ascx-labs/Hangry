"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { MousePointer2, PenLine, Type, Hand, Undo2, Redo2 } from "lucide-react";
const tools = [
  { label: "Select", icon: MousePointer2 },
  { label: "Draw", icon: PenLine },
  { label: "Type", icon: Type },
  { label: "Pan", icon: Hand },
];
export const FloatingToolbar = memo(function FloatingToolbar({
  onTool,
}: Readonly<{ onTool?: (name: string) => void }>) {
  const [history, setHistory] = useState(["Select"]);
  const [step, setStep] = useState(0);
  function jump(i: number) {
    setStep(i);
    onTool?.(history[i]);
  }
  return (
    <div className="grid justify-items-center gap-3">
      <fieldset
        aria-label="Tools"
        className="flex flex-wrap justify-center gap-1 rounded-2xl border border-border bg-card p-2 shadow-lg"
      >
        {tools.map(({ label, icon: Icon }) => (
          <Button
            key={label}
            size="icon"
            aria-label={label}
            title={label}
            aria-pressed={history[step] === label}
            variant={history[step] === label ? "primary" : "ghost"}
            onClick={() => {
              setHistory([...history.slice(0, step + 1), label]);
              setStep(step + 1);
              onTool?.(label);
            }}
          >
            <Icon size={18} />
          </Button>
        ))}
        <Button
          variant="ghost"
          size="icon"
          disabled={!step}
          aria-label="Undo"
          onClick={() => jump(step - 1)}
        >
          <Undo2 size={16} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          disabled={step === history.length - 1}
          aria-label="Redo"
          onClick={() => jump(step + 1)}
        >
          <Redo2 size={16} />
        </Button>
      </fieldset>
      <output className="typography-caption">{history[step]}</output>
    </div>
  );
});
