import { memo } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/hangry/components/button";

export const HeroCentered = memo(function HeroCentered({
  title = "Give every idea a place to grow.",
  description = "Collect references, sketch a direction and publish a shared brief in one workspace.",
  primary = "/blocks/signup",
  secondary = "/blocks/feature-showcase",
  announcement = "New · Shared collections",
}: {
  title?: string;
  description?: string;
  primary?: string;
  secondary?: string;
  announcement?: string;
} = {}) {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-3 py-16 text-center">
      <span className="rounded-full border border-border bg-card px-4 py-1.5 text-sm">
        {announcement}
      </span>
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{title}</h1>
      <p className="max-w-md typography-body text-balance">{description}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href={primary}>
          Get started <ArrowUpRight size={16} />
        </Button>
        <Button variant="outline" href={secondary}>
          Explore features
        </Button>
      </div>
    </section>
  );
});
