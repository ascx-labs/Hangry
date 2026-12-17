import Container from "@/components/layout/Container";
import Catalog from "@/components/registry/catalog";
import PrimaryNavbar from "@/components/layout/PrimaryNavbar";
import { pageMetadata } from "@/lib/seo";
import type { ResolvingMetadata } from "next";

export async function generateMetadata(_props: unknown, parent: ResolvingMetadata) {
  return pageMetadata(
    "/templates",
    "React Page Templates",
    "Ready-to-use dashboards, AI workspaces, developer portfolios and landing pages. Explore live previews and install Tailwind CSS templates with shadcn.",
    await parent,
  );
}

export default function Page() {
  return (
    <div className="page-entrance isolate flex min-h-dvh w-full min-w-0 flex-col">
      <div className="relative z-10 min-h-dvh w-full flex-1 bg-background">
        <PrimaryNavbar activeHref="/templates" />
        <Container className="max-w-7xl p-4">
          <h1 className={"typography-page-title"}>Templates</h1>
          <p className={`mt-5 typography-body`}>
            Start with a complete page built from reusable blocks. Explore their previews and adapt
            the details to your project.
          </p>
          <Catalog category="templates" />
        </Container>
      </div>
    </div>
  );
}
