import { memo } from "react";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/theme-toggle";
import MobileNavbarMenu from "@/components/layout/MobileNavbarMenu";

const browseLinks = [
  { label: "Blocks", href: "/blocks" },
  { label: "Components", href: "/components" },
  { label: "Templates", href: "/templates" },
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
      className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-4 py-4 sm:px-6 md:px-10"
    >
      <MobileNavbarMenu links={browseLinks} activeHref={activeHref} />
      <nav
        aria-label="Main navigation"
        className="col-start-1 row-start-1 hidden justify-self-start md:block"
      >
        <ul className="flex items-center gap-1">
          {browseLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={activeHref === link.href ? "page" : undefined}
                className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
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
        className="col-start-2 row-start-1 justify-self-center rounded-sm focus-visible:outline-2 focus-visible:outline-ring"
      >
        <Logo variant="logo" className="size-10" priority={priorityLogo} />
      </Link>
      <div className="col-start-3 row-start-1 justify-self-end">
        <ThemeToggle />
      </div>
    </header>
  );
});

export default PrimaryNavbar;
