import { gradientPoint, gradientColor } from "./gradient.shared.wgsl";
import { hash2 } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let p = gradientPoint(uv, aspect, cfg.pointer, cfg.tap.xy);
  let mid=vec3f(220,251,116)/255.0;
  let q=p+vec2f(0.22*cos(t*0.46),0.12*sin(t*0.54));
  let wash=smoothstep(-0.52,0.58,q.x*0.6+q.y+0.21*sin(q.x*5.0+t*0.32));
  let grain=hash2(floor(uv*cfg.metrics.xy))-0.5;
  let color=mix(vec3f(0.015,0.17,0.22),mid,wash)+grain*0.18;
  return gradientColor(color, cfg.tint, cfg.metrics.w, light);
}
