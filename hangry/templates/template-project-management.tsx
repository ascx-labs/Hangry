"use client";
import { memo, useState } from "react";
import { Roadmap } from "@/hangry/blocks/roadmap";
import { TimeTracker } from "@/hangry/blocks/time-tracker";
import { KanbanBoard } from "@/hangry/blocks/kanban-board";
import { DocumentEditor } from "@/hangry/blocks/document-editor";
import { ProjectOverview } from "@/hangry/blocks/project-overview";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";

export const ProjectManagementApp = memo(function ProjectManagementApp({
  brand = "Atlas launch",
}: Readonly<{ brand?: string }>) {
  const [page, setPage] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section className="grid min-w-0 w-full grid-cols-1 gap-6 p-2">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <h1 className="typography-page-title">{brand}</h1>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {["Board", "Overview", "Roadmap", "Time", "Notes"].map((label, i) => (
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
            <KanbanBoard />
          </div>
        </div>
        <div hidden={page !== 1}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <ProjectOverview />
          </div>
        </div>
        <div hidden={page !== 2}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <Roadmap />
          </div>
        </div>
        <div hidden={page !== 3}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <TimeTracker />
          </div>
        </div>
        <div hidden={page !== 4}>
          <div className="grid min-w-0 gap-3 grid-cols-1 justify-items-center">
            <DocumentEditor />
          </div>
        </div>
      </motion.div>
    </section>
  );
});
