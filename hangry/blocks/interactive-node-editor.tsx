"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const nodes = [
  { name: "Input", x: 21, y: 24 },
  { name: "Filter", x: 76, y: 24 },
  { name: "Store", x: 21, y: 76 },
  { name: "Output", x: 76, y: 76 },
];
export const InteractiveNodeEditor = memo(function InteractiveNodeEditor() {
  const [source, setSource] = useState<number>();
  const [links, setLinks] = useState([
    [0, 1],
    [1, 3],
  ]);
  const reduced = useReducedMotion();
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Interactive Node Editor</h2>
        <div className="relative h-64 rounded-xl border bg-muted">
          <svg
            className="absolute size-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            {links.map(([a, b]) => (
              <motion.line
                key={a + "-" + b}
                initial={{ opacity: reduced ? 1 : 0 }}
                animate={{ opacity: 1 }}
                x1={nodes[a].x}
                x2={nodes[b].x}
                y1={nodes[a].y}
                y2={nodes[b].y}
                stroke="currentColor"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {nodes.map(({ x, y, name }, i) => (
            <Button
              key={name}
              className="absolute -translate-1/2 "
              style={{ left: x + "%", top: y + "%" }}
              variant={source === i ? "primary" : "outline"}
              aria-pressed={source === i}
              onClick={() => {
                if (source === undefined) {
                  setSource(i);
                  return;
                }
                if (i !== source) {
                  const a = Math.min(i, source),
                    b = Math.max(i, source);
                  const next = links.filter(([s, t]) => s !== a || t !== b);
                  setLinks(next.length === links.length ? [...links, [a, b]] : next);
                }
                setSource(undefined);
              }}
            >
              {name}
            </Button>
          ))}
        </div>
        <output className="typography-caption">
          {source === undefined ? "Choose a starting node" : "Choose another node to toggle a link"}{" "}
          · {links.map(([a, b]) => nodes[a].name + " ↔ " + nodes[b].name).join(", ")}
        </output>
      </div>
    </Card>
  );
});
