"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";
import { ThumbsUp, ThumbsDown } from "lucide-react";

export const FeedbackFooter = memo(function FeedbackFooter({
  brand = "Hangry UI",
  onFeedback,
}: Readonly<{
  brand?: string;
  onFeedback?: (helpful: boolean, comment: string) => Promise<void>;
}>) {
  const [rating, setRating] = useState<boolean>();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const reduced = useReducedMotion();
  return (
    <footer className="grid w-full max-w-3xl min-w-0 gap-3 border-t py-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <span className="font-medium">Was this page helpful?</span>
        <div className="flex gap-2">
          {[true, false].map((yes) => (
            <Button
              key={String(yes)}
              disabled={busy}
              size="compact"
              variant={rating === yes ? "secondary" : "outline"}
              aria-pressed={rating === yes}
              onClick={() => {
                setRating(yes);
                setStatus("");
              }}
            >
              {yes ? <ThumbsUp size={15} /> : <ThumbsDown size={15} />}
              {yes ? "Yes" : "No"}
            </Button>
          ))}
        </div>
      </div>
      {rating !== undefined && (
        <motion.form
          initial={reduced ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid min-w-0 gap-3"
          onSubmit={async (e) => {
            e.preventDefault();
            const comment = String(new FormData(e.currentTarget).get("comment"));
            setBusy(true);
            try {
              await onFeedback?.(rating, comment);
              setStatus(
                onFeedback
                  ? "Thanks for your feedback."
                  : "Preview only. Feedback stayed on this page.",
              );
              setRating(undefined);
            } catch {
              setStatus("Couldn’t send feedback. Please try again.");
            } finally {
              setBusy(false);
            }
          }}
        >
          <Textarea
            aria-label="Comment"
            name="comment"
            placeholder="What would make this page better? (optional)"
            maxLength={500}
          />
          <Button disabled={busy} type="submit">
            {busy ? "Sending…" : "Send feedback"}
          </Button>
        </motion.form>
      )}
      <output className="typography-caption">{status}</output>
    </footer>
  );
});
