"use client";

import { memo, useId, useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/hangry/components/button";

type MobileNavbarMenuProps = {
  links: readonly { label: string; href: string }[];
  activeHref?: string;
};

const MobileNavbarMenu = memo(function MobileNavbarMenu({
  links,
  activeHref,
}: MobileNavbarMenuProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();

  return (
    <>
      <div className="col-start-1 row-start-1 justify-self-start sm:hidden">
        <Button
          variant="ghost"
          className="size-11 p-0!"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          aria-controls={id}
          onClick={() => dialog.current?.showModal()}
        >
          <Menu size={22} aria-hidden="true" />
        </Button>
      </div>
      <dialog
        ref={dialog}
        id={id}
        aria-label="Site navigation"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-background p-4 text-foreground backdrop:overflow-hidden backdrop:overscroll-contain"
      >
        <form method="dialog" className="flex justify-end">
          <Button type="submit" variant="ghost">
            <X size={20} aria-hidden="true" />
            Close
          </Button>
        </form>
        <nav aria-label="Main navigation" className="mt-6">
          <ul className="grid gap-2">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={activeHref === href ? "page" : undefined}
                  onNavigate={() => dialog.current?.close()}
                  className="typography-section-title block rounded-lg px-4 py-3 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-muted"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </>
  );
});

export default MobileNavbarMenu;
