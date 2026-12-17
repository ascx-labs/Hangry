"use client";
import Link from "next/link";
import { memo, useState, useId } from "react";
import { AnimatePresence } from "motion/react";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";
import { ChevronDown, Boxes, PanelsTopLeft, Layers } from "lucide-react";
const groups = [
  { label: "Components", href: "/components", icon: Boxes, detail: "Buttons, forms and controls" },
  { label: "Blocks", href: "/blocks", icon: Layers, detail: "Ready-made sections" },
  { label: "Templates", href: "/templates", icon: PanelsTopLeft, detail: "Complete pages" },
];
export const MegaMenuNavbar = memo(function MegaMenuNavbar({
  brand = "Hangry UI",
  defaultOpen = false,
}: Readonly<{ brand?: string; defaultOpen?: boolean }>) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const reduced = useReducedMotion();
  return (
    <nav aria-label="Main" className="@container w-full max-w-5xl rounded-2xl border bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SiteWordmark brand={brand} />
        <Button
          variant="ghost"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          Explore
          <ChevronDown size={16} />
        </Button>
        <Button href="/templates">Start building</Button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            key="menu"
            id={id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
            className="overflow-hidden"
          >
            <div className="mt-4 grid gap-5 border-t pt-5 @xl:grid-cols-2">
              <div className="grid min-w-0 gap-3">
                {groups.map(({ label, href, icon: Icon, detail }) => (
                  <a
                    key={href}
                    href={href}
                    className="flex items-center gap-4 rounded-xl p-2 hover:bg-muted"
                  >
                    <Icon size={20} />
                    <div>
                      <strong>{label}</strong>
                      <p className="typography-caption">{detail}</p>
                    </div>
                  </a>
                ))}
              </div>
              <Link
                href="/templates/template-agency-website"
                className="flex min-h-40 flex-col justify-end rounded-xl bg-black bg-cover bg-center p-5 text-white"
                style={{ backgroundImage: "linear-gradient(transparent,#000b),url(/1.webp)" }}
              >
                Featured template<strong className="text-xl">Studio North ↗</strong>
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
});
