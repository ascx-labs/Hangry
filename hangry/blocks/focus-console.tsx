"use client";
import { memo, useRef, useState, useEffect } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Timer, Play, Pause, RotateCcw } from "lucide-react";
const ticks = Array.from({ length: 60 }, (_, i) => i);
function format(n: number) {
  return String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0");
}
export const FocusConsole = memo(function FocusConsole({
  onFinish,
}: Readonly<{ onFinish?: () => void }>) {
  const [duration, setDuration] = useState(1500);
  const [remaining, setRemaining] = useState(1500);
  const [running, setRunning] = useState(false);
  const reduced = useReducedMotion();
  const end = useRef(0);
  function reset(seconds: number) {
    setRunning(false);
    setDuration(seconds);
    setRemaining(seconds);
  }
  function toggle() {
    if (running) {
      setRunning(false);
      return;
    }
    const next = remaining || duration;
    end.current = Date.now() + next * 1000;
    setRemaining(next);
    setRunning(true);
  }
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((end.current - Date.now()) / 1000));
      setRemaining(left);
      if (!left) {
        clearInterval(timer);
        setRunning(false);
        onFinish?.();
      }
    }, 200);
    return () => clearInterval(timer);
  }, [running, onFinish]);
  let status = "Ready",
    action = "Start";
  if (running) {
    status = "Focusing";
    action = "Pause";
  } else if (!remaining) {
    status = "Complete";
    action = "Again";
  } else if (remaining !== duration) {
    status = "Paused";
    action = "Resume";
  }
  return (
    <Card className="w-full max-w-md">
      <div className="grid min-w-0 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="typography-section-title">Focus session</h2>
          <Timer size={20} />
        </div>
        <div className="flex flex-wrap gap-2">
          {[5, 15, 25, 45].map((n) => (
            <Button
              key={n}
              size="compact"
              variant={duration === n * 60 ? "secondary" : "ghost"}
              disabled={running}
              aria-pressed={duration === n * 60}
              onClick={() => reset(n * 60)}
            >
              {n} min
            </Button>
          ))}
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-64 place-items-center">
          <svg className="absolute inset-0 size-full" viewBox="0 0 240 240" aria-hidden>
            {ticks.map((n) => (
              <motion.path
                key={n}
                d="M120 8V22"
                transform={"rotate(" + n * 6 + " 120 120)"}
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="5"
                className="text-lime-700 dark:text-lime-400"
                animate={{ opacity: n < (remaining / duration) * 60 ? 1 : 0.12 }}
                transition={{ duration: reduced ? 0 : 0.2 }}
              />
            ))}
          </svg>
          <div className="grid justify-items-center gap-2">
            <span className="font-mono text-5xl tracking-tighter" role="timer">
              {format(remaining)}
            </span>
            <output className="typography-caption">{status}</output>
          </div>
        </div>
        <div className="flex justify-center gap-2">
          <Button onClick={toggle}>
            {running ? <Pause size={16} /> : <Play size={16} />}
            {action}
          </Button>
          <Button variant="outline" aria-label="Reset" size="icon" onClick={() => reset(duration)}>
            <RotateCcw size={16} />
          </Button>
        </div>
      </div>
    </Card>
  );
});
