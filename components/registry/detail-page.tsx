import type { MDXContent } from "mdx/types";
import { notFound, permanentRedirect } from "next/navigation";
import {
  getRegistryItem,
  getRegistryItems,
  getRegistryItemHref,
  type RegistryCategory,
} from "@/lib/registry";
import { logCatalogDetailRendered } from "@/lib/posthog-logger";
import JsonLd from "@/components/seo/JsonLd";
import { registryStructuredData, siteUrl } from "@/lib/seo";
import PreviewNavigation, { PreviewControls } from "./preview-navigation";
import { FavoriteButton } from "./favorites";
import { DocsLayout } from "./docs-layout";

function navigationFor(category: RegistryCategory, name: string) {
  const pages = getRegistryItems(category).filter((item) => !item.meta?.documentationPage);
  const index = pages.findIndex((item) => item.name === name);
  if (pages.length < 2 || index < 0) return null;
  function destination(offset: number) {
    const item = pages[(index + offset + pages.length) % pages.length];
    return { name: item.title, href: getRegistryItemHref(item) };
  }
  const label = {
    components: "component",
    blocks: "block",
    templates: "template",
    shader: "shader",
    utils: "utility",
  }[category];
  return (
    <PreviewNavigation label={label} previous={destination(-1)} next={destination(1)}>
      <FavoriteButton category={category} slug={name} name={pages[index].title} />
    </PreviewNavigation>
  );
}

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
    <DocsLayout key={`${category}:${name}`}>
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
      <PreviewControls value={navigationFor(category, name)}>
        <Content />
      </PreviewControls>
    </DocsLayout>
  );
}
