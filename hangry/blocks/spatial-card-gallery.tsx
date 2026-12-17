"use client";
import { memo, useState } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
const works = [
  { title: "Bloom", src: "/1.webp" },
  { title: "Tide", src: "/2.webp" },
  { title: "Soft focus", src: "/3.webp" },
  { title: "Ember", src: "/4.webp" },
  { title: "Drift", src: "/5.webp" },
];
export const SpatialCardGallery = memo(function SpatialCardGallery({
  items = works,
}: Readonly<{ items?: typeof works }>) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  if (!items.length) return <output>No projects</output>;
  function move(step: number) {
    setIndex((i) => (i + step + items.length) % items.length);
  }
  return (
    <section aria-label="Project gallery" className="w-full max-w-3xl overflow-hidden">
      <div className="relative isolate grid h-80 place-items-center perspective-[900px]">
        {items.map((item, i) => {
          const d = (i - index + items.length) % items.length;
          const offset = d > items.length / 2 ? d - items.length : d;
          return (
            <motion.div
              key={item.title}
              aria-hidden={offset !== 0}
              drag={offset === 0 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.3}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 40) move(info.offset.x > 0 ? -1 : 1);
              }}
              className="absolute grid h-64 w-3/5 touch-pan-y cursor-grab items-end rounded-2xl border border-white/20 bg-zinc-800 bg-cover bg-center p-4 shadow-xl"
              style={{
                backgroundImage: 'linear-gradient(transparent 50%, #000c),url("' + item.src + '")',
                zIndex: items.length - Math.abs(offset),
              }}
              initial={false}
              animate={{
                x: offset * 54 + "%",
                rotateY: offset * -22,
                scale: offset ? 0.8 : 1,
                opacity: Math.abs(offset) > 1 ? 0 : 1,
              }}
              transition={{ duration: reduced ? 0 : 0.32 }}
            >
              <strong className="text-white">{item.title}</strong>
            </motion.div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button aria-label="Previous project" variant="secondary" onClick={() => move(-1)}>
          <ArrowLeft size={16} />
        </Button>
        <output className="typography-caption">
          {index + 1} / {items.length}
        </output>
        <Button aria-label="Next project" variant="secondary" onClick={() => move(1)}>
          <ArrowRight size={16} />
        </Button>
      </div>
    </section>
  );
});
