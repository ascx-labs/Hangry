"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Unlink } from "lucide-react";

export const BrokenLink404 = memo(function BrokenLink404({
  path = "/docs/old-guide",
  homeHref = "/",
  onReport,
}: Readonly<{
  path?: string;
  homeHref?: string;
  onReport?: (report: { path: string; note: string }) => Promise<void>;
}>) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const reduced = useReducedMotion();
  return (
    <section className="grid w-full max-w-md min-w-0 justify-items-center gap-3 text-center">
      <Unlink size={36} />
      <h2 className="typography-section-title">404 · Broken link</h2>
      <p className="typography-body">
        This page may have moved. Tell us where you found the link so we can fix it.
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button href={homeHref}>Back home</Button>
        <Button
          variant="outline"
          aria-expanded={open}
          disabled={busy}
          onClick={() => {
            setOpen(!open);
            setMessage("");
          }}
        >
          {open ? "Cancel" : "Report link"}
        </Button>
      </div>
      {open ? (
        <motion.form
          className="grid w-full min-w-0 gap-3 text-left"
          initial={reduced ? false : { opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={async (e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            setBusy(true);
            try {
              await onReport?.({ path, note: String(data.get("note")) });
              setMessage(
                onReport ? "Thanks for reporting this link." : "Demo only. No report was sent.",
              );
              setOpen(false);
            } catch {
              setMessage("Report failed. Please try again.");
            } finally {
              setBusy(false);
            }
          }}
        >
          <code className="rounded-lg bg-muted p-3 break-all">{path}</code>
          <Textarea
            name="note"
            aria-label="Where did you find this link?"
            placeholder="Where did you find this link? (optional)"
            maxLength={500}
          />
          <Button type="submit" disabled={busy}>
            {busy ? "Sending…" : "Send report"}
          </Button>
        </motion.form>
      ) : null}
      <output className="typography-caption">{message}</output>
    </section>
  );
});
