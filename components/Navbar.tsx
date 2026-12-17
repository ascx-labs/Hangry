"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, X } from "lucide-react";
import { GitHubDark } from "@ridemountainpig/svgl-react";
import ThemeToggle from "@/components/theme-toggle";
import Logo from "@/components/ui/Logo";
import { browseSection } from "@/data/Navlinks";

export default function Navbar() {
  const pathname = usePathname();
  if (
    pathname === "/" ||
    browseSection.links.some(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
  ) {
    return null;
  }

  const iconLinkClass =
    "inline-flex size-10 shrink-0 items-center justify-center border border-border bg-background text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-ring";

  return (
    <header className=" top-0 z-40 w-dvw overflow-x-clip px-2 py-2  sm:px-3 sm:py-3">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 border border-border backdrop-blur  p-2 shadow-sm sm:p-3 lg:grid lg:min-h-16 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-x-6 lg:gap-y-0">
        <div className="flex w-full min-w-0 items-center justify-between gap-3 lg:contents">
          <Link
            href="/"
            aria-label="Hangry UI home"
            className="min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-ring lg:col-start-1"
          >
            <Logo variant="logo" className="size-10" />
          </Link>
          <div className="flex shrink-0 items-center justify-end gap-2 lg:col-start-3 lg:row-start-1">
            <ThemeToggle />
            <Link href="/sponser" aria-label="Sponser" title="Sponser" className={iconLinkClass}>
              <Heart size={19} aria-hidden="true" />
            </Link>
            <a
              href="https://github.com/ascx-studio/ui"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className={iconLinkClass}
            >
              <GitHubDark className="invert dark:invert-0 size-5" aria-hidden="true" />
            </a>
            <details className="group relative lg:hidden">
              <summary
                aria-label="Toggle navigation menu"
                className={`${iconLinkClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
              >
                <Menu size={20} aria-hidden="true" className="group-open:hidden" />
                <X size={20} aria-hidden="true" className="hidden group-open:block" />
              </summary>
              <nav
                aria-label="Main navigation"
                className="absolute right-0 top-full z-50 mt-2 flex min-w-48 flex-col border border-border bg-card p-2 text-sm shadow-xl"
              >
                {browseSection.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    onClick={(event) =>
                      event.currentTarget.closest("details")?.removeAttribute("open")
                    }
                    className="px-3 py-2.5 font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </details>
          </div>
        </div>
        <nav
          aria-label="Main navigation"
          className="hidden min-w-0 text-sm lg:col-start-2 lg:row-start-1 lg:block"
        >
          <div className="flex flex-wrap items-center justify-center gap-1">
            {browseSection.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="whitespace-nowrap border border-transparent px-3 py-2 font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-background hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:border-primary/50 aria-[current=page]:bg-background aria-[current=page]:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
