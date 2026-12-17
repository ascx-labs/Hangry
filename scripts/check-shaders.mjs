import { resolve } from "node:path";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
const paths = process.argv.slice(2).filter((arg) => arg !== "--");
const files = paths.length
  ? paths
  : JSON.parse(readFileSync("registry.json", "utf8")).items.flatMap((item) =>
      item.files.map((file) => file.path).filter((path) => path.endsWith(".wgsl")),
    );
for (const file of new Set(files)) {
  execFileSync(resolve("node_modules/.bin/vgpu"), ["check", "--require-validation", file], {
    stdio: ["ignore", "ignore", "inherit"],
  });
  console.log("Validated", file);
}
