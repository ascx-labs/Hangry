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
  let offset=p-(cursor-0.5)*0.31;
  let r=max(0.001,length(offset));
  let mass=0.15+press*0.064;
  let lens=offset*(1.0-mass*mass/(r*r));
  let sky=lens*104.0;
  let stars=step(0.982,hash2(floor(sky)))*exp(-8.0*length(fract(sky)-0.5));
  let disk=turn(lens,0.22);
  let a=atan2(offset.y,offset.x+0.00001);
  let gas=noise2(vec2f(r*91.0,a*4.0-t*1.3));
  let arc=exp(-abs(disk.y)*39.0)*exp(-r*2.0)*(0.7+gas);
  let halo=exp(-abs(r-mass)*94.0);
  let color=(vec3f(0.11,0.15,0.27)*cloud(lens*5.0)+stars+vec3f(1.7,0.64,0.24)*arc+vec3f(1.6,1.3,0.97)*halo)*smoothstep(mass-0.012,mass,r);
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
