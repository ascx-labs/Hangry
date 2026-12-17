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
  var color=vec3f(0.005,0.033,0.086);
  for(var i=0;i<4;i++){
   let layer=f32(i);
   let a=p*(10.0+layer*9.0)+vec2f(0.3*sin(p.y*5.0+t+layer),t*0.2);
   let id=floor(a);
   let seed=hash2(id);
   let r=length(fract(a)-0.5-0.34*vec2f(sin(seed*48.0+t),cos(seed*152.0+t)));
   let excitation=exp(-15.0*dot(d,d))+press*exp(-26.0*abs(length(hit)-(1.0-press)*0.83))*5.0;
   let bloom=exp(-r*13.0)+0.8*exp(-r*4.0);
   color+=mix(vec3f(0.05,0.47,1),vec3f(0.05,1,0.59),seed)*bloom*(0.14+excitation)*step(0.58,seed);
  }
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
