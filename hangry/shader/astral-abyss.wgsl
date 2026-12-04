struct Config {
  // Viewport width, height, and time.
  scene: vec4f,
  // Depth, filament density, turbulence, and starlight.
  shape: vec4f,
  filaments: vec4f,
  background: vec4f,
}

struct Theme { mode: vec4f }

@group(0) @binding(0) var<uniform> cfg: Config;
@group(1) @binding(0) var<uniform> theme: Theme;

fn hash(point: vec2f) -> f32 {
  let v = fract(point.xyx * vec3f(0.1031, 0.11369, 0.13787));
  let p = v + dot(v, v.yzx + 19.19);
  return fract((p.x + p.y) * p.z);
}

fn noise(point: vec2f) -> f32 {
  let cell = floor(point);
  let f = fract(point);
  let w = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(cell), hash(cell + vec2f(1.0, 0.0)), w.x),
    mix(hash(cell + vec2f(0.0, 1.0)), hash(cell + 1.0), w.x),
    w.y
  );
}

fn cloud(p: vec2f) -> f32 {
  return noise(p) * 0.57 + noise(p * 2.1 + 6.3) * 0.29 + noise(p * 4.3 - 2.7) * 0.14;
}

fn starLayer(p: vec2f, scale: f32, cutoff: f32, time: f32) -> f32 {
  let grid = p * scale;
  let cell = floor(grid);
  let seed = hash(cell + scale);
  let offset = vec2f(hash(cell + 7.9), hash(cell - 9.4)) * 0.68 + 0.16;
  let distance = length(fract(grid) - offset);
  let core = 1.0 - smoothstep(0.016, 0.10 + seed * 0.05, distance);
  let halo = exp(-distance * distance * 22.0) * 0.11;
  let flicker = 0.73 + 0.27 * sin(seed * 81.0 + time * 0.73);
  return step(cutoff, seed) * (core + halo) * flicker;
}

fn lineSignal(phase: f32, width: f32) -> f32 {
  return 1.0 - smoothstep(width * 0.27, width, abs(fract(phase) - 0.5));
}

fn basinRadius(point: vec2f, depth: f32) -> f32 {
  return length(point / vec2f(0.51 - depth * 0.055, 0.168 + depth * 0.079));
}

fn wisp(p: vec2f, center: f32, offset: f32, width: f32, time: f32) -> f32 {
  let path = center + sin(p.x * 4.1 + offset + time * 0.19) * 0.045
    + sin(p.x * 8.7 - time * 0.24) * 0.017;
  let distance = (p.y - path) / width;
  let envelope = exp(-distance * distance) * smoothstep(0.23, 0.74, cloud(vec2f(p.x * 4.0 - time * 0.35, offset)));
  let strands = lineSignal(distance * 3.6 + sin(p.x * 8.0) + offset, 0.34);
  return envelope * mix(0.42, 1.0, strands);
}

fn segment(p: vec2f, a: vec2f, b: vec2f, width: f32) -> f32 {
  let line = b - a;
  let progress = clamp(dot(p - a, line) / dot(line, line), 0.0, 1.0);
  return length(p - mix(a, b, progress)) - width;
}

fn explorer(p: vec2f, pixel: f32) -> vec3f {
  let center = vec2f(0.242, 0.328);
  let q = p - center;
  let helmet = length(q - vec2f(0.001, -0.032)) - 0.0058;
  let body = segment(q, vec2f(0.0, -0.021), vec2f(-0.001, -0.010), 0.005);
  let pack = segment(q, vec2f(0.006, -0.022), vec2f(0.006, -0.013), 0.0038);
  let legs = min(
    segment(q, vec2f(-0.002, -0.011), vec2f(-0.005, 0.0), 0.0018),
    segment(q, vec2f(0.001, -0.011), vec2f(0.005, 0.0), 0.0018)
  );
  let arm = segment(q, vec2f(-0.004, -0.021), vec2f(-0.008, -0.014), 0.0015);
  let distance = min(min(helmet, body), min(pack, min(legs, arm)));
  let fill = 1.0 - smoothstep(-pixel, pixel, distance);
  let outline = 1.0 - smoothstep(pixel, pixel * 2.4, distance);
  let visor = 1.0 - smoothstep(0.001, 0.003, length((q - vec2f(-0.003, -0.033)) * vec2f(1.0, 1.8)));
  return vec3f(fill, outline, visor);
}

@fragment fn fs_main(@location(0) uv: vec2f, @builtin(position) pixel: vec4f) -> @location(0) vec4f {
  let time = cfg.scene.z;
  let aspect = cfg.scene.x / cfg.scene.y;
  let p = vec2f((uv.x - 0.5) * max(aspect, 1.08), uv.y - 0.52);
  let depth = cfg.shape.x;
  let density = cfg.shape.y;
  let turbulence = cfg.shape.z;
  let starlight = cfg.shape.w;
  let base = cfg.background.rgb;
  let silver = cfg.filaments.rgb;
  let radius = basinRadius(p, depth);
  let falloff = smoothstep(0.56 - depth * 0.15, 0.99, radius);
  let angle = atan2(p.y / (0.168 + depth * 0.079), p.x / (0.51 - depth * 0.055));
  let lower = smoothstep(-0.8, 0.8, sin(angle));
  let fog = cloud(vec2f(p.x * 2.65 + 2.0, p.y * 4.0 - 1.0));
  let cloudLight = smoothstep(0.28, 0.84, fog) * exp(-abs(p.y + 0.22) * 3.0);
  let starField = starLayer(p + vec2f(9.2, 3.1), 33.0, 0.87, time) * 0.56
    + starLayer(p - vec2f(2.8, 1.7), 77.0, 0.84, time) * 0.28;
  let night = base * mix(0.50, 0.7, theme.mode.x) + silver * (cloudLight * 0.070 + 0.012);
  let sky = night + silver * starField * starlight;
  let abyss = base * (0.10 + (1.0 - depth) * 0.23);
  var color = mix(abyss, sky, smoothstep(0.72, 1.22, radius));

  // Spiral phase converts concentric flow into strands that dive across the rim.
  let twist = log(max(radius, 0.15)) * (0.40 + depth * 0.85);
  let distortion = cloud(vec2f(cos(angle) * 3.2 + radius * 2.1, sin(angle) * 3.2 - time * 0.16)) - 0.5;
  let swirl = angle + twist + distortion * turbulence * 0.43;
  let groups = floor(mix(22.0, 132.0, density));
  let angularPhase = swirl * groups / 6.283185;
  let fine = lineSignal(angularPhase + sin(radius * 9.0 - time * 0.9) * turbulence * 0.34, 0.31);
  let broad = lineSignal(angularPhase * 0.39 + sin(angle * 5.0 + radius * 2.0) * 0.19, 0.37);
  let luminousThreads = mix(fine * 0.62, fine, density) * (0.36 + broad * 0.64);
  let stream = 0.53 + 0.47 * sin(radius * 36.0 + distortion * 6.0 - time * 2.2);
  let rimCenter = 0.974 + distortion * turbulence * 0.16;
  let rimDistance = (radius - rimCenter) * (3.5 + depth * 2.4);
  let rim = exp(-rimDistance * rimDistance);
  let texture = cloud(p * 12.0 + vec2f(time * 0.06, -radius * 3.0));
  let rimLight = rim * falloff * (0.27 + lower * 0.63) * (0.48 + texture * 0.52);
  let falling = luminousThreads * rimLight * (0.52 + stream * 0.61);
  let etchedRim = lineSignal(radius * 24.0 + sin(angle * 4.0) * 0.48 + distortion, 0.15)
    * rim * falloff * (0.10 + lower * 0.12);
  color += silver * (rimLight * 0.10 + falling * 0.87 + etchedRim);

  let strands = wisp(p, 0.285, 2.1, 0.028, time)
    + wisp(p, 0.395, 6.7, 0.042, time)
    + wisp(p, -0.176, 4.5, 0.022, time) * 0.27 * smoothstep(0.70, 1.1, radius);
  color += silver * strands * (0.20 + turbulence * 0.20);
  let ledgeY = 0.339 - 0.031 * exp(-pow(abs(p.x - 0.39) * 6.0, 2.0))
    + (noise(p * vec2f(45.0, 19.0)) - 0.5) * 0.018;
  let cliff = smoothstep(0.18, 0.25, p.x) * smoothstep(ledgeY, ledgeY + 0.019, p.y);
  color = mix(color, abyss + silver * (texture * 0.022), cliff * 0.93);

  let figure = explorer(p, 0.68 / cfg.scene.y);
  let lamp = exp(-dot((p - vec2f(0.238, 0.295)) * 65.0, (p - vec2f(0.238, 0.295)) * 65.0));
  color += vec3f(0.33, 0.24, 0.10) * lamp * 0.25;
  color = mix(color, silver * 0.65, figure.y);
  color = mix(color, base * 0.23, figure.x);
  color = mix(color, vec3f(1.0, 0.73, 0.38), figure.z);

  let vignette = 1.0 - smoothstep(0.32, 0.74, length((uv - 0.5) * vec2f(1.0, 0.83))) * 0.43;
  let grain = (hash(pixel.xy) - 0.5) * 0.022;
  return vec4f(clamp(color * vignette + grain, vec3f(0.0), vec3f(1.0)), 1.0);
}
