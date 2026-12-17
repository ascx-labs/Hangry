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
  let y=p.y+0.09;
  let ripple=sin(length(hit)*118.0+press*14.0)*impulse;
  let wav=noise2(vec2f(p.x*28.0,p.y*162.0-t*2.0))-0.5;
  let street=p.x+(cursor.x-0.5)*0.16+step(0.0,y)*(wav*0.19+ripple*0.09);
  let slot=floor(street*13.0);
  let h=hash2(vec2f(slot,1));
  let edge=abs(fract(street*13.0)-0.5);
  let signLight=exp(-edge*6.0)*smoothstep(0.0,0.04,h*0.47-abs(y)*select(1.0,0.42,y>0.0));
  let neon=mix(vec3f(0.02,0.81,1),vec3f(1.0,0.025,0.35),step(0.5,h));
  let streak=step(0.981,hash2(floor(vec2f((p.x+p.y*0.18)*350.0,p.y*9.0-t*10.0))));
  let color=vec3f(0.02,0.019,0.085)+neon*signLight*select(1.5,1.0+wav,y>0.0)+0.16*streak;
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
