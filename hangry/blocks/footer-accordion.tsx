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
export const AccordionFooter = memo(function AccordionFooter({
  brand = "Hangry UI",
}: Readonly<{ brand?: string }>) {
  return (
    <footer className="@container w-full border-t py-6">
      <div className="hidden grid-cols-3 gap-8 @lg:grid">
        {columns.map((group) => (
          <div key={group.title} className="grid min-w-0 gap-3 content-start text-sm">
            <strong>{group.title}</strong>
            {group.links.map(([name, url]) => (
              <a className="text-muted-foreground hover:text-foreground" key={url} href={url}>
                {name}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="@lg:hidden">
        {columns.map((group) => (
          <details key={group.title} className="border-b">
            <summary className="cursor-pointer py-4 font-medium">{group.title}</summary>
            <div className="grid min-w-0 gap-3 pb-5">
              {group.links.map(([name, url]) => (
                <a key={url} href={url}>
                  {name}
                </a>
              ))}
            </div>
          </details>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 mt-8">
        <SiteWordmark brand={brand} />
        <span className="typography-caption">© {brand}</span>
      </div>
    </footer>
  );
});
