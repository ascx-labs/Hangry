import { turn, noise2, hash2 } from "./field.shared.wgsl";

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
  let p = rest + impact * ((hash2(floor(uv*90.0))-0.5)*vec2f(0.3));
  let base = select(vec3f(11.0,7.0,39.0)/255.0,vec3f(245.0,255.0,246.0)/255.0,light);
  let mid = select(vec3f(37.0,16.0,81.0)/255.0,vec3f(66.0,43.0,143.0)/255.0,light);
  let peak = select(vec3f(255.0,246.0,224.0)/255.0,vec3f(255.0,220.0,170.0)/255.0,light);

  let q=turn(p,0.7);
  let n=noise2(q*4.0+t*0.21);
  let grain=hash2(floor(uv*cfg.metrics.xy)+floor(t*14.0));
  let phase=q.x*8.0+n*5.0+2.0*sin(q.y*6.0+t*0.27)+grain*0.8;
  let spectrum=0.5+0.5*cos(vec3f(phase,phase+2.094,phase+4.188));
  let color=mix(base,mix(mid,peak,spectrum),0.28+0.61*n)+(grain-0.5)*0.18;
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
