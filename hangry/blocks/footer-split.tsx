import { memo } from "react";

import { SiteWordmark } from "./site-wordmark.shared";
const columns = [
  {
    title: "Product",
    links: [
      ["Components", "/components"],
      ["Blocks", "/blocks"],
      ["Templates", "/templates"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["What’s new", "/blocks/changelog"],
      ["Pricing", "/blocks/pricing"],
      ["Help", "/blocks/faq"],
    ],
  },
  {
    title: "Studio",
    links: [
      ["Team", "/blocks/team-showcase"],
      ["Careers", "/blocks/careers-listing"],
      ["Journal", "/blocks/blog-grid"],
    ],
  },
];
export const SplitFooter = memo(function SplitFooter({
  brand = "Hangry UI",
  description = "An independent design studio building tools for creative teams.",
}: Readonly<{ brand?: string; description?: string }>) {
  return (
    <footer className="@container w-full border-t py-8">
      <div className="grid gap-8 @2xl:grid-cols-[2fr_3fr]">
        <div className="grid min-w-0 content-start gap-3">
          <SiteWordmark brand={brand} />
          <p className="max-w-xs typography-body">{description}</p>
        </div>
        <div className="grid grid-cols-2 gap-6 @md:grid-cols-3">
          {columns.map((group) => (
            <div key={group.title} className="grid min-w-0 content-start gap-3 text-sm">
              <strong>{group.title}</strong>
              {group.links.map(([name, url]) => (
                <a className="text-muted-foreground hover:text-foreground" key={url} href={url}>
                  {name}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
});
