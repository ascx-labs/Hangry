import { gradientPoint, gradientColor } from "./gradient.shared.wgsl";
import { turn } from "./field.shared.wgsl";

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
  let p = rest + impact * (vec2f(abs(hit.x),-abs(hit.y)));
  let mid=vec3f(194,186,255)/255.0;
  let q=turn(p,-0.68);
  let h=q.y+0.1*sin(4.0*q.x+t*0.52);
  let fold=abs(sin(h*9.0+t*0.42));
  let color=mix(vec3f(0.12,0.09,0.32),mid,sqrt(fold))+0.16*sin(h*18.0+t*0.84);
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return gradientColor(color + finishNoise, cfg.tint, cfg.metrics.w, light);
}
