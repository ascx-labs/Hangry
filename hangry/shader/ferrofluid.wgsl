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
  let polarity=1.0-2.0*(clicks%2.0);
  let v=p-(cursor-0.5)*aspect*polarity*0.62;
  let a=atan2(v.y,v.x+0.0001);
  let teeth=pow(abs(sin(a*16.0+t*0.32)),6.0);
  let r=length(v);
  let edge=0.25+0.09*teeth+0.04*cos(a*5.0-t)+polarity*0.04+impulse*0.06;
  let h=r/edge;
  let shine=pow(0.5+0.5*cos(13.0*h+3.0*sin(a)+2.0*cos(a*4.0)),8.0);
  let color=mix(vec3f(0.76,0.78,0.82)-0.38*exp(-abs(h-1.0)*7.0),vec3f(0.016,0.024,0.045)+vec3f(0.73,0.83,1.0)*shine+0.14*teeth,1.0-smoothstep(0.98,1.0,h));
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
