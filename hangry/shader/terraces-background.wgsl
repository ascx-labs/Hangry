// Terraces. Stepped gradient rows ported from the MIT-licensed PixilUI hero
// by Anant Jain (Designpixil, 2026).

struct Theme { mode: vec4f };
@group(1) @binding(0) var<uniform> theme: Theme;

struct Config {
  // CSS width, CSS height, elapsed seconds, reserved.
  metrics: vec4f,
};
@group(0) @binding(0) var<uniform> cfg: Config;

fn hash12(p: vec2f) -> f32 {
  var p3 = fract(vec3f(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + vec3f(33.33));
  return fract((p3.x + p3.y) * p3.z);
}

fn from_lab(c: vec3f) -> vec3f {
  let l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  let m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  let s = c.x - 0.0894841775 * c.y - 1.291485548 * c.z;
  let l3 = l * l * l;
  let m3 = m * m * m;
  let s3 = s * s * s;
  return vec3f(
    4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3,
    -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3,
    -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3,
  );
}

fn to_srgb(c: vec3f) -> vec3f {
  let x = clamp(c, vec3f(0.0), vec3f(1.0));
  return mix(x * 12.92, 1.055 * pow(x, vec3f(1.0 / 2.4)) - 0.055, step(vec3f(0.0031308), x));
}

fn light_lab(k: u32) -> vec3f {
  let stops = array<vec3f, 7>(
    vec3f(1.0, 0.0, 0.0),
    vec3f(0.949607, 0.000142, -0.023788),
    vec3f(0.872760, -0.000011, -0.061912),
    vec3f(0.753385, -0.002695, -0.125731),
    vec3f(0.559848, -0.011821, -0.187862),
    vec3f(0.481500, -0.010749, -0.213609),
    vec3f(0.360007, -0.007021, -0.159529),
  );
  return stops[min(k, 6u)];
}

fn dark_lab(k: u32) -> vec3f {
  let stops = array<vec3f, 7>(
    vec3f(0.152894, -0.000551, -0.028876),
    vec3f(0.249244, -0.000332, -0.086310),
    vec3f(0.360007, -0.007021, -0.159529),
    vec3f(0.440111, -0.009224, -0.201003),
    vec3f(0.559848, -0.011821, -0.187862),
    vec3f(0.670573, -0.002232, -0.173595),
    vec3f(0.872760, -0.000011, -0.061912),
  );
  return stops[min(k, 6u)];
}

fn lab_at(t: f32, light: bool) -> vec3f {
  let x = clamp(t, 0.0, 1.0) * 6.0;
  let k = min(5u, u32(floor(x)));
  let blend = x - floor(x);
  let a = select(dark_lab(k), light_lab(k), light);
  let b = select(dark_lab(k + 1u), light_lab(k + 1u), light);
  return mix(a, b, blend);
}

fn paper(light: bool) -> vec3f {
  return to_srgb(from_lab(select(dark_lab(0u), light_lab(0u), light)));
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let size = max(cfg.metrics.xy, vec2f(1.0));
  let p = uv * size;
  let time = cfg.metrics.z;
  let width = size.x;
  let height = size.y;
  let mobile = step(width, 700.0);
  let row_height = 36.0;
  let strip = 12.0;
  let top = mix(112.0, 96.0, mobile);
  let field = paper(light);
  if (p.y < top) {
    return vec4f(field, 1.0);
  }

  let row = floor((p.y - top) / row_height);
  let row_center = top + (row + 0.5) * row_height;
  let v = row_center / height;
  var reach = mix(
    0.06 + 0.17 * smoothstep(0.15, 0.42, v) * (1.0 - smoothstep(0.46, 0.6, v)) + 0.5 * smoothstep(0.56, 1.0, v),
    0.02 + 0.55 * smoothstep(0.55, 1.0, v),
    mobile,
  );
  reach += sin(time * 1.5 + row * 0.55) * 0.1;
  reach = clamp(reach + (hash12(vec2f(row, 3.0)) - 0.5) * 0.07, 0.0, 1.0);
  let span = floor(width * reach / (strip * 2.0)) * strip * 2.0;
  let right = step(width * 0.5, p.x);
  let edge = min(p.x, width - p.x);
  let breath = clamp(0.5 + 0.7 * sin(time * 2.0 + row * 1.3 + right * 2.1), 0.0, 1.0);
  if (edge > span + strip * 2.0) {
    return vec4f(field, 1.0);
  }

  let tip = step(span, edge);
  let column = floor(p.x / strip);
  let along = min(edge / max(span, 1.0), 1.0);
  var shade = (1.0 - along) * (0.7 + 0.3 * hash12(vec2f(row, 7.0))) + 0.16 + (hash12(vec2f(column, row)) - 0.5) * 0.12;
  let run = step(0.72, hash12(vec2f(row, floor(column / 5.0)))) * step(0.25, along);
  shade = mix(shade, 0.3 + 0.28 * hash12(vec2f(row, floor(column / 5.0) + 9.0)), run);
  let wave = 0.5 + 0.5 * sin(along * 6.5 - time * 3.1 + row * 0.7);
  shade -= 0.2 * wave * wave * (1.0 - run);
  shade = floor(clamp(shade, 0.0, 1.0) * 14.0) / 14.0;

  var color = to_srgb(from_lab(lab_at(shade, light)));
  let hairline = (1.0 - step(1.2, fract(p.x / strip) * strip)) * 0.12;
  color = mix(color, field, hairline);
  color = mix(color, mix(field, color, breath * 0.85), tip);
  color += (hash12(floor(p) + vec2f(17.31)) - 0.5) * 0.018;
  return vec4f(clamp(color, vec3f(0.0), vec3f(1.0)), 1.0);
}
