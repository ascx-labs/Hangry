import { hash2, noise2, cloud, turn } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f, controls: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;


@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let aspect = vec2f(cfg.metrics.x/cfg.metrics.y,1);
  let t = cfg.metrics.z;
  let p = (uv-0.5)*aspect/cfg.controls.x;
  let cursor = mix(vec2f(0.5),cfg.pointer.xy,cfg.pointer.z);
  let d = (uv-cursor)*aspect;
  let hit = (uv-cfg.tap.xy)*aspect;
  let press = cfg.pointer.w;
  let impulse = press*exp(-9.0*dot(hit,hit));
  let base = select(vec3f(0.023,0.03,0.065),vec3f(0.88,0.9,0.96),theme.mode.x>0.5);

  let clicks=cfg.controls.w;
  let drag=cfg.controls.z;
  let brush=max(drag*exp(-420.0*dot(d,d)),press*exp(-380.0*dot(hit,hit)));
  let v=p+vec2f(0,0.86);
  let a=atan2(v.x,v.y);
  let n=cloud(vec2f(a*15.0,length(v)*6.0-t*0.31));
  let altitude=0.88-length(v)+0.032*n;
  let fire=cloud(p*19.0+n*3.0+t*0.1);
  let prominence=abs(length(vec2f(p.x-(cursor.x-0.5),p.y+0.08))-(0.19+press*0.18)*n-0.11);
  let corona=exp(-abs(altitude)*(11.0+22.0*fire))+exp(-prominence*64.0)*n;
  let color=vec3f(0.08,0.012,0.022)+vec3f(1.7,0.4,0.03)*corona+vec3f(1.6,0.6,0.09)*fire*smoothstep(-0.01,0.03,-altitude)+vec3f(1,0.8,0.39)*exp(-abs(altitude)*156.0);
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
