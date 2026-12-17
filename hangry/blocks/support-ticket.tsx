"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
import { Select } from "@/hangry/components/select";

export const SupportTicket = memo(function SupportTicket({
  subject = "Unable to export",
  message = "My export stops at 80%. Can you help?",
  onReply,
}: Readonly<{ subject?: string; message?: string; onReply?: (value: string) => void }>) {
  const [closed, setClosed] = useState(false);
  const [replies, setReplies] = useState<{ text: string; id: string }[]>([]);
  return (
    <Card className="max-w-xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">{subject}</h2>
        <Button size="compact" variant="secondary" onClick={() => setClosed(!closed)}>
          {closed ? "Reopen" : "Resolve"}
        </Button>
      </header>
      <Select
        label="Priority"
        defaultValue="Normal"
        options={["Low", "Normal", "Urgent"].map((value) => ({ label: value, value }))}
      />
      <div className="grid max-h-60 gap-2 overflow-auto">
        <p className="typography-body">{message}</p>
        {replies.map((r) => (
          <p key={r.id} className="ml-auto rounded-xl bg-muted p-3 text-sm wrap-anywhere">
            {r.text}
          </p>
        ))}
      </div>
      {closed ? (
        <output>Resolved</output>
      ) : (
        <form
          className="grid min-w-0 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const text = String(new FormData(e.currentTarget).get("reply")).trim();
            if (!text) return;
            setReplies([...replies, { text, id: crypto.randomUUID() }]);
            onReply?.(text);
            e.currentTarget.reset();
          }}
        >
          <Textarea name="reply" aria-label="Reply" required placeholder="Reply to customer" />
          <Button type="submit">Reply</Button>
        </form>
      )}
    </Card>
  );
});
