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
  let p = rest + impact * (vec2f(0.22,-0.08));
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(254,184,142)/255.0;
  let a=length(p)-0.31;
  let b=length(p+vec2f(0.11*cos(t*0.57),0.07*sin(t*0.57)))-0.32;
  let rim=exp(-abs(a)*8.0)*smoothstep(-0.04,0.08,b);
  let color=base+mid*rim+vec3f(0.22,0.51,1.0)*exp(-abs(b)*11.0)*smoothstep(-0.04,0.08,a);
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return gradientColor(color + finishNoise, cfg.tint, cfg.metrics.w, light);
}
