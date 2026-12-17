"use client";
import { memo, useState } from "react";
import { SupportTicket } from "@/hangry/blocks/support-ticket";
import { StatusPage } from "@/hangry/blocks/status-page";
import { FaqSplit } from "@/hangry/blocks/faq-split";
import { FeedbackBoard } from "@/hangry/blocks/feedback-board";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const CustomerSupportPortal = memo(function CustomerSupportPortal({
  brand = "Help center",
}: Readonly<{ brand?: string }>) {
  const [page, setPage] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section className="grid min-w-0 w-full grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <h1 className="typography-page-title">{brand}</h1>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {["Answers", "Ticket", "Status", "Suggestions"].map((label, i) => (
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
            <FaqSplit />
          </div>
        </div>
        <div hidden={page !== 1}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <SupportTicket />
          </div>
        </div>
        <div hidden={page !== 2}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <StatusPage />
          </div>
        </div>
        <div hidden={page !== 3}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <FeedbackBoard />
          </div>
        </div>
      </motion.div>
    </section>
  );
});
