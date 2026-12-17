import { hash2, noise2, cloud, turn } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let delta = (uv-cfg.pointer.xy)*aspect;
  let radius = length(delta);
  let hover = cfg.pointer.z * exp(-10.0*radius*radius);
  let pulse = cfg.pointer.w * sin(32.0*radius + 12.0*cfg.pointer.w) * exp(-3.0*radius);
  let p = (uv-0.5)*aspect + delta*(0.38*hover+0.32*pulse);
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(255,157,84)/255.0;
  let q=turn(p,-0.22);
  let r=length(q);
  let disk=abs(q.y-0.17*exp(-45.0*q.x*q.x));
  let dust=noise2(vec2f(r*110.0-t,atan2(q.y,q.x)*5.0+t));
  let fire=exp(-disk*38.0)+exp(-abs(r-0.17)*44.0);
  let glow=mid*(1.0+dust)+vec3f(0.4)*dust;
  let color=(base+glow*fire*exp(-r*1.7)+mid*exp(-abs(r-0.154)*240.0))*smoothstep(0.145,0.15,r);
  let value=dot(color,vec3f(0.29,0.59,0.12));
  let tinted=mix(color,cfg.tint.rgb*value*1.45+color*0.22,cfg.tint.a);
  let result=clamp(base+(tinted-base)*cfg.metrics.w,vec3f(0),vec3f(1));
  return vec4f(select(result,mix(vec3f(0.97),result,smoothstep(0.0,0.58,value)*0.77),light),1.0);
}
