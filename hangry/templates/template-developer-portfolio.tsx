"use client";
import { memo, useId } from "react";
import { PortfolioHero } from "@/hangry/blocks/portfolio-hero";
import { SpatialCardGallery } from "@/hangry/blocks/spatial-card-gallery";
import { GitHubContributionGraph } from "@/hangry/blocks/github-contribution-graph";
import { CallToAction } from "@/hangry/blocks/call-to-action";
import { Button } from "@/hangry/components/button";

export const DeveloperPortfolio = memo(function DeveloperPortfolio({
  name = "Ari Morgan",
  email = "ari@example.com",
}: Readonly<{ name?: string; email?: string }>) {
  const projects = useId();
  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-10">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <strong>{name}</strong>
        <Button size="compact" variant="outline" href={"mailto:" + email}>
          Contact
        </Button>
      </header>
      <PortfolioHero name={name} href={"#" + projects} />
      <section id={projects} className="grid min-w-0 grid-cols-1 justify-items-center gap-4">
        <h2 className="typography-section-title">Selected work</h2>
        <SpatialCardGallery />
        <GitHubContributionGraph />
      </section>
      <CallToAction
        title="Have a project in mind?"
        description="Send me a short brief and your timeline."
        primaryAction={{ href: "mailto:" + email, label: "Get in touch" }}
      />
    </div>
  );
});
