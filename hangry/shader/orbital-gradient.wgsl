import { gradientPoint, gradientColor } from "./gradient.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f, controls: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let hit = (uv - cfg.tap.xy) * aspect;
  let impact = cfg.pointer.w * exp(-9.0 * dot(hit, hit));
  let rest = (gradientPoint(uv, aspect, cfg.pointer)) / cfg.controls.x;
  let p = rest + impact * (vec2f(rest.y,-rest.x));
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(110,230,237)/255.0;
  let cyan=length(p-vec2f(0.38*cos(0.58*t),0.27*sin(t)));
  let rose=length(p-vec2f(0.47*cos(0.72*t+3.0),0.23*sin(t+2.0)));
  let lilac=length(p-vec2f(0.17*sin(t*0.35),0.32*cos(t*0.61)));
  let color=base+mid*exp(-cyan*cyan*9.0)+vec3f(0.96,0.18,0.42)*exp(-rose*rose*8.0)+vec3f(0.52,0.19,0.87)*exp(-lilac*lilac*12.0);
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return gradientColor(color + finishNoise, cfg.tint, cfg.metrics.w, light);
}
