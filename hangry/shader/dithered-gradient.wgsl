import { gradientPoint, gradientColor } from "./gradient.shared.wgsl";
import { turn } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let p = gradientPoint(uv, aspect, cfg.pointer, cfg.tap.xy);
  let mid=vec3f(194,255,91)/255.0;
  let q=turn(p,0.62);
  let d=q.y+0.19*cos(q.x*4.0+t*0.56);
  let ramp=smoothstep(-0.48,0.41,d);
  let dotSize=length(fract(p*min(108.0, min(cfg.metrics.x,cfg.metrics.y)/5.0))-0.5);
  let pattern=1.0-smoothstep(0.54*ramp,0.54*ramp+max(0.075,fwidth(dotSize)),dotSize);
  let color=mix(vec3f(0.02,0.12,0.09),mid,0.54*ramp+0.46*pattern);
  return gradientColor(color, cfg.tint, cfg.metrics.w, light);
}
