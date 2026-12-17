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
  let p = rest + impact * (abs(hit.yx)*0.8);
  let base = select(vec3f(16.0,14.0,41.0)/255.0,vec3f(241.0,237.0,255.0)/255.0,light);
  let mid = select(vec3f(167.0,129.0,255.0)/255.0,vec3f(99.0,88.0,180.0)/255.0,light);
  let peak = select(vec3f(160.0,233.0,255.0)/255.0,vec3f(184.0,197.0,252.0)/255.0,light);

  let q=turn(p,0.14*t)*4.3;
  let g=vec2f(q.x+q.y*0.57735,q.y*1.1547);
  let f=fract(g);
  let h=step(1.0,f.x+f.y);
  let facet=hash2(floor(g)+h*0.3);
  let phase=facet*6.28+length(q)*0.9+t*0.45;
  let edge=min(min(min(f.x,f.y),min(1.0-f.x,1.0-f.y)),abs(1.0-f.x-f.y));
  let spectrum=0.5+0.5*cos(phase+vec3f(0.0,2.0,4.0));
  let color=mix(base,mix(mid,spectrum,0.76),0.4+0.52*facet)+peak*exp(-edge*100.0)*0.36;
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
