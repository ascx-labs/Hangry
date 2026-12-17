"use client";
import { memo } from "react";
import { useSpring } from "motion/react";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export const PortfolioHero = memo(function PortfolioHero({
  name = "Ari Morgan",
  role = "Creative developer",
  href = "/blocks/spatial-card-gallery",
}: Readonly<{ name?: string; role?: string; href?: string }>) {
  const reduced = useReducedMotion();
  const x = useSpring(0);
  const y = useSpring(0);
  return (
    <section
      className="relative isolate grid min-h-96 w-full content-end gap-5 overflow-hidden rounded-2xl bg-zinc-950 p-6 text-white sm:p-12"
      onPointerMove={(e) => {
        if (reduced || e.pointerType === "touch") return;
        const b = e.currentTarget.getBoundingClientRect();
        x.set(30 * ((e.clientX - b.left) / b.width - 0.5));
        y.set(30 * ((e.clientY - b.top) / b.height - 0.5));
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div
        aria-hidden="true"
        style={{ x: reduced ? 0 : x, y: reduced ? 0 : y, backgroundImage: "url(/1.webp)" }}
        className="absolute -inset-6 -z-20 bg-cover bg-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black to-black/25" />
      <p className="text-sm font-medium">{role}</p>
      <h1 className="text-5xl font-semibold tracking-tight wrap-anywhere sm:text-7xl">
        {name.split(" ").map((word, i) => (
          <motion.span
            key={word}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : i * 0.08 }}
            className="inline-block"
          >
            {word} 
          </motion.span>
        ))}
      </h1>
      <Button href={href} className="justify-self-start">
        View projects <ArrowUpRight size={16} />
      </Button>
    </section>
  );
});
