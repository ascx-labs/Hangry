import { gradientPoint, gradientColor } from "./gradient.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let p = gradientPoint(uv, aspect, cfg.pointer, cfg.tap.xy);
  let mid=vec3f(255,213,151)/255.0;
  let a=atan2(p.y,p.x+0.00001);
  let r=length(p);
  let d=r*(1.0+0.14*cos(8.0*a+t*0.6+r*5.0));
  let petal=0.5+0.5*cos(18.0*d-t*0.8);
  let color=mix(vec3f(0.44,0.015,0.22),mid,exp(-d*1.4)*(0.32+0.68*petal))+vec3f(0.36,0.02,0.07);
  return gradientColor(color, cfg.tint, cfg.metrics.w, light);
}
