import { memo } from "react";

import { Card } from "@/hangry/components/card";
import { Avatar } from "@/hangry/components/avatar";

const quotes = [
  {
    name: "Mira Chen",
    role: "Design lead",
    quote: "Our Friday review went from twelve open tabs to one link.",
  },
  {
    name: "Sam Cole",
    role: "Producer",
    quote: "I can see who owns the next step without asking the whole team.",
  },
  { name: "Ada Park", role: "Founder", quote: "We shipped our first campaign in a week." },
  { name: "Tom Reyes", role: "Editor", quote: "I always know which draft is ready for feedback." },
  {
    name: "Jo Singh",
    role: "Photographer",
    quote: "My clients can pick their favourites on a phone during the shoot.",
  },
  {
    name: "Nia Bell",
    role: "Developer",
    quote: "The brief and the release checklist finally live together.",
  },
];
export const TestimonialWall = memo(function TestimonialWall({
  items = quotes,
  title = "From the teams using it",
}: { items?: typeof quotes; title?: string } = {}) {
  return (
    <section className="@container w-full">
      <h2 className="mb-6 typography-section-title">{title}</h2>
      <div className="gap-3 @xl:columns-2 @4xl:columns-3">
        {items.map((q) => (
          <Card key={q.name} className="mb-3 max-w-none break-inside-avoid">
            <blockquote className="typography-body">“{q.quote}”</blockquote>
            <footer className="flex items-center gap-3">
              <Avatar name={q.name} size={36} className="rounded-full" />
              <div className="text-sm font-medium">
                {q.name}
                <p className="typography-caption">{q.role}</p>
              </div>
            </footer>
          </Card>
        ))}
      </div>
    </section>
  );
});
