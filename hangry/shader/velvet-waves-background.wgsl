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
  let p = rest + impact * (vec2f(hit.y,0.1*cos(hit.x*12.0)));
  let base = select(vec3f(4.0,5.0,9.0)/255.0,vec3f(80.0,75.0,73.0)/255.0,light);
  let mid = select(vec3f(55.0,55.0,68.0)/255.0,vec3f(180.0,173.0,168.0)/255.0,light);
  let peak = select(vec3f(205.0,205.0,220.0)/255.0,vec3f(234.0,229.0,219.0)/255.0,light);

  let q=turn(p,0.32);
  let a=q.x*14.0+sin(q.y*5.0+t*0.33)*2.1+sin(q.x*6.0+t*0.41)*1.3;
  let crease=pow(abs(sin(a*0.5)),0.45);
  let rim=pow(max(0.0,cos(a+1.03)),7.0);
  let nap=hash2(floor(vec2f(q.x*800.0,q.y*180.0)));
  let color=mix(base,mid,crease)+peak*rim*(0.18+nap*0.25)*(0.7+0.3*sin(q.y*7.0+a));
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
