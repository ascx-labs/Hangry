import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sounds from "@/app/(docs)/sound/sounds.json";
import { soundPacks, packSlug } from "@/lib/sound-packs";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [
    ...sounds.map(({ slug }) => ({ file: `${slug}.json` })),
    ...soundPacks.map(({ slug }) => ({ file: `pack-${slug}.json` })),
  ];
}

async function soundFiles(items: typeof sounds) {
  const template = await readFile(join(process.cwd(), "app/r/sound/sound-template.ts"), "utf8");
  return Promise.all(
    items.map(async (sound) => {
      const wav = await readFile(join(process.cwd(), "public", sound.src), "base64");
      return {
        type: "registry:lib",
        path: `lib/sounds/${sound.slug}.ts`,
        target: `@lib/sounds/${sound.slug}.ts`,
        content: template.replace("__AUDIO__", wav),
      };
    }),
  );
}

export async function GET(_request: Request, { params }: RouteContext<"/r/sound/[file]">) {
  const { file } = await params;
  const pack = soundPacks.find(({ slug }) => file === `pack-${slug}.json`);
  const items = pack
    ? pack.sounds.filter((sound) => sound.group === pack.title)
    : sounds.filter(({ slug }) => file === `${slug}.json`);
  if (!items.length) return new Response(null, { status: 404 });
  return Response.json({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: `sound-${file.slice(0, -5)}`,
    title: pack?.title ?? items[0].name,
    description: pack
      ? `${pack.sounds.length} UI sounds from the ${pack.title} collection.`
      : items[0].description,
    type: "registry:lib",
    registryDependencies: pack?.children.map(
      (group) => `https://ui.razeev.com/r/sound/pack-${packSlug(group)}.json`,
    ),
    files: await soundFiles(items),
  });
}
