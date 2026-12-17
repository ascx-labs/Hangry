"use client";
import { memo, useState } from "react";
import { ArticleLayout } from "@/hangry/blocks/article-layout";
import { BlogGrid } from "@/hangry/blocks/blog-grid";
import { NewsletterSignup } from "@/hangry/blocks/newsletter-signup";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const PersonalBlog = memo(function PersonalBlog({
  brand = "Field journal",
  subscribe,
}: Readonly<{ brand?: string; subscribe?: (data: FormData) => Promise<void> }>) {
  const [page, setPage] = useState(0);
  const [message, setMessage] = useState("");
  const reduced = useReducedMotion();
  return (
    <section className="grid min-w-0 w-full grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <h1 className="typography-page-title">{brand}</h1>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {["Journal", "Featured", "Subscribe"].map((label, i) => (
            <Button
              variant={page === i ? "secondary" : "ghost"}
              key={label}
              aria-current={page === i ? "page" : undefined}
              onClick={() => setPage(i)}
            >
              {label}
            </Button>
          ))}
        </nav>
      </header>
      <motion.div
        className="min-w-0"
        animate={{ opacity: reduced ? 1 : [0.75, 1], y: reduced ? 0 : [page % 2 ? 4 : -4, 0] }}
        transition={{ duration: 0.16 }}
      >
        <div hidden={page !== 0}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <BlogGrid />
          </div>
        </div>
        <div hidden={page !== 1}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <ArticleLayout />
          </div>
        </div>
        <div hidden={page !== 2}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <NewsletterSignup
              title="Letters from the studio"
              description="New essays and project updates."
              action={async (data) => {
                try {
                  await subscribe?.(data);
                  setMessage(subscribe ? "Subscribed" : "Demo only. No email was sent.");
                } catch {
                  setMessage("Unable to subscribe. Try again.");
                }
              }}
            >
              <output>{message}</output>
            </NewsletterSignup>
          </div>
        </div>
      </motion.div>
    </section>
  );
});
