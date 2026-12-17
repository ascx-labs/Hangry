import { memo } from "react";
import { ChartNoAxesCombined, Users, Settings, Sparkles, ArrowUpRight } from "lucide-react";
import { Card } from "@/hangry/components/card";

const tiles = [
  {
    title: "Workspace insights",
    text: "See which projects are gaining momentum.",
    href: "/blocks/dashboard",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Team access",
    text: "Manage roles and invitations.",
    href: "/blocks/team-members",
    icon: Users,
  },
  {
    title: "Personal settings",
    text: "Make the workspace yours.",
    href: "/blocks/account-settings",
    icon: Settings,
  },
  {
    title: "Writing assistant",
    text: "Turn meeting notes into a clear first draft.",
    href: "/blocks/ai-chat",
    icon: Sparkles,
  },
];
export const BentoGrid = memo(function BentoGrid({
  items = tiles,
  title = "One workspace, four essentials",
}: { items?: typeof tiles; title?: string } = {}) {
  return (
    <section className="@container w-full">
      <h2 className="mb-6 typography-section-title">{title}</h2>
      <div className="grid gap-3 @xl:grid-cols-3">
        {items.map(({ title, text, href, icon: Icon }, i) => (
          <Card
            as="a"
            href={href}
            key={title}
            className={
              "min-h-48 max-w-none justify-between " +
              (i % 4 === 0 || i % 4 === 3 ? "@xl:col-span-2" : "")
            }
          >
            <div className="flex justify-between">
              <Icon aria-hidden="true" />
              <ArrowUpRight size={16} />
            </div>
            <div>
              <h3 className="typography-subsection-title">{title}</h3>
              <p className="mt-1 typography-body">{text}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
});
