"use client";
import { memo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { CopyButton } from "@/hangry/components/copy-button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
const tabs = [1, 2, 3, 4, 5, 6];
export const TearOffPoster = memo(function TearOffPoster({
  email = "studio@example.com",
}: Readonly<{ email?: string }>) {
  const [taken, setTaken] = useState<number[]>([]);
  const reduced = useReducedMotion();
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Tear Off Poster</h2>
        <div className="overflow-hidden rounded-xl bg-orange-300 p-5 text-zinc-950">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <span>OPEN CALL</span>
            <span>NO. 08</span>
          </div>
          <div className="my-8 text-5xl font-black tracking-tighter uppercase">
            Open
            <br />
            studio<span className="text-white">.</span>
          </div>
          <p className="text-sm">Bring a project. Find a collaborator.</p>
        </div>
        <div className="grid h-24 grid-cols-6 border-t border-dashed pt-2">
          {tabs.map((n) => (
            <div className="relative" key={n}>
              <AnimatePresence>
                {!taken.includes(n) && (
                  <motion.button
                    type="button"
                    key={n}
                    aria-label={"Take tab " + n}
                    exit={{ y: reduced ? 0 : 22, rotate: reduced ? 0 : 9, opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.2 }}
                    className="absolute inset-0 mx-0.5 rounded-b-md bg-muted text-sm font-medium [writing-mode:vertical-rl]"
                    onClick={() => setTaken([...taken, n])}
                  >
                    Join · 0{n}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        {taken.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="break-all text-sm">{email}</span>
            <CopyButton text={email} label="Copy email" />
            <Button variant="ghost" onClick={() => setTaken([])}>
              Reset
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
});
