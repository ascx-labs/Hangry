"use client";
import { memo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CopyButton } from "@/hangry/components/copy-button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";
import { Plus } from "lucide-react";
const sample = [
  { title: "Daybreak", cover: "/1.webp", credit: "Sound by Studio North · Artwork by L. Chen" },
  { title: "Evening", cover: "/5.webp", credit: "Sound by Studio North · Artwork by F. Cole" },
];
export const LinerNotesFooter = memo(function LinerNotesFooter({
  brand = "Hangry UI",
  releases = sample,
}: Readonly<{ brand?: string; releases?: typeof sample }>) {
  const [active, setActive] = useState(releases[0]?.title ?? "");
  const reduced = useReducedMotion();
  return (
    <footer className="grid min-w-0 gap-3 w-full max-w-4xl border-t py-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <span className="typography-caption font-mono">
          STUDIO ARCHIVE / {releases.length.toString().padStart(2, "0")}
        </span>
      </div>
      {releases.map((item, i) => (
        <div key={item.title} className="border-b">
          <button
            type="button"
            className="flex w-full items-center gap-4 py-3 text-left"
            aria-expanded={active === item.title}
            onClick={() => setActive(active === item.title ? "" : item.title)}
          >
            <Image
              width={56}
              height={56}
              alt=""
              src={item.cover}
              className="size-14 rounded-lg object-cover"
            />
            <span className="grid flex-1 gap-1">
              <span className="typography-caption font-mono">
                VOL. {String(i + 1).padStart(2, "0")}
              </span>
              <strong>{item.title}</strong>
            </span>
            <motion.span
              animate={{ rotate: active === item.title ? 45 : 0 }}
              transition={{ duration: reduced ? 0 : 0.18 }}
            >
              <Plus size={18} />
            </motion.span>
          </button>
          <motion.div
            initial={false}
            inert={active !== item.title}
            animate={{ height: active === item.title ? "auto" : 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <p className="typography-caption">{item.credit}</p>
              <CopyButton label="Copy credit" text={item.title + " — " + item.credit} />
            </div>
          </motion.div>
        </div>
      ))}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <Link href="/blocks/music-player">Listen to the collection ↗</Link>
        <Link href="/blocks/team-showcase">Meet the team</Link>
      </div>
    </footer>
  );
});
