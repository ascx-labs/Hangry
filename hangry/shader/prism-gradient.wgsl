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
  let mid=vec3f(110,234,249)/255.0;
  let q=turn(p,0.24);
  let fin=fract(q.x*23.0);
  let a=(q.x+0.1*fin*fin)*5.0+q.y*2.4+0.65*sin(t*0.52);
  let color=(0.58+0.42*cos(vec3f(0.0,2.0,4.0)+a))*(0.52+0.44*fin)+mid*0.16;
  return gradientColor(color, cfg.tint, cfg.metrics.w, light);
}
