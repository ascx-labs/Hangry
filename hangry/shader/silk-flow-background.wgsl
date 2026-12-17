import { turn, hash2 } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tap: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let delta = (uv-cfg.pointer.xy)*aspect;
  let radius = length(delta);
  let hover = cfg.pointer.z * exp(-10.0*radius*radius);
  let hit = (uv - cfg.tap.xy) * aspect;
  let impact = cfg.pointer.w * exp(-9.0 * dot(hit, hit));
  let rest = (uv-0.5)*aspect + delta*(0.38*hover);
  let p = rest + impact * (vec2f(0.08*sin(hit.y*12.0),hit.x));
  let base = select(vec3f(16.0,13.0,36.0)/255.0,vec3f(254.0,244.0,234.0)/255.0,light);
  let mid = select(vec3f(105.0,82.0,199.0)/255.0,vec3f(194.0,133.0,158.0)/255.0,light);
  let peak = select(vec3f(255.0,224.0,253.0)/255.0,vec3f(112.0,69.0,138.0)/255.0,light);

  let q=turn(p,-0.59);
  let u=q.y+0.17*sin(q.x*3.0+t*0.46)+0.07*sin(q.x*6.0-q.y*5.0-t*0.39);
  let fold=0.5+0.5*cos(15.0*u+1.8*sin(7.0*u-t*0.24));
  let sheen=pow(fold,8.0)*(0.62+0.38*sin(4.0*q.x+u*7.0+t));
  let color=mix(base,mid,fold*0.75)+sheen*(peak-mid*0.55)+0.022*(hash2(uv*cfg.metrics.xy)-0.5);
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
