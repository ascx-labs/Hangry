"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const examples = {
  help: "List commands",
  status: "Working tree clean",
  build: "Compiled 24 routes in 3.2 seconds",
  version: "Studio CLI 1.8.0",
};
export const Terminal = memo(function Terminal({
  commands = examples,
}: Readonly<{ commands?: Record<string, string> }>) {
  const [lines, setLines] = useState([
    { id: "start", command: "help", result: Object.keys(commands).join("   ") + "   clear" },
  ]);
  const reduced = useReducedMotion();
  return (
    <Card className="max-w-2xl">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="typography-section-title">Terminal</h2>
        <span className="typography-caption">Simulation</span>
      </header>
      <div
        role="log"
        className="grid min-h-44 gap-3 overflow-auto rounded-xl bg-zinc-950 p-4 font-mono text-sm text-zinc-100"
      >
        {lines.map((l) => (
          <motion.div
            key={l.id}
            initial={reduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-emerald-300">$ {l.command}</div>
            <pre className="wrap-anywhere whitespace-pre-wrap">{l.result}</pre>
          </motion.div>
        ))}
      </div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const command = String(new FormData(e.currentTarget).get("command")).trim();
          if (!command) return;
          const fallback = Object.hasOwn(commands, command)
            ? commands[command]
            : "Unknown command. Try help.";
          const result =
            command === "help" ? Object.keys(commands).join("   ") + "   clear" : fallback;
          setLines(
            command === "clear"
              ? []
              : [...lines.slice(-4), { id: crypto.randomUUID(), command, result }],
          );
          e.currentTarget.reset();
        }}
      >
        <Input aria-label="Command" placeholder="Try status" autoComplete="off" name="command" />
        <Button type="submit">Run</Button>
      </form>
    </Card>
  );
});
