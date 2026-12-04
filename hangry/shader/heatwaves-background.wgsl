struct Theme { mode: vec4f };
@group(1) @binding(0) var<uniform> theme: Theme;

struct Config {
  // CSS width, CSS height, speed-scaled seconds, reserved.
  metrics: vec4f,
  // Pointer uv, hover strength, reserved.
  pointer: vec4f,
};
@group(0) @binding(0) var<uniform> cfg: Config;

const PAPER = vec3f(255.0, 244.0, 232.0) / 255.0;
const APRICOT = vec3f(255.0, 176.0, 103.0) / 255.0;
const COPPER = vec3f(224.0, 106.0, 44.0) / 255.0;
const NIGHT = vec3f(20.0, 12.0, 9.0) / 255.0;
const EMBER = vec3f(122.0, 46.0, 18.0) / 255.0;
const AMBER = vec3f(232.0, 137.0, 58.0) / 255.0;
const HIGHLIGHT = vec3f(255.0, 215.0, 161.0) / 255.0;

fn to_linear(color: vec3f) -> vec3f {
  return mix(
    color / 12.92,
    pow((color + 0.055) / 1.055, vec3f(2.4)),
    step(vec3f(0.04045), color),
  );
}

fn to_srgb(color: vec3f) -> vec3f {
  return mix(
    color * 12.92,
    1.055 * pow(color, vec3f(1.0 / 2.4)) - 0.055,
    step(vec3f(0.0031308), color),
  );
}

fn hash12(p: vec2f) -> f32 {
  var p3 = fract(vec3f(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + vec3f(33.33));
  return fract((p3.x + p3.y) * p3.z);
}

fn palette(band: f32, rise: f32, light: bool) -> vec3f {
  let heat = clamp(band, 0.0, 1.0);
  if (light) {
    let warm = mix(to_linear(PAPER), to_linear(APRICOT), heat);
    let upper = smoothstep(0.55, 1.0, rise) * band;
    return mix(warm, to_linear(COPPER), upper);
  }

  let ember = mix(to_linear(NIGHT), to_linear(EMBER), smoothstep(0.0, 0.5, heat));
  let amber = mix(ember, to_linear(AMBER), smoothstep(0.4, 0.9, heat));
  let crest = smoothstep(0.82, 1.0, band) * smoothstep(0.45, 1.0, rise);
  return mix(amber, to_linear(HIGHLIGHT), crest);
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let size = max(cfg.metrics.xy, vec2f(1.0));
  let aspect = size.x / size.y;
  let rise = 1.0 - uv.y;
  let time = cfg.metrics.z;
  let cursor = uv - cfg.pointer.xy;
  let influence = exp(-dot(vec2f(cursor.x * aspect, cursor.y), vec2f(cursor.x * aspect, cursor.y)) * 14.0)
    * cfg.pointer.z;
  // Slow climb. Subtracting time carries each crest toward the top of the frame.
  let wobble = sin(uv.x * 8.0 + time * 0.45) * (0.012 + rise * 0.02)
    + sin(uv.x * 18.0 - time * 0.7) * rise * 0.008;
  let field = uv.y - time * 0.08 + wobble - influence * 0.07
    + sin(uv.x * 16.0 - time * 0.9) * influence * 0.05;
  let band = 0.5 + 0.5 * sin(field * 34.0);
  let hot = clamp(band + influence * 0.45, 0.0, 1.0);
  let fringe = 0.006;
  let light = theme.mode.x > 0.5;
  let color = to_srgb(vec3f(
    palette(clamp(0.5 + 0.5 * sin((field + fringe) * 34.0) + influence * 0.45, 0.0, 1.0), rise, light).r,
    palette(hot, rise, light).g,
    palette(clamp(0.5 + 0.5 * sin((field - fringe) * 34.0) + influence * 0.45, 0.0, 1.0), rise, light).b,
  ));
  let grain = (hash12(floor(uv * size)) - 0.5) * 0.015;
  return vec4f(clamp(color + vec3f(grain), vec3f(0.0), vec3f(1.0)), 1.0);
}
