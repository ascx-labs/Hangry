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
  let x=p.x+(cursor.x-0.5)*0.23;
  var color=vec3f(0.049,0.042,0.078);
  for(var i=0;i<6;i++){
   let k=f32(i);
   let col=abs(fract(x*(2.8+k*0.13)+0.5)-0.5);
   let arch=length(vec2f(col,min(0.0,p.y+0.13)*3.8));
   let aperture=1.0-smoothstep(0.34,0.38,arch);
   let ray=exp(-14.0*abs(fract((x+0.36*p.y)*2.8+k*0.16)-0.5));
   color=color*(0.84+0.16*aperture)+vec3f(1,0.68,0.32)*(0.04*aperture+ray*(0.29+press*0.58))*exp(-abs(p.y+0.19)*2.1);
  }
  let fog=cloud(p*6.0+t*0.18);
  color*=0.68+fog*0.5;
  color+=vec3f(1,0.8,0.64)*exp(-abs(p.y-0.37)*140.0)*fog;
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
