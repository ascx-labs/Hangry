import { memo } from "react";

import { Button } from "@/hangry/components/button";
import { InteractiveGlobe } from "@/hangry/components/interactive-globe";
import { ArrowUpRight } from "lucide-react";
const places = [
  { name: "Seoul", lat: 37.6, lon: 127 },
  { name: "London", lat: 51.5, lon: 0 },
  { name: "Lagos", lat: 6.5, lon: 3.4 },
  { name: "Lima", lat: -12, lon: -77 },
];
export const InteractiveGlobeHero = memo(function InteractiveGlobeHero({
  title = "Work across time zones.",
  cities = places,
  href = "/blocks/team-members",
}: Readonly<{ title?: string; cities?: typeof places; href?: string }>) {
  return (
    <section className="@container w-full">
      <div className="grid items-center gap-8 py-10 @2xl:grid-cols-2">
        <div className="grid justify-items-start gap-5">
          <span className="typography-caption">Distributed teams</span>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {title}
          </h1>
          <p className="typography-body">
            Find the people behind your projects, wherever they work.
          </p>
          <Button href={href}>
            Meet the team <ArrowUpRight size={16} />
          </Button>
        </div>
        <InteractiveGlobe cities={cities} />
      </div>
    </section>
  );
});
