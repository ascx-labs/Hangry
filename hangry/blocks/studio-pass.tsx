"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Avatar } from "@/hangry/components/avatar";
import { QRCode } from "@/hangry/components/qr-code";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";

export const StudioPass = memo(function StudioPass({
  name = "Mira Chen",
  event = "Design systems workshop",
  room = "Hall A · 10 am",
  code = "WORKSHOP-A-01",
}: Readonly<{ name?: string; event?: string; room?: string; code?: string }>) {
  const [back, setBack] = useState(false);
  const reduced = useReducedMotion();
  return (
    <Card className="w-full max-w-sm">
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SiteWordmark brand="Hangry UI" />
          <span className="font-mono text-xs">GUEST / 01</span>
        </div>
        <motion.div
          key={String(back)}
          initial={reduced ? false : { rotateY: 45, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="grid min-h-72 place-items-center rounded-xl bg-lime-300 p-4 text-center text-zinc-950"
        >
          {back ? (
            <>
              <QRCode value={code} label="Session code" />
              <span className="font-mono text-sm">{room}</span>
            </>
          ) : (
            <div className="grid justify-items-center gap-4">
              <Avatar name={name} size={88} className="rounded-full text-2xl!" />
              <strong className="text-3xl font-semibold tracking-tight wrap-break-word">
                {name}
              </strong>
              <span>{event}</span>
              <span className="rounded-full border border-current px-3 py-1 text-xs">
                All sessions
              </span>
            </div>
          )}
        </motion.div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="typography-caption">{room}</span>
          <Button variant="secondary" onClick={() => setBack(!back)}>
            {back ? "Show badge" : "Show QR"}
          </Button>
        </div>
      </div>
    </Card>
  );
});
