"use client";

import { memo, useState, type ReactNode } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Cloud, Database, Layers, Mail, Server } from "lucide-react";

type Endpoint = { label: string; icon: ReactNode };
type DiagramProps = {
  center?: Endpoint;
  left?: readonly Endpoint[];
  right?: readonly Endpoint[];
};

const Branch = memo(function Branch({
  nodes,
  reverse = false,
}: {
  nodes: readonly Endpoint[];
  reverse?: boolean;
}) {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState<string>();
  return (
    <div
      className={
        reverse
          ? "relative flex flex-col-reverse @sm:flex-row-reverse flex-1"
          : "relative flex flex-1 flex-col @sm:flex-row"
      }
    >
      <div className="flex items-center justify-around @sm:flex-col">
        {nodes.map((node) => (
          <button
            type="button"
            key={node.label}
            aria-label={node.label}
            aria-expanded={selected === node.label}
            className="grid size-10 place-items-center rounded-lg border border-border bg-card hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setSelected(node.label);
            }}
            onPointerLeave={() => setSelected(undefined)}
            onFocus={() => setSelected(node.label)}
            onBlur={() => setSelected(undefined)}
            onClick={() => setSelected(node.label)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setSelected(undefined);
            }}
          >
            {node.icon}
          </button>
        ))}
      </div>
      <div className="relative min-h-20 flex-1">
        {[false, true].map((vertical) => (
          <svg
            key={String(vertical)}
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className={
              vertical ? "absolute size-full @sm:hidden" : "absolute hidden size-full @sm:block"
            }
          >
            {nodes.map(({ label }, i) => {
              const offset = (100 * (i + 0.5)) / nodes.length;
              const start = reverse ? 100 : 0;
              const end = 100 - start;
              const d = vertical
                ? `M${offset} ${start} C${offset} 50 50 50 50 ${end}`
                : `M${start} ${offset} C50 ${offset} 50 50 ${end} 50`;
              return (
                <g key={label}>
                  <path
                    d={d}
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    className="stroke-border"
                    strokeWidth={2}
                  />
                  {reduced === false && (
                    <motion.path
                      d={d}
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                      className="stroke-primary"
                      strokeWidth={2}
                      strokeDasharray="12 300"
                      animate={{ strokeDashoffset: reverse ? [-300, 0] : [0, -300] }}
                      transition={{
                        duration: 3,
                        delay: i * 0.25,
                        ease: "linear",
                        repeat: Infinity,
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>
        ))}
        {selected && (
          <span
            role="tooltip"
            className="absolute left-1/2 top-1/2 z-10 w-max max-w-full -translate-x-1/2 -translate-y-1/2 rounded-md border border-border bg-popover px-2 py-1 text-popover-foreground text-base font-medium wrap-break-word"
          >
            {selected}
          </span>
        )}
      </div>
    </div>
  );
});

export const ConnectionDiagram = memo(function ConnectionDiagram({
  center = { label: "Gateway", icon: <Layers /> },
  left = [
    { label: "Cloud", icon: <Cloud /> },
    { label: "Server", icon: <Server /> },
  ],
  right = [
    { label: "Database", icon: <Database /> },
    { label: "Email", icon: <Mail /> },
  ],
}: DiagramProps = {}) {
  return (
    <div className="@container w-full">
      <div className="flex flex-col @sm:h-60 @sm:flex-row">
        <Branch nodes={left} />
        <div
          role="img"
          aria-label={center.label}
          className="grid size-16 place-items-center self-center rounded-xl border border-border bg-card text-foreground"
        >
          {center.icon}
        </div>
        <Branch nodes={right} reverse />
      </div>
    </div>
  );
});
