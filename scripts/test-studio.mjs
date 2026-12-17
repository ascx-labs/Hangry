import { init, effect, target, texture, sampler } from "vgpu/node";
import { resolveShader } from "@vgpu/wgsl/runtime";
import { prepareShader } from "@vgpu/wgsl/prepare";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import sharp from "sharp";
const gpu = await init();
const size = [576, 324];
const images = new Map();
// Show both sides of transitions and keep lettering readable in catalog stills.
const previewTime = {
  "liquid-image-transition": 0,
  "lenticular-image": 0,
  "sand-wordmark": 4.7,
  "particle-assembly-wordmark": 0,
  "pixel-dissolve-background": 0,
};
async function load(src) {
  if (images.has(src)) return images.get(src);
  const { data, info } = await sharp("public" + src)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const size = [info.width, info.height];
  const tex = texture(gpu, {
    kind: "2d",
    size,
    format: "rgba8unorm",
    usage: ["texture_binding", "copy_dst"],
  });
  gpu.gpu.queue.writeTexture({ texture: tex.gpu }, data, { bytesPerRow: size[0] * 4 }, size);
  images.set(src, tex);
  return tex;
}
try {
  const out = target(gpu, { size, format: "rgba8unorm" });
  const names = process.argv.slice(2);
  if (!names.length) {
    for (const file of readdirSync("hangry/shader")) {
      if (
        file.endsWith(".wgsl") &&
        readFileSync("hangry/shader/" + file, "utf8").includes("tap: vec4f")
      )
        names.push(file.slice(0, -5));
    }
  }
  for (const name of names) {
    const path = resolve("hangry/shader/" + name);
    const ts = readFileSync(path + ".tsx", "utf8");
    const { wgsl } = await resolveShader({ entry: path + ".wgsl", validate: "require" });
    const set = {};
    if (wgsl.includes("var photo:")) {
      const src =
        ts.match(/src\s*=\s*["'](\/[^"']+)/)?.[1] ??
        (name === "ripple-typography" ? "/wordmark.svg" : "/1.webp");
      set.photo = await load(src);
      set.photoSampler = sampler(gpu, { magFilter: "linear", minFilter: "linear" });
      if (wgsl.includes("var second:"))
        set.second = await load(ts.match(/secondSrc\s*=\s*["'](\/[^"']+)/)[1]);
    }
    const cfg = {
      metrics: [...size, previewTime[name] ?? 1.75, 1],
      pointer: [0.48, 0.47, 0, 0],
      tap: [0.48, 0.47, 0.4, 0.6],
    };
    if (wgsl.includes("controls:"))
      Object.assign(cfg, {
        controls: [1, 0, 0, 0],
        trail: [0.4, 0.35, 0, 0],
        tint: [0, 0, 0, 0],
      });
    const simulation = wgsl.includes("var history:");
    const grids = simulation
      ? Array.from({ length: 2 }, () => target(gpu, { size: [320, 180], format: "rgba16float" }))
      : [];
    if (simulation) set.history = grids[0];
    const shader = effect(gpu, prepareShader(wgsl), {
      set: { ...set, cfg, theme: { mode: [0, 0, 0, 0] } },
    });
    await shader.compile(out);
    if (simulation) await shader.compile(grids[0]);
    async function frame(changes = {}, light = 0) {
      if (simulation) {
        for (let i = 0; i < 32; i++) {
          const input = i >= 24 ? changes : {};
          shader.set({
            history: grids[i % 2],
            cfg: { ...cfg, metrics: [...size, 1.75 + i / 30, 1], ...input },
            theme: { mode: [0, 0, i === 0 ? 2 : 1, i] },
          });
          shader.draw(grids[(i + 1) % 2]);
        }
        shader.set({ history: grids[0] });
      }
      shader.set({ cfg: { ...cfg, ...changes }, theme: { mode: [light, 0, 0, 0] } });
      shader.draw(out);
      return Buffer.from(await out.color.read({ mipLevel: 0, region: "all" }));
    }
    const a = await frame();
    assert(a.equals(await frame()), name + " unstable");
    const b = await frame({
      pointer: [0.48, 0.47, 0, 0.97],
      ...(cfg.controls ? { controls: [1, 0, 1, 1] } : {}),
    });
    if (a.equals(b)) {
      console.error(name + " unchanged");
      process.exitCode = 1;
    }
    if (cfg.controls)
      assert(!a.equals(await frame({ controls: [1.3, 0.25, 0.3, 0] })), name + " controls");
    if (process.env.SAVE_PREVIEWS) {
      for (const light of [0, 1]) {
        const img = sharp(light ? await frame({}, 1) : a, {
          raw: { width: size[0], height: size[1], channels: 4 },
        });
        await img
          .png({ palette: true })
          .toFile("public/previews/" + (light ? "light/" : "") + name + ".png");
      }
    }
    shader.dispose();
    console.log(name);
  }
} finally {
  gpu.dispose();
}
