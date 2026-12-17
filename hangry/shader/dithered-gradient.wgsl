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
  let p = rest + impact * (round(hit*10.0)*0.09);
  let mid=vec3f(194,255,91)/255.0;
  let q=turn(p,0.62);
  let d=q.y+0.19*cos(q.x*4.0+t*0.56);
  let ramp=smoothstep(-0.48,0.41,d);
  let dotSize=length(fract(p*min(108.0, min(cfg.metrics.x,cfg.metrics.y)/5.0))-0.5);
  let pattern=1.0-smoothstep(0.54*ramp,0.54*ramp+max(0.075,fwidth(dotSize)),dotSize);
  let color=mix(vec3f(0.02,0.12,0.09),mid,0.54*ramp+0.46*pattern);
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return gradientColor(color + finishNoise, cfg.tint, cfg.metrics.w, light);
}
