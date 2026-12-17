import { getRegistryItemHref, getRegistryItems, type RegistryCategory } from "@/lib/registry";
import { usesVgpu } from "@/lib/seo";
import { TabsList, TabsTrigger } from "@/hangry/components/tabs";
import { Suspense } from "react";
import { CatalogSearchControl, CatalogTabs } from "./catalog-tabs";
import sidebarData from "@/data/sidebar.json";

export default function Catalog({ category }: Readonly<{ category: RegistryCategory }>) {
  const items = getRegistryItems(category)
    .filter((item) => !item.meta?.documentationPage)
    .map((item) => ({
      name: item.name,
      title: item.title,
      href: getRegistryItemHref(item),
      gpu: category === "shader" && usesVgpu(item),
    }));
  const groupLabel = {
    shader: "Shaders",
    blocks: "Blocks",
    templates: "Templates",
    components: "Components",
    utils: "Utilities",
  }[category];
  const searchItems = items.map((item) => ({
    id: item.href,
    label: item.title,
    group: groupLabel,
    keywords: [item.name],
  }));
  const componentItems = new Map(items.map((item) => [item.name, item]));
  const sidebarCategory = sidebarData.categories[category as keyof typeof sidebarData.categories];
  const groups = sidebarCategory
    ? [...new Set(sidebarCategory.items.flatMap((item) => (item.group ? [item.group] : [])))]
        .map((title) => ({
          title,
          items: sidebarCategory.items
            .filter((item) => item.group === title)
            .flatMap((item) => {
              const registryItem = componentItems.get(item.slug);
              return registryItem ? [registryItem] : [];
            }),
        }))
        .filter((group) => group.items.length)
    : [];

  const filters = [{ title: "All", items }, ...groups];
  return (
    <Suspense>
      <CatalogTabs category={category} filters={filters}>
        <div className="flex w-full min-w-0 items-center gap-2">
          <div className="max-w-4xl min-w-0 scrollbar-none overflow-x-auto rounded-lg bg-muted [&::-webkit-scrollbar]:hidden">
            <TabsList
              aria-label={`Filter ${category} by category`}
              className="bg-transparent dark:bg-transparent"
            >
              {filters.map((group) => (
                <TabsTrigger key={group.title} value={group.title}>
                  {group.title}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <CatalogSearchControl items={searchItems} />
        </div>
      </CatalogTabs>
    </Suspense>
  );
}
