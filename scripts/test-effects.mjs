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
      entry: resolve("hangry/shader/" + name + ".wgsl"),
      validate: "require",
    });
    const shader = effect(gpu, prepareShader(wgsl), {
      set: { cfg, theme: { mode: [0, 0, 0, 0] } },
    });
    await shader.compile(output);
    return async (changes, mode = [0, 0, 0, 0]) => {
      shader.set({ cfg: { ...cfg, ...changes }, theme: { mode } });
      shader.draw(output);
      return Buffer.from(await output.color.read({ mipLevel: 0, region: "all" }));
    };
  }
  const horizon = await renderer("horizon-background", {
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
  const dither = await renderer("dither-background", {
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
  assert(!dots.equals(await dither({ metrics: [...size, 3, 1] })));
  assert.deepEqual(dots, await dither({ ripple: [0.5, 0.5, 0.7, 1] }));
  assert(!dots.equals(await dither({}, [1, 0, 0, 0])));
  const alpha = dots.filter((_, i) => i % 4 === 3);
  assert(alpha.every((value) => value === 255));
  const ray = await renderer("wordmark-light-ray", { ray: [668.5, 168, 0, 0], intensity: 1 });
  const beam = await ray({});
  assert.deepEqual(beam, await ray({}));
  assert(!beam.equals(await ray({ ray: [200, 168, 0, 1] })));
  for (const mode of [
    [0, 0, 0, 0],
    [1, 0, 0, 0],
    [1, 1, 0, 0],
  ]) {
    const off = await ray({ intensity: 0 }, mode);
    const energy = (pixels) => pixels.reduce((sum, v, i) => sum + Math.abs(v - off[i]), 0);
    const dim = energy(await ray({ intensity: 0.5 }, mode));
    const normal = energy(await ray({}, mode));
    const bright = energy(await ray({ intensity: 2 }, mode));
    assert(dim > 0 && normal > dim && bright > normal);
    assert.deepEqual(off, await ray({ intensity: 0, ray: [0, 0, 2, 1] }, mode));
  }
  for (const name of ["led", "ascii-stream", "liquid-chrome"]) {
    const render = await renderer(name + "-background", {
      metrics: [...size, 1, 1],
      pointer: [0.5, 0.5, 0, 10],
      ...(name === "liquid-chrome" ? { settings: [1.6, 0.8, 0.3, 1] } : {}),
    });
    const idle = await render({});
    assert.deepEqual(idle, await render({}));
    assert(!idle.equals(await render({ metrics: [...size, 2, 2] })), name + " time");
    assert(!idle.equals(await render({ pointer: [0.38, 0.52, 1, 0.1] })), name + " pointer");
  }
  for (const [name, pixels] of Object.entries({ right, dots, beam }))
    await sharp(pixels, { raw: { width: 320, height: 180, channels: 4 } })
      .png()
      .toFile(resolve(tmpdir(), name + "-hangry.png"));
  console.log("Shader pixel checks passed", tmpdir());
} finally {
  gpu.dispose();
}
