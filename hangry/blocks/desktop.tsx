"use client";
import Image from "next/image";
import { memo, useRef, useState } from "react";
import { useDragControls } from "motion/react";
import type { RefObject, ReactNode } from "react";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";
import { AudioPlayer } from "@/hangry/components/audio-player";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Notion, AppleMusic, Lightroom } from "@ridemountainpig/svgl-react";
import { X, GripHorizontal } from "lucide-react";
const apps = [
  { name: "Notes", icon: Notion },
  { name: "Music", icon: AppleMusic },
  { name: "Photos", icon: Lightroom },
];
const DesktopWindow = memo(function DesktopWindow({
  area,
  name,
  order,
  reduced,
  onFocusWindow,
  onClose,
  children,
}: Readonly<{
  area: RefObject<HTMLDivElement | null>;
  name: string;
  order: number;
  reduced: boolean;
  onFocusWindow: () => void;
  onClose: () => void;
  children: ReactNode;
}>) {
  const controls = useDragControls();
  return (
    <motion.section
      drag
      dragListener={false}
      dragControls={controls}
      dragConstraints={area}
      dragElastic={0}
      dragMomentum={false}
      initial={reduced ? false : { scale: 0.94, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      aria-label={name}
      style={{ zIndex: order }}
      className="absolute max-h-full w-full max-w-sm overflow-auto rounded-2xl border border-border bg-card p-3 shadow-xl"
    >
      <header className="mb-3 flex items-center">
        <button
          type="button"
          className="flex min-h-10 flex-1 cursor-grab touch-none items-center gap-3 text-sm"
          onPointerDown={(e) => {
            onFocusWindow();
            controls.start(e);
          }}
          onClick={onFocusWindow}
        >
          <GripHorizontal size={16} />
          {name}
        </button>
        <Button size="compact" variant="ghost" aria-label={"Close " + name} onClick={onClose}>
          <X size={16} />
        </Button>
      </header>
      {children}
    </motion.section>
  );
});
export const Desktop = memo(function Desktop({
  wallpaper = "/4.webp",
}: Readonly<{ wallpaper?: string }>) {
  const [windows, setWindows] = useState(["Notes"]);
  const [note, setNote] = useState("Review the new illustrations.\nShare the launch plan.");
  const area = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  function focus(name: string) {
    setWindows((list) => [...list.filter((w) => w !== name), name]);
  }
  return (
    <div
      className="grid h-120 w-full grid-rows-[1fr_auto] gap-3 overflow-hidden rounded-2xl bg-zinc-800 bg-cover bg-center p-3"
      style={{ backgroundImage: 'url("' + wallpaper + '")' }}
    >
      <div ref={area} className="relative grid min-h-0 place-items-center">
        {windows.map((name, i) => (
          <DesktopWindow
            key={name}
            area={area}
            name={name}
            order={i}
            reduced={!!reduced}
            onFocusWindow={() => focus(name)}
            onClose={() => setWindows(windows.filter((w) => w !== name))}
          >
            {name === "Notes" && (
              <Textarea
                className="min-h-44"
                aria-label="Notes"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            )}{" "}
            {name === "Music" && <AudioPlayer title="Daybreak" src="/daybreak.wav" />}{" "}
            {name === "Photos" && (
              <Image
                width={480}
                height={270}
                sizes="(max-width: 520px) 90vw, 420px"
                className="aspect-video w-full rounded-xl object-cover"
                src="/1.webp"
                alt="Flower study"
              />
            )}
          </DesktopWindow>
        ))}
      </div>
      <nav
        className="z-10 mx-auto flex gap-2 rounded-2xl border border-white/25 bg-black/25 p-2 backdrop-blur-xl"
        aria-label="Applications"
      >
        {apps.map(({ name, icon: Icon }) => (
          <Button
            key={name}
            size="icon"
            variant="secondary"
            aria-pressed={windows.includes(name)}
            aria-label={name}
            onClick={() => focus(name)}
          >
            <Icon className="size-7" aria-hidden="true" />
          </Button>
        ))}
      </nav>
    </div>
  );
});
