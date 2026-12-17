import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const read = (path) => readFileSync(path, "utf8");
const css = read("app/globals.css");
const { items } = JSON.parse(read("registry.json"));
const problems = [];
let checked = 0;

// Shader palettes and fallback images have their own colors. Their UI classes
// still need to use the same theme as every other component.
const paletteNames =
  "slate gray zinc neutral stone red orange amber yellow lime green emerald teal cyan sky blue indigo violet purple fuchsia pink rose".split(
    " ",
  );
const palette = new RegExp(
  String.raw`\b(?:bg|text|fill|stroke|ring|outline|border|shadow|divide|accent|from|via|to)-(?:black|white|(?:${paletteNames.join("|")})-(?:50|[1-9]00|950))\b`,
);
const literal = /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/i;
for (const root of ["app", "components", "hangry"]) {
  for (const file of readdirSync(root, { recursive: true })) {
    if (!/\.(tsx|mdx)$/.test(file)) continue;
    const path = join(root, file);
    checked++;
    const artwork = path.startsWith(join("hangry", "shader")) || file.endsWith(".mdx");
    read(path)
      .split("\n")
      .forEach((line, index) => {
        if (
          palette.test(line) ||
          (!artwork && literal.test(line)) ||
          /(?:text|border|outline|ring)-\[#/.test(line)
        ) {
          problems.push(`${path}:${index + 1} uses a fixed UI color`);
        }
      });
  }
}

function declarations(selector) {
  const block = css.split(selector + " {")[1]?.split("}")[0];
  if (!block) throw Error("Missing " + selector);
  const values = {};
  for (const declaration of block.split(";")) {
    const match = /^\s*--([\w-]+):/.exec(declaration);
    if (match) values[match[1]] = declaration.slice(match[0].length).trimStart();
  }
  return values;
}
const groups = {
  light: declarations(":root"),
  dark: declarations(".dark"),
  theme: declarations("@theme"),
};
// shadcn supplies its standard palette. Additional colors must travel with each item.
const customColor = /(?:--|\b(?:text|bg|outline|border|fill|stroke)-)([\w-]+)/g;
const portableColor =
  /^(?:(?:tone|grid|gradient)-[a-z]+|on-media|scrim|info|success|warning|destructive-foreground)$/;
for (const item of items) {
  const source = item.files
    .filter((file) => file.path.endsWith(".tsx"))
    .map((file) => read(file.path))
    .join("\n");
  for (const [, key] of source.matchAll(customColor)) {
    if (
      portableColor.test(key) &&
      groups.light[key] &&
      (!item.cssVars?.light?.[key] || !item.cssVars?.dark?.[key])
    )
      problems.push(`${item.name} missing --${key}`);
  }
  for (const [, key] of source.matchAll(/var\(--(color-[\w-]+)\)/g)) {
    if (groups.theme[key] && !item.cssVars?.theme?.[key])
      problems.push(`${item.name} missing --${key}`);
  }
  for (const [utility, styles] of Object.entries(item.css ?? {})) {
    if (!utility.startsWith("@utility surface-")) continue;
    const block = css.split(utility + " {")[1]?.split("}")[0];
    for (const [key, value] of Object.entries(styles)) {
      if (!block?.includes(`${key}: ${value};`))
        problems.push(`${item.name} stale ${utility} ${key}`);
    }
  }
  for (const [group, values] of Object.entries(item.cssVars ?? {})) {
    for (const [key, value] of Object.entries(values)) {
      if (groups[group]?.[key] !== value)
        problems.push(`${item.name} has a stale ${group} variable --${key}`);
    }
  }
}
if (problems.length) throw Error(problems.join("\n"));
console.log(
  `Checked ${checked} UI and documentation files and theme metadata for ${items.length} items.`,
);
