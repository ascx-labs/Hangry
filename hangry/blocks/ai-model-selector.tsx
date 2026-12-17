"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Gemini, ClaudeAI, MidjourneyDark, OpenAIDark } from "@ridemountainpig/svgl-react";
import { Check } from "lucide-react";
const marks = new Map([
  ["Gemini", <Gemini key="gemini" className="size-6" />],
  ["Claude", <ClaudeAI key="claude" className="size-6" />],
  ["Midjourney", <MidjourneyDark key="mj" className="size-6 invert dark:invert-0" />],
  ["OpenAI", <OpenAIDark key="openai" className="size-6 invert dark:invert-0" />],
]);
const seed = [
  {
    group: "Text",
    name: "Gemini",
    description: "Short answers and everyday writing",
    available: true,
  },
  { group: "Text", name: "Claude", description: "Planning and code review", available: true },
  { group: "Creative", name: "Midjourney", description: "Image generation", available: true },
  { group: "Creative", name: "OpenAI", description: "Spoken responses", available: false },
];
export const AIModelSelector = memo(function AIModelSelector({
  models = seed,
  onSelect,
}: Readonly<{ models?: typeof seed; onSelect?: (id: string) => void }>) {
  const [selected, setSelected] = useState(models.find((m) => m.available)?.name);
  return (
    <Card className="max-w-lg">
      <h2 className="typography-section-title">Choose a model</h2>
      {Array.from(new Set(models.map((m) => m.group))).map((g) => (
        <section key={g}>
          <h3 className="mb-2 typography-caption">{g}</h3>
          {models
            .filter((m) => m.group === g)
            .map((m) => (
              <button
                type="button"
                key={m.name}
                aria-pressed={selected === m.name}
                disabled={!m.available}
                onClick={() => {
                  setSelected(m.name);
                  onSelect?.(m.name);
                }}
                className="flex w-full items-center gap-4 rounded-xl p-3 text-left hover:bg-muted disabled:opacity-50 aria-pressed:bg-muted"
              >
                <span aria-hidden="true">{marks.get(m.name)}</span>
                <span className="min-w-0 flex-1">
                  <strong className="block text-sm">{m.name}</strong>
                  <span className="typography-caption">{m.description}</span>
                </span>
                {!m.available ? "Offline" : selected === m.name && <Check size={18} />}
              </button>
            ))}
        </section>
      ))}
    </Card>
  );
});
