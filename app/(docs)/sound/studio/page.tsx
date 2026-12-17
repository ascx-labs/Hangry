import Link from "next/link";
import type { ResolvingMetadata } from "next";
import Container from "@/components/layout/Container";
import PrimaryNavbar from "@/components/layout/PrimaryNavbar";
import { pageMetadata } from "@/lib/seo";
import Studio from "./studio";

const description =
  "Sequence sounds, compare clips, map sounds to interactions, and install a custom selection.";
export async function generateMetadata(_props: unknown, parent: ResolvingMetadata) {
  return pageMetadata("/sound/studio", "Sound studio", description, await parent);
}

export default function Page() {
  return (
    <div className="min-h-dvh page-entrance bg-background">
      <PrimaryNavbar activeHref="/sound" />
      <Container className="max-w-5xl p-4">
        <Link href="/sound" className="mb-4 w-fit text-sm text-muted-foreground hover:underline">
          All sounds
        </Link>
        <h1 className="typography-page-title">Sound studio</h1>
        <p className="mt-5 typography-body">{description}</p>
        <Studio />
      </Container>
    </div>
  );
}
