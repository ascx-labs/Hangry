import Link from "next/link";
import { AudioLines } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { ResolvingMetadata } from "next";
import Container from "@/components/layout/Container";
import PrimaryNavbar from "@/components/layout/PrimaryNavbar";
import { pageMetadata } from "@/lib/seo";
import Catalog from "@/components/registry/catalog";

const description =
  "Preview sounds for buttons, notifications, and other interactions. Install individual sounds or entire packs with shadcn.";

export async function generateMetadata(_props: unknown, parent: ResolvingMetadata) {
  return pageMetadata("/sound", "Sounds", description, await parent);
}

export default function Page() {
  return (
    <div className="isolate flex min-h-dvh w-full min-w-0 page-entrance flex-col">
      <div className="relative z-10 min-h-dvh w-full flex-1 bg-background">
        <PrimaryNavbar activeHref="/sound" />
        <Container className="max-w-7xl p-4">
          <div className="flex items-center justify-between gap-3">
            <h1 className="typography-page-title">Sounds</h1>
            <Link
              className={buttonVariants({ variant: "outline", size: "lg" })}
              href="/sound/studio"
            >
              <AudioLines aria-hidden="true" />
              Sound studio
            </Link>
          </div>
          <p className="mt-5 typography-body">{description}</p>
          <Catalog category="sound" />
        </Container>
      </div>
    </div>
  );
}
