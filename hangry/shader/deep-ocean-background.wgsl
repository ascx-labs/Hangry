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
  let ray=p.x*(1.0-0.42*p.y)-cursor.x*0.42*p.y;
  let light=noise2(vec2f(ray*28.0,t*0.28))*noise2(vec2f(ray*6.0,t*0.19));
  let field=p*64.0+vec2f(sin(t),t*1.2);
  let dust=step(0.945,hash2(floor(field)))*exp(-14.0*length(fract(field)-0.5));
  var color=mix(vec3f(0.005,0.044,0.11),vec3f(0.12,0.83,0.92),exp(-uv.y*3.2)*(0.38+1.33*light))+dust;
  for(var i=0;i<12;i++){
   let k=f32(i);
   let pos=hit+vec2f(0.083*sin(k*2.8+t),(1.0-press)*(0.3+k*0.06));
   color+=vec3f(0.51,0.84,1)*press*exp(-510.0*abs(length(pos)-0.006-k*0.001));
  }
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
