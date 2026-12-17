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
  let julia=clicks%2.0>0.5;
  let depth=1.2+0.95*sin(t*0.28)+press*2.0;
  var z=select(vec2f(0),p*2.7,julia);
  let c=select(vec2f(-0.74364,0.13183)+p*2.4/exp(depth),vec2f(-0.72,0.19)+(cursor-0.5)*0.65,julia);
  var k=0.0;
  for(var i=0;i<108;i++){
   z=vec2f(z.x*z.x-z.y*z.y,2.0*z.x*z.y)+c;
   if(dot(z,z)>64.0){break;}
   k+=1.0;
  }
  let phase=k-log2(max(0.001,log(max(length(z),1.001))));
  let color=select(0.51+0.47*cos(vec3f(0.1,2.1,3.6)+phase*0.16),base,k>=108.0);
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
