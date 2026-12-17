// Run one clean consumer per item. Pass names to select a subset.
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve, join } from "node:path";
import { tmpdir } from "node:os";
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const { items } = read("registry.json");
const root = read("package.json");
const names = process.argv.slice(2);
const selected = names.length
  ? names.map((name) => {
      const item = items.find((i) => i.name === name);
      if (!item) throw Error("Unknown item " + name);
      return item;
    })
  : items;
for (const item of selected)
  for (const alias of item.name === "horizon-background"
    ? ["@/components", "~/design"]
    : ["@/components"]) {
    const cwd = mkdtempSync(join(tmpdir(), "hangry-install-"));
    console.log(item.name, alias, cwd);
    const write = (path, body) =>
      writeFileSync(join(cwd, path), typeof body === "string" ? body : JSON.stringify(body));
    const run = (cmd, ...args) =>
      execFileSync(cmd, args, {
        cwd,
        stdio: "inherit",
        env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
      });
    const shader = item.files.some((file) => file.path.endsWith(".wgsl"));
    const dependencies = Object.fromEntries(
      [
        "next",
        "react",
        "react-dom",
        "typescript",
        "@types/node",
        "@types/react",
        "@types/react-dom",
        "tailwindcss",
        "@tailwindcss/postcss",
      ].map((name) => [name, root.dependencies[name] ?? root.devDependencies[name]]),
    );
    write("package.json", { name: "install-test", private: true, dependencies });
    mkdirSync(join(cwd, "app"));
    write("tsconfig.json", {
      compilerOptions: {
        target: "es2020",
        jsx: "react-jsx",
        module: "esnext",
        moduleResolution: "bundler",
        strict: true,
        skipLibCheck: true,
        paths: { [alias[0] + "/*"]: ["./*"] },
      },
    });
    write("components.json", {
      style: "new-york",
      rsc: true,
      tsx: true,
      tailwind: { config: "", css: "app/globals.css", baseColor: "neutral", cssVariables: true },
      aliases: {
        components: alias,
        ui: alias + "/ui",
        lib: alias[0] + "/lib",
        hooks: alias[0] + "/hooks",
        utils: alias[0] + "/lib/utils",
      },
    });
    write(
      "app/layout.tsx",
      'import "./globals.css"; export default function Layout({children}:{children:React.ReactNode}){return <html><body>{children}</body></html>}',
    );
    write("app/globals.css", '@import "tailwindcss";');
    write("postcss.config.mjs", 'export default {plugins:{"@tailwindcss/postcss":{}}}');
    write(
      "next.config.mjs",
      shader
        ? 'import {wgslTurbopackRule} from "@vgpu/wgsl/next";export default {turbopack:{rules:{"*.wgsl":wgslTurbopackRule()}}}'
        : "export default {}",
    );
    if (shader) write("wgsl-env.d.ts", readFileSync("wgsl-env.d.ts", "utf8"));
    const entryFile =
      item.files.find((file) => file.path.endsWith("/" + item.name + ".tsx")) ??
      item.files.find((file) => /\.tsx?$/.test(file.path));
    const entry = entryFile.target.replace("@components", alias).replace(/\.tsx?$/, "");
    write(
      "app/page.tsx",
      `import * as installed from "${entry}";export default function Page(){return <main>{Object.keys(installed).join(",")}</main>}`,
    );
    write("item.json", {
      ...item,
      files: item.files.map((f) => ({ ...f, content: readFileSync(f.path, "utf8") })),
    });
    run("bun", "install");
    run(resolve("node_modules/.bin/shadcn"), "add", "./item.json", "-y");
    run("node_modules/.bin/tsc", "--noEmit");
    run("node_modules/.bin/next", "build");
    rmSync(cwd, { recursive: true, force: true });
  }
