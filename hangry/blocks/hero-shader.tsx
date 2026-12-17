import { memo } from "react";
import { MeshGradientBackground } from "@/hangry/shader/mesh-gradient-background";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/hangry/components/button";

export const HeroShader = memo(function HeroShader({
  title = "Design in motion.",
  description = "Explore an interactive collection of real-time backgrounds for the web.",
  href = "/shader/mesh-gradient-background",
  speed = 0.25,
}: { title?: string; description?: string; href?: string; speed?: number } = {}) {
  return (
    <section className="relative isolate flex min-h-96 w-full items-end overflow-hidden rounded-3xl bg-zinc-900 p-6 sm:p-12">
      <MeshGradientBackground
        aria-hidden="true"
        speed={speed}
        className="absolute inset-0 -z-20 min-h-0 border-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black via-black/45 to-transparent"
      />
      <div className="pointer-events-none grid max-w-lg justify-items-start gap-5">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">{title}</h1>
        <p className="typography-body text-white/90!">{description}</p>
        <Button className="pointer-events-auto" href={href}>
          Explore shader <ArrowUpRight size={16} />
        </Button>
      </div>
    </section>
  );
});
