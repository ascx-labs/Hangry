"use client";
import { memo, useRef, useState } from "react";

import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { SiteWordmark } from "./site-wordmark.shared";
import { Menu, X, ArrowUpRight } from "lucide-react";

export const FullscreenNavbar = memo(function FullscreenNavbar({
  brand = "Hangry UI",
}: Readonly<{ brand?: string }>) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return (
    <nav
      aria-label="Main"
      className="flex flex-wrap items-center justify-between gap-3 w-full border-b p-4"
    >
      <SiteWordmark brand={brand} />
      <Button
        variant="outline"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        Menu
        <Menu size={18} />
      </Button>
      <dialog
        aria-label="Site menu"
        ref={dialog}
        onClose={() => setOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-background p-6 text-foreground"
      >
        {open ? (
          <div className="mx-auto grid max-w-5xl gap-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SiteWordmark brand={brand} />
              <Button variant="outline" onClick={() => dialog.current?.close()}>
                Close
                <X size={18} />
              </Button>
            </div>
            {["Components", "Blocks", "Templates"].map((label, i) => (
              <motion.a
                key={label}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : i * 0.05 }}
                className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 text-3xl font-semibold sm:text-6xl"
                href={"/" + label.toLowerCase()}
              >
                {label}
                <ArrowUpRight />
              </motion.a>
            ))}
          </div>
        ) : null}
      </dialog>
    </nav>
  );
});
