import { memo } from "react";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/theme-toggle";

const browseLinks = [
  { label: "Blocks", href: "/blocks" },
  { label: "Components", href: "/components" },
  { label: "Shaders", href: "/shader" },
] as const;

type PrimaryNavbarProps = {
  activeHref?: string;
  priorityLogo?: boolean;
};

const PrimaryNavbar = memo(function PrimaryNavbar({
  activeHref,
  priorityLogo = false,
}: PrimaryNavbarProps) {
  return (
    <header
      data-primary-navbar
      className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] grid-rows-[auto_auto] items-center gap-x-2 gap-y-2 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:grid-rows-1 sm:px-6 md:px-10"
    >
      <nav
        aria-label="Main navigation"
        className="col-span-2 row-start-2 justify-self-center sm:col-span-1 sm:col-start-1 sm:row-start-1 sm:justify-self-start"
      >
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {browseLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={activeHref === link.href ? "page" : undefined}
                className="whitespace-nowrap rounded-lg px-1.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-muted aria-[current=page]:text-foreground sm:px-2 sm:text-sm"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link
        href="/"
        aria-label="Hangry UI home"
        aria-current={activeHref === "/" ? "page" : undefined}
        className="col-start-1 row-start-1 justify-self-start rounded-sm focus-visible:outline-2 focus-visible:outline-ring sm:col-start-2 sm:justify-self-center"
      >
        <Logo variant="logo" className="size-10" priority={priorityLogo} />
      </Link>
      <div className="col-start-2 row-start-1 justify-self-end sm:col-start-3">
        <ThemeToggle />
      </div>
    </header>
  );
});

export default PrimaryNavbar;
