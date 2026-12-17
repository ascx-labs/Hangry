struct Theme { mode: vec4f };
@group(1) @binding(0) var<uniform> theme: Theme;

struct Config {
  // CSS width, CSS height, speed-scaled seconds, raw seconds.
  metrics: vec4f,
  // Pointer uv, hover amount, seconds since the last click.
  pointer: vec4f,
};
@group(0) @binding(0) var<uniform> cfg: Config;

const VIOLET = vec3f(0.322, 0.153, 1.0);
const PINK = vec3f(1.0, 0.624, 0.988);
const WARM = vec3f(1.0, 0.82, 0.74);

fn hash21(p: vec2f) -> f32 {
  var q = fract(p * vec2f(0.1031, 0.11369));
  q += dot(q, q.yx + 19.19);
  return fract((q.x + q.y) * q.y);
}

fn row_bits(id: u32, row: u32) -> u32 {
  switch (id) {
    case 0u: { return array<u32, 7>(14u, 17u, 17u, 31u, 17u, 17u, 17u)[row]; }
    case 1u: { return array<u32, 7>(30u, 17u, 17u, 30u, 17u, 17u, 30u)[row]; }
    case 2u: { return array<u32, 7>(15u, 16u, 16u, 16u, 16u, 16u, 15u)[row]; }
    case 3u: { return array<u32, 7>(31u, 16u, 16u, 30u, 16u, 16u, 31u)[row]; }
    case 4u: { return array<u32, 7>(15u, 16u, 16u, 23u, 17u, 17u, 15u)[row]; }
    case 5u: { return array<u32, 7>(17u, 18u, 20u, 24u, 20u, 18u, 17u)[row]; }
    case 6u: { return array<u32, 7>(30u, 17u, 17u, 30u, 20u, 18u, 17u)[row]; }
    case 7u: { return array<u32, 7>(15u, 16u, 16u, 14u, 1u, 1u, 30u)[row]; }
    case 8u: { return array<u32, 7>(17u, 17u, 10u, 4u, 10u, 17u, 17u)[row]; }
    case 9u: { return array<u32, 7>(31u, 1u, 2u, 4u, 8u, 16u, 31u)[row]; }
    case 10u: { return array<u32, 7>(14u, 17u, 19u, 21u, 25u, 17u, 14u)[row]; }
    case 11u: { return array<u32, 7>(14u, 17u, 1u, 2u, 4u, 8u, 31u)[row]; }
    case 12u: { return array<u32, 7>(30u, 1u, 1u, 14u, 1u, 1u, 30u)[row]; }
    case 13u: { return array<u32, 7>(31u, 16u, 16u, 30u, 1u, 1u, 30u)[row]; }
    case 14u: { return array<u32, 7>(14u, 16u, 16u, 30u, 17u, 17u, 14u)[row]; }
    case 15u: { return array<u32, 7>(14u, 17u, 17u, 14u, 17u, 17u, 14u)[row]; }
    case 16u: { return array<u32, 7>(14u, 17u, 17u, 15u, 1u, 1u, 14u)[row]; }
    default: { return 0u; }
  }
}

// Funnel: every lane meets at the origin and opens toward both edges.
fn ribbon_y(x: f32, lane: f32) -> f32 {
  let opening = x * x * (1.0 + 0.14 * sign(x));
  return lane * 0.105 * opening;
}

fn glyph(px: f32, py: f32, origin_y: f32, lane_key: f32, row_key: f32, time: f32) -> f32 {
  let advance = 9.0;
  let drift = hash21(vec2f(row_key + 3.0, lane_key + 1.0)) - 0.5;
  let along = px / advance - time * 3.0 * (1.0 + drift * 0.6);
  let fx = fract(along);
  let col_f = fx * 6.2;
  if (col_f >= 5.0) {
    return 0.0;
  }
  let gy = (py - origin_y) / 13.0 + 0.5;
  if (gy <= 0.0 || gy >= 1.0) {
    return 0.0;
  }
  let col = u32(col_f);
  let row = min(u32(gy * 7.0), 6u);
  let tick = floor(time * 0.4 + row_key);
  let id = u32(hash21(vec2f(floor(along) + lane_key * 5.0, tick)) * 17.0) % 17u;
  let on = (row_bits(id, row) >> (4u - col)) & 1u;
  let pulse = 0.5 + 0.5 * pow(0.5 + 0.5 * sin(px * 0.03 - time * 1.1 + lane_key + row_key), 3.0);
  return f32(on) * pulse;
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let size = max(cfg.metrics.xy, vec2f(1.0));
  let time = cfg.metrics.z;
  let raw = cfg.metrics.w;
  let aspect = size.x / size.y;
  let p = (uv - 0.5) * vec2f(aspect, 1.0);
  let px = uv.x * size.x;
  let py = uv.y * size.y;
  let reach = aspect * 0.5;
  let across = p.x / max(reach, 0.001);
  let cursor = (cfg.pointer.xy - 0.5) * vec2f(aspect, 1.0);
  let hover = cfg.pointer.z;
  let age = cfg.pointer.w;
  let light = theme.mode.x > 0.5;

  var glow = vec3f(0.0);
  let beam_px = abs(p.y) * size.y;
  let beam = exp(-beam_px * beam_px / 36.0);
  let core = exp(-beam_px * beam_px / 2.56);
  let beam_tint = mix(VIOLET, PINK, smoothstep(-0.15, 0.85, across));
  glow += beam_tint * (beam * 0.28 + core * 0.38);

  let flare = smoothstep(0.45, 1.05, across) * exp(-beam_px * beam_px / 280.0);
  glow += mix(PINK, WARM, 0.7) * flare * 1.35;

  let cycle = fract(raw / 6.0);
  let auto_x = mix(-reach, reach, cycle);
  let auto_pack = exp(-pow(abs(p.x - auto_x) / 0.055, 2.0)) * smoothstep(0.0, 0.05, cycle);
  let click = exp(-age * 0.45) * step(age, 6.0);
  let click_x = mix(-reach, reach, clamp(age / 1.5, 0.0, 1.0));
  let click_pack = exp(-pow(abs(p.x - click_x) / 0.06, 2.0)) * click;
  glow += vec3f(1.0, 0.94, 0.98) * (auto_pack * 0.9 + click_pack) * (core * 1.6 + flare);

  let beam_y = size.y * 0.5;
  let beam_fade = (1.0 - smoothstep(0.62, 0.98, across)) * smoothstep(-1.05, -0.72, across);
  for (var row = -1; row <= 1; row++) {
    let ink = glyph(px, py, beam_y + f32(row) * 14.0, 0.0, f32(row), time);
    glow = max(glow, beam_tint * ink * beam_fade * 1.35);
  }

  let beam_hit = exp(-pow(abs(cursor.y) * size.y, 2.0) / 400.0) * hover;
  let beam_run = smoothstep(-0.02, 0.28, p.x - cursor.x);
  glow += beam_tint * core * beam_hit * beam_run * 1.4;

  for (var lane = -7; lane <= 7; lane++) {
    if (lane == 0) {
      continue;
    }
    let lane_f = f32(lane);
    let y = ribbon_y(p.x, lane_f);
    let dist = abs(p.y - y) * size.y;
    let stream = (abs(lane) % 2) == 1 && abs(lane) <= 5;
    let sigma = select(0.85, 1.7, stream);
    let line = exp(-dist * dist / (sigma * sigma));
    let sheen = exp(-dist * dist / 180.0);
    let tint = mix(VIOLET, PINK, clamp(abs(lane_f) / 6.0, 0.0, 1.0));
    let weight = select(0.28, 0.62, stream);
    let hit = abs(cursor.y - ribbon_y(cursor.x, lane_f)) * size.y;
    let ignite = exp(-hit * hit / 280.0) * hover * smoothstep(-0.02, 0.3, p.x - cursor.x);
    glow += tint * (line * weight + sheen * select(0.045, 0.09, stream)) * (1.0 + ignite * 2.2);
    if (stream) {
      let shown = smoothstep(0.5, 0.92, abs(across));
      let ink = glyph(px, py, (y + 0.5) * size.y, lane_f, 0.0, time);
      glow = max(glow, tint * ink * shown * (1.05 + ignite));
    }
  }

  let lit = max(glow.r, max(glow.g, glow.b));
  let speck = (hash21(floor(uv * size)) - 0.5) * 0.2 * smoothstep(0.04, 0.25, lit);
  let bg = select(vec3f(0.039, 0.039, 0.039), vec3f(0.965, 0.958, 0.985), light);
  if (light) {
    let cover = clamp(lit * 0.85, 0.0, 1.0);
    let ink = glow / max(lit, 0.001);
    let wash = mix(bg, vec3f(0.9, 0.88, 0.98), clamp(beam * 0.4 + flare * 0.25, 0.0, 1.0));
    return vec4f(mix(wash, ink * 0.32, cover), 1.0);
  }
  return vec4f(bg + glow + speck, 1.0);
}
