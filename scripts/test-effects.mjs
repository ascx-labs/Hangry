import assert from "node:assert/strict";
import { resolve } from "node:path";
import { init, effect, target } from "vgpu/node";
import { resolveShader } from "@vgpu/wgsl/runtime";
import { prepareShader } from "@vgpu/wgsl/prepare";
import sharp from "sharp";
import { tmpdir } from "node:os";

const gpu = await init();
try {
  const size = [320, 180];
  const output = target(gpu, { size, format: "rgba8unorm" });
  async function renderer(name, cfg) {
    const { wgsl } = await resolveShader({
      entry: resolve("hangry/shader/" + name + "-background.wgsl"),
      validate: "require",
    });
    const shader = effect(gpu, prepareShader(wgsl), {
      set: { cfg, theme: { mode: [0, 0, 0, 0] } },
    });
    await shader.compile(output);
    return async (changes) => {
      shader.set({ cfg: { ...cfg, ...changes } });
      shader.draw(output);
      return Buffer.from(await output.color.read({ mipLevel: 0, region: "all" }));
    };
  }
  const horizon = await renderer("horizon", {
    size,
    time: 8,
    focalX: 0.5,
    a: [0, 0, 0, 1],
    b: [0, 0, 0.2, 1],
    c: [0, 0, 0.5, 1],
    d: [0, 0, 0.8, 1],
    e: [0, 0, 1, 1],
  });
  const blue = await horizon({});
  assert.deepEqual(blue, await horizon({}));
  assert(!blue.equals(await horizon({ time: 9 })));
  assert(!blue.equals(await horizon({ a: [0, 0, 0, 0] })));
  const right = await horizon({ focalX: 0.9 });
  const bias = (pixels) =>
    pixels.reduce(
      (sum, value, index) => (index % 4 === 2 ? sum + value * (((index >> 2) % 320) - 159.5) : sum),
      0,
    );
  assert(bias(right) > bias(blue));
  const dither = await renderer("dither", {
    metrics: [...size, 3, 0],
    foreground: [0, 1, 0, 1],
    background: [0, 0, 0, 1],
    pointer: [0.5, 0.5, 0, 0],
    ripple: [0.5, 0.5, 0, 0],
  });
  const dots = await dither({});
  assert.deepEqual(dots, await dither({}));
  assert(!dots.equals(await dither({ pointer: [0.5, 0.5, 1, 0] })));
  assert(!dots.equals(await dither({ ripple: [0.5, 0.5, 0.2, 1] })));
  const alpha = dots.filter((_, i) => i % 4 === 3);
  assert(alpha.every((value) => value === 255));
  for (const [name, pixels] of Object.entries({ right, dots }))
    await sharp(pixels, { raw: { width: 320, height: 180, channels: 4 } })
      .png()
      .toFile(resolve(tmpdir(), name + "-hangry.png"));
  console.log("Horizon and Dither pixel checks passed", tmpdir());
} finally {
  gpu.dispose();
}
