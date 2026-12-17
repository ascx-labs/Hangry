"use client";
import { memo, useId } from "react";
import { HeroCentered } from "@/hangry/blocks/hero-centered";
import { LogoCloud } from "@/hangry/blocks/logo-cloud";
import { FeatureShowcase } from "@/hangry/blocks/feature-showcase";
import { TestimonialWall } from "@/hangry/blocks/testimonial-wall";
import { Faq } from "@/hangry/blocks/faq";
import { CallToAction } from "@/hangry/blocks/call-to-action";
import { Button } from "@/hangry/components/button";

export const LandingPage = memo(function LandingPage({
  brand = "Outline",
  signupHref = "/blocks/signup",
}: Readonly<{ brand?: string; signupHref?: string }>) {
  const features = useId(),
    faq = useId();
  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-10">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <strong>{brand}</strong>
        <nav className="flex flex-wrap gap-2" aria-label="Product">
          <Button size="compact" variant="ghost" href={"#" + features}>
            Features
          </Button>
          <Button size="compact" variant="ghost" href={"#" + faq}>
            FAQ
          </Button>
          <Button size="compact" href={signupHref}>
            Sign up
          </Button>
        </nav>
      </header>
      <HeroCentered primary={signupHref} secondary={"#" + features} />
      <LogoCloud />
      <section id={features} className="grid gap-6">
        <h2 className="typography-section-title">From brief to launch</h2>
        <FeatureShowcase />
      </section>
      <TestimonialWall />
      <Faq
        id={faq}
        title="Common questions"
        items={[
          {
            id: "team",
            question: "Who can join a workspace?",
            answer: "Invite your team by email and choose an access level.",
          },
          {
            id: "plans",
            question: "Can I change plans?",
            answer: "Open billing settings to review the available plans.",
          },
        ]}
      />
      <CallToAction
        title={"Try " + brand}
        description="Bring the whole team into your next project."
        primaryAction={{ label: "Create account", href: signupHref }}
      />
    </div>
  );
});
