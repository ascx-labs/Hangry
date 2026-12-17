import sounds from "@/app/(docs)/sound/sounds.json";

export function packSlug(group: string) {
  return group.toLowerCase().replaceAll(" ", "-");
}

const purbleGroups = ["Comfy Cakes", "Purble Pairs", "Purble Shop"];

export const soundPacks = [...new Set(sounds.map((sound) => sound.group))].map((title) => {
  const children = title === "Purble Place inspired" ? purbleGroups : [];
  return {
    title,
    slug: packSlug(title),
    children,
    sounds: sounds.filter((sound) => sound.group === title || children.includes(sound.group)),
  };
});
