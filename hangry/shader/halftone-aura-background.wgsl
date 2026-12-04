struct Config {
  metrics: vec4f,
  pointer: vec4f,
  ripple: vec4f,
  cells: vec4f,
}

@group(0) @binding(0) var<uniform> cfg: Config;
struct Theme { mode: vec4f }
@group(1) @binding(0) var<uniform> theme: Theme;

fn hash(cell: vec2f) -> f32 {
  let p = fract(vec3f(cell.xyx) * 0.1031);
  let q = p + dot(p, p.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

fn noise(point: vec2f) -> f32 {
  let cell = floor(point);
  let offset = fract(point);
  let weight = offset * offset * (3.0 - 2.0 * offset);
  let top = mix(hash(cell), hash(cell + vec2f(1.0, 0.0)), weight.x);
  let bottom = mix(hash(cell + vec2f(0.0, 1.0)), hash(cell + 1.0), weight.x);
  return mix(top, bottom, weight.y);
}

fn aura(point: vec2f, time: f32) -> f32 {
  let drift = time * 0.35;
  let top = -0.26 + 0.075 * sin(point.x * 5.0 + drift)
    + 0.048 * sin(point.x * 9.0 - drift * 0.72);
  let bottom = 0.025 + 0.16 * sin(point.x * 3.0 - drift)
    + 0.042 * sin(point.x * 7.0 + drift);
  let upperWidth = 0.018 + 0.020 * noise(vec2f(point.x * 5.3 + drift, 6.0));
  let lowerWidth = 0.012 + 0.015 * noise(vec2f(point.x * 5.5 - drift, 2.0));
  let upperDistance = (point.y - top) / upperWidth;
  let lowerDistance = (point.y - bottom) / lowerWidth;
  let upper = exp(-upperDistance * upperDistance);
  let lower = exp(-lowerDistance * lowerDistance);
  let upperLight = smoothstep(0.26, 0.69, noise(vec2f(point.x * 3.8 + drift, 0.4)));
  let lowerLight = smoothstep(0.19, 0.67, noise(vec2f(point.x * 3.9 - drift, 2.8)));
  return max(upper * upperLight, lower * lowerLight);
}

fn palette(value: f32) -> vec3f {
  let colors = array<vec3f, 7>(
    vec3f(0.84, 0.93, 1.00), vec3f(0.33, 0.44, 0.92), vec3f(0.28, 0.88, 0.81),
    vec3f(0.15, 0.09, 0.85), vec3f(0.51, 0.93, 0.73), vec3f(0.50, 0.74, 0.96),
    vec3f(0.64, 0.40, 0.91)
  );
  let index = (1.0 - abs(fract(value * 0.5) * 2.0 - 1.0)) * 6.0;
  let start = u32(min(floor(index), 5.0));
  return mix(colors[start], colors[start + 1u], index - f32(start));
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let size = cfg.metrics.xy;
  let time = cfg.metrics.z;
  let spacing = max(3.0, cfg.cells.x * min(size.y, size.x * 0.6) / 882.0);
  let grid = (uv - 0.5) * size / spacing;
  let cell = floor(grid);
  let scale = min(size.y, size.x * 1.1);
  let point = (cell + 0.5) * spacing / scale;
  let hoverDelta = point - cfg.pointer.xy * size / scale;
  let hover = exp(-dot(hoverDelta, hoverDelta) * 36.0) * cfg.pointer.z;

  let rippleDelta = point - cfg.ripple.xy * size / scale;
  let rippleDistance = length(rippleDelta);
  let progress = cfg.ripple.z;
  let wave = (rippleDistance - (0.025 + progress * 0.85)) / (0.024 + progress * 0.034);
  let ripple = exp(-wave * wave) * (1.0 - smoothstep(0.12, 1.0, progress));
  let displacement = hoverDelta * hover * 0.18
    + rippleDelta / max(0.001, rippleDistance) * ripple * 0.045;
  let samplePoint = point + displacement;
  let largeNoise = noise(samplePoint * 2.2 + vec2f(time * 0.25, 3.0));
  let ribbons = aura(samplePoint, time);
  let dust = hash(cell + 17.0);
  let hoverLight = hover * (0.17 + 0.27 * dust);
  let tone = clamp((ribbons + hoverLight + ripple * 0.84) * cfg.metrics.w, 0.0, 1.0);
  let radius = pow(tone, 0.70) * 0.63;
  let edge = min(0.12, 0.7 / spacing);
  let distance = length(fract(grid) - 0.5);
  let coverage = 1.0 - smoothstep(max(0.0, radius - edge), radius + edge, distance);
  let color = palette(tone * 0.74 + largeNoise * 0.31 + time * 0.12 + hover * 0.18 + ripple * 0.34 + 0.2);
  let speckSize = 0.045 + 0.10 * hash(cell + vec2f(5.0, 29.0));
  let speckOffset = (vec2f(hash(cell + 31.0), hash(cell + 53.0)) - 0.5) * 0.52;
  let speckDistance = length(fract(grid) - 0.5 - speckOffset);
  let speckMask = step(0.73, dust)
    * (1.0 - smoothstep(speckSize, speckSize + edge, speckDistance));
  let speckShimmer = 0.19 + 0.10 * sin(time * 0.8 + dust * 17.0);
  let speckColor = palette(dust * 2.0 + time * 0.08);
  let paper = vec3f(0.002 * theme.mode.x) + speckColor * speckMask * speckShimmer * cfg.metrics.w;
  return vec4f(mix(paper, color, coverage * smoothstep(0.0, 0.20, tone)), 1.0);
}
