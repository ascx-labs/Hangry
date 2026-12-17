"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
const seed = [
  ["Mira Chen", "Launch schedule", "Could we move the design review to Thursday?"],
  ["Sam Li", "Asset handoff", "The new exports are ready to review."],
  ["Jo Park", "Weekly planning", "Let’s prioritise the onboarding work."],
].map(([from, subject, body], i) => ({
  from,
  subject,
  body,
  unread: i !== 0,
  replies: [] as { id: string; text: string }[],
}));
export const Inbox = memo(function Inbox({
  threads = seed,
  onReply,
}: Readonly<{ threads?: typeof seed; onReply?: (subject: string, text: string) => void }>) {
  const [rows, setRows] = useState(threads);
  const [active, setActive] = useState(rows[0]?.subject);
  const [q, setQ] = useState("");
  const [unread, setUnread] = useState(false);
  const thread = rows.find((t) => t.subject === active);
  return (
    <Card className="@container max-w-4xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Inbox</h2>
        <Button variant="secondary" aria-pressed={unread} onClick={() => setUnread(!unread)}>
          {unread ? "Show all" : "Unread only"}
        </Button>
      </header>
      <div className="grid gap-5 @xl:grid-cols-[2fr_3fr]">
        <div className="grid min-w-0 content-start gap-3">
          <Input
            aria-label="Search threads"
            type="search"
            placeholder="Find a conversation"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          {rows
            .filter(
              (t) =>
                (!unread || t.unread) &&
                (t.subject + t.from).toLowerCase().includes(q.toLowerCase()),
            )
            .map((t) => (
              <button
                key={t.subject}
                type="button"
                aria-pressed={thread === t}
                className="rounded-xl p-3 text-left text-sm hover:bg-muted aria-pressed:bg-muted"
                onClick={() => {
                  setActive(t.subject);
                  setRows(rows.map((r) => (r === t ? { ...t, unread: false } : r)));
                }}
              >
                <strong>{t.from}</strong>
                {t.unread ? " · Unread" : ""}
                <span className="block">{t.subject}</span>
              </button>
            ))}
        </div>
        {thread ? (
          <div className="grid min-w-0 content-start gap-3">
            <h3 className="typography-subsection-title">{thread.subject}</h3>
            <p className="typography-body">{thread.body}</p>
            <div className="max-h-44 overflow-auto">
              {thread.replies.map((r) => (
                <p className="mb-2 rounded-xl bg-muted p-3 text-sm wrap-anywhere" key={r.id}>
                  {r.text}
                </p>
              ))}
            </div>
            <form
              key={active}
              className="grid min-w-0 gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                const text = String(new FormData(e.currentTarget).get("reply")).trim();
                if (!text) return;
                setRows(
                  rows.map((t) =>
                    t === thread
                      ? { ...t, replies: [...t.replies, { text, id: crypto.randomUUID() }] }
                      : t,
                  ),
                );
                onReply?.(thread.subject, text);
                e.currentTarget.reset();
              }}
            >
              <Textarea name="reply" aria-label="Reply" placeholder="Write a reply" required />
              <Button type="submit">Reply</Button>
            </form>
          </div>
        ) : (
          <output>No conversations</output>
        )}
      </div>
    </Card>
  );
});
