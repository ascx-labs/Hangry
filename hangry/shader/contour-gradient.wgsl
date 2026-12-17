import { gradientPoint, gradientColor } from "./gradient.shared.wgsl";
import { cloud } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let p = gradientPoint(uv, aspect, cfg.pointer, cfg.tap.xy);
  let mid=vec3f(130,239,185)/255.0;
  let h=cloud(p*1.52+vec2f(0.08*t,0.12*cos(t*0.4)));
  let level=h*12.0;
  let edge=smoothstep(0.25,0.95,fract(level));
  let shade=(floor(level)+edge)/12.0;
  let color=mix(vec3f(0.01,0.09,0.17),mid,shade*shade*1.55)+0.07*edge*(1.0-edge);
  return gradientColor(color, cfg.tint, cfg.metrics.w, light);
}
