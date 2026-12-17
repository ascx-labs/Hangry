"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
import { CopyButton } from "@/hangry/components/copy-button";
import { Gemini, ClaudeAI } from "@ridemountainpig/svgl-react";
const models = ["Gemini", "Claude"];
function demo(model: string, text: string) {
  return Promise.resolve(
    model === "Gemini"
      ? "Brief · " + text + "\nStart with one clear goal and a deadline."
      : "Outline · " + text + "\n1. Define the outcome.\n2. Assign owners.\n3. Schedule a review.",
  );
}
export const AIComparison = memo(function AIComparison({
  compare = demo,
}: Readonly<{ compare?: (model: string, prompt: string) => Promise<string> }>) {
  const [responses, setResponses] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  return (
    <Card className="@container max-w-4xl">
      <h2 className="typography-section-title">Compare responses</h2>
      <form
        className="grid gap-3"
        onSubmit={async (e) => {
          e.preventDefault();
          const text = String(new FormData(e.currentTarget).get("prompt"));
          setBusy(true);
          try {
            const results = await Promise.allSettled(models.map((m) => compare(m, text)));
            setResponses(
              results.map((r) => (r.status === "fulfilled" ? r.value : "Response unavailable.")),
            );
          } finally {
            setBusy(false);
          }
        }}
      >
        <Textarea name="prompt" aria-label="Prompt" required defaultValue="Plan a product launch" />
        <Button type="submit" disabled={busy}>
          {busy ? "Comparing…" : "Compare"}
        </Button>
      </form>
      <div className="grid gap-4 @xl:grid-cols-2" aria-live="polite">
        {models.map((m, i) => (
          <section key={m} className="rounded-xl bg-muted p-4">
            <h3 className="typography-subsection-title flex items-center gap-3">
              {m === "Gemini" ? (
                <Gemini aria-hidden="true" className="size-6" />
              ) : (
                <ClaudeAI aria-hidden="true" className="size-6" />
              )}
              {m}
            </h3>
            <p className="typography-body mt-2 whitespace-pre-wrap wrap-anywhere">
              {responses[i] ?? "Waiting for a prompt"}
            </p>
            {Boolean(responses[i]) && <CopyButton text={responses[i]} />}
          </section>
        ))}
      </div>
      {compare === demo && <p className="typography-caption">Simulated responses</p>}
    </Card>
  );
});
