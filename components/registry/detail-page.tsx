import type { MDXContent } from "mdx/types";
import { notFound, permanentRedirect } from "next/navigation";
import { getRegistryItem, getRegistryItemHref, type RegistryCategory } from "@/lib/registry";
import { logCatalogDetailRendered } from "@/lib/posthog-logger";
import JsonLd from "@/components/seo/JsonLd";
import { registryStructuredData, siteUrl } from "@/lib/seo";
import DocsPageEntrance from "@/components/registry/docs-page-entrance";
import DocsToc from "@/components/registry/docs-toc";

export default async function DetailPage({
  name,
  category,
  loadContent,
}: Readonly<{
  name: string;
  category: RegistryCategory;
  loadContent: () => Promise<{ default: MDXContent }>;
}>) {
  const item = getRegistryItem(name, category);
  if (!item) notFound();
  if (item.meta?.documentationPage) permanentRedirect(getRegistryItemHref(item));
  if (category === "components" || category === "blocks") logCatalogDetailRendered(category, name);
  const { default: Content } = await loadContent();

  const categoryTitle = {
    components: "Components",
    blocks: "Blocks",
    templates: "Templates",
    shader: "Shaders",
    utils: "Utilities",
  }[category];
  return (
    <div data-registry-detail className="isolate flex min-h-dvh w-full min-w-0 flex-col">
      <DocsPageEntrance
        key={`${category}:${name}`}
        className="relative z-10 min-h-dvh w-full min-w-0 flex-1 bg-background px-6 pt-6 pb-10 sm:px-10 md:px-12 md:pb-14 [&>*:not([data-slot=component-preview])]:mx-auto [&>*:not([data-slot=component-preview])]:w-full [&>*:not([data-slot=component-preview])]:max-w-4xl"
      >
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Hangry UI", item: siteUrl },
              {
                "@type": "ListItem",
                position: 2,
                name: categoryTitle,
                item: `${siteUrl}/${category}`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: item.title,
                item: new URL(getRegistryItemHref(item), siteUrl).href,
              },
            ],
          }}
        />
        <JsonLd data={registryStructuredData(item, category, getRegistryItemHref(item))} />
        <DocsToc />
        <Content />
      </DocsPageEntrance>
    </div>
  );
}
