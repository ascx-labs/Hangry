struct Config {
  // Width, height, time in seconds, foreground pass.
  scene: vec4f,
}

struct Theme { mode: vec4f }

@group(0) @binding(0) var<uniform> cfg: Config;
@group(1) @binding(0) var<uniform> theme: Theme;

fn hash(n: f32) -> f32 {
  return fract(sin(n * 127.1 + 9.29) * 43758.5453);
}

// Rows at different depths have their own spacing, height, and wind phase.
fn grass(point: vec2f, time: f32, row: vec4f, tint: vec3f, seed: f32, frameEdges: f32) -> vec4f {
  let spacing = row.x;
  let base = row.y;
  let maxHeight = row.z;
  let width = row.w;
  if (point.y > base + 0.03 || point.y < base - maxHeight * 1.2) {
    return vec4f(0.0);
  }

  let cell = floor(point.x / spacing);
  let pixel = 0.75 / cfg.scene.y;
  let halfAspect = cfg.scene.x / (2.0 * cfg.scene.y);
  var layer = vec4f(0.0);
  for (var index = -3; index <= 3; index++) {
    let id = cell + f32(index);
    let key = id + seed;
    let random = hash(key);
    let root = (id + mix(0.16, 0.84, random)) * spacing;
    let edge = smoothstep(0.22, 0.92, abs(root) / halfAspect);
    let height = maxHeight * mix(0.34, 1.0, hash(key + 11.7))
      * mix(1.0, mix(0.82, 1.16, edge), frameEdges);
    let ground = base + (hash(key + 3.9) - 0.5) * 0.046;
    let t = (ground - point.y) / height;
    if (t >= 0.0 && t < 1.0) {
      let gust = sin(root * 5.7 - time * 1.4) * 0.58 + sin(root * 12.0 - time * 2.3) * 0.20;
      let lean = (random - 0.42) * 1.8 + gust + 0.28;
      let stem = root + spacing * (lean * t * t + (hash(key + 54.0) - 0.5) * t);
      let taper = mix(0.65, 1.35, hash(key + 35.5)) * pow(1.0 - t, 0.85);
      let blade = width * taper;
      let coverage = 1.0 - smoothstep(max(0.0, blade - pixel), blade + pixel, abs(point.x - stem));
      let lit = clamp(0.35 + t * 0.70 + (point.x - stem) / width * 0.11, 0.0, 1.0);
      let color = tint * (0.64 + 0.36 * random) * lit;
      layer = vec4f(color * coverage, coverage) + layer * (1.0 - coverage);
    }
  }
  return layer;
}

fn composite(over: vec4f, under: vec4f) -> vec4f {
  return over + under * (1.0 - over.a);
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let point = vec2f((uv.x - 0.5) * cfg.scene.x / cfg.scene.y, uv.y);
  let time = cfg.scene.z;
  if (cfg.scene.w > 0.5) {
    let tall = grass(point, time, vec4f(0.039, 0.96, 0.60, 0.008), vec3f(0.49, 0.68, 0.23), 417.0, 1.0);
    let near = grass(point, time, vec4f(0.032, 1.08, 0.55, 0.009), vec3f(0.32, 0.52, 0.14), 851.0, 1.0);
    let front = grass(point, time, vec4f(0.046, 1.14, 0.42, 0.012), vec3f(0.18, 0.32, 0.10), 127.0, 1.0);
    return composite(front, composite(near, tall));
  }

  let horizon = exp(-abs(uv.y - 0.58) * 4.2);
  let glow = exp(-dot(point - vec2f(-0.24, 0.44), point - vec2f(-0.24, 0.44)) * 2.7);
  let base = vec3f(0.034, 0.077, 0.052) + vec3f(0.050, 0.077, 0.025) * horizon
    + vec3f(0.060, 0.071, 0.031) * glow;
  let sky = mix(base * 0.76, base, theme.mode.x);
  let field = vec4f(sky * (1.0 - smoothstep(0.70, 1.21, uv.y) * 0.60), 1.0);
  let far = grass(point, time, vec4f(0.015, 0.76, 0.23, 0.003), vec3f(0.20, 0.31, 0.125), 43.0, 0.0);
  let middle = grass(point, time, vec4f(0.022, 0.87, 0.34, 0.0045), vec3f(0.28, 0.42, 0.16), 82.0, 0.0);
  let back = grass(point, time, vec4f(0.029, 0.99, 0.42, 0.006), vec3f(0.39, 0.52, 0.19), 266.0, 0.0);
  return composite(back, composite(middle, composite(far, field)));
}
