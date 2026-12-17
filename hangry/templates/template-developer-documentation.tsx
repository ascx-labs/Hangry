"use client";
import { memo, useState } from "react";
import { APIPlayground } from "@/hangry/blocks/api-playground";
import { WebhookManager } from "@/hangry/blocks/webhook-manager";
import { Changelog } from "@/hangry/blocks/changelog";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const DeveloperDocumentation = memo(function DeveloperDocumentation({
  brand = "Atlas API",
}: Readonly<{ brand?: string }>) {
  const [page, setPage] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section className="grid w-full min-w-0 grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <h1 className="typography-page-title">{brand}</h1>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {["Quickstart", "Playground", "Webhooks", "Changes"].map((label, i) => (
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
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <Card className="max-w-2xl">
              <h2 className="typography-section-title">Your first request</h2>
              <p className="typography-body">
                Open the playground and send a GET request to see the project list. Choose POST and
                edit the sample name to create a simulated response.
              </p>
              <code className="rounded-lg bg-muted p-4">GET /projects</code>
              <Button onClick={() => setPage(1)}>Try a request</Button>
            </Card>
          </div>
        </div>
        <div hidden={page !== 1}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <APIPlayground />
          </div>
        </div>
        <div hidden={page !== 2}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <WebhookManager />
          </div>
        </div>
        <div hidden={page !== 3}>
          <div className="grid min-w-0 grid-cols-1 justify-items-center gap-3">
            <Changelog />
          </div>
        </div>
      </motion.div>
    </section>
  );
});
