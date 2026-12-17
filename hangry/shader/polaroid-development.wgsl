import { hash2, noise2, cloud, turn } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f, controls: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@group(0) @binding(1) var photo: texture_2d<f32>;
@group(0) @binding(2) var photoSampler: sampler;
fn samplePhoto(coord:vec2f)->vec4f {
  return textureSampleLevel(photo,photoSampler,clamp(coord,vec2f(0),vec2f(1)),0.0);
}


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
  let dims = vec2f(textureDimensions(photo));
  let ratio = dims.x/dims.y;
  let q = p*vec2f(1,ratio)/max(aspect.x,ratio)+0.5;

  let clicks=cfg.controls.w;
  let drag=cfg.controls.z;
  let brush=max(drag*exp(-420.0*dot(d,d)),press*exp(-380.0*dot(hit,hit)));
  let elapsed=select(1.0+t,cfg.trail.w,clicks>0.0);
  let chemistry=cloud(p*6.0)*0.21;
  let reveal=smoothstep(0.0,1.0,0.23+elapsed*0.23+chemistry-press*0.4);
  let developed=samplePhoto(q).rgb*vec3f(1.04,0.9,0.78)+0.07;
  let border=step(0.443,max(abs(uv.x-0.5),abs(uv.y-0.45)*1.1));
  let color=mix(vec3f(0.95,0.91,0.82),developed,reveal*(1.0-border))+hash2(uv)*0.028;
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
