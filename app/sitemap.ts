import sounds from "./(docs)/sound/sounds.json";
import type { MetadataRoute } from "next";
import { getRegistryItems, getRegistryItemHref, registryHomepage } from "@/lib/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/components", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/blocks", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/templates", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/shader", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/sound", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/sound/studio", changeFrequency:"monthly" as const, priority:0.7 },
    { path: "/sponser", changeFrequency: "monthly" as const, priority: 0.5 },
    { path: "/privacy", changeFrequency: "monthly" as const, priority: 0.5 },
  ];

  return [
    ...sounds.map(({ slug }) => ({ url: new URL(`/sound/${slug}`, registryHomepage).toString() })),
    ...pages.map(({ path, ...metadata }) => ({
      url: new URL(path, registryHomepage).toString(),
      ...metadata,
    })),
    ...(["components", "blocks", "templates", "shader"] as const).flatMap((category) =>
      getRegistryItems(category)
        .filter((item) => !item.meta?.documentationPage)
        .map((item) => ({
          url: new URL(getRegistryItemHref(item), registryHomepage).toString(),
          changeFrequency: "monthly" as const,
          priority: 0.6,
          images: [new URL(`/previews/${item.name}.png`, registryHomepage).toString()],
        })),
    ),
  ];
}
