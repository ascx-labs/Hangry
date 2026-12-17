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


fn mask(q:vec2f)->f32 {
  return samplePhoto(q).a * select(0.0,1.0,all(q>=vec2f(0)) && all(q<=vec2f(1)));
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
  let q = p*vec2f(1,ratio)/min(0.8*aspect.x,0.66*ratio)+0.5;
  let warped=q+vec2f(0,0.043*sin(q.x*15.0+t)+impulse*0.12);
  let edge=vec2f(mask(warped+vec2f(0.004,0))-mask(warped-vec2f(0.004,0)),mask(warped+vec2f(0,0.012))-mask(warped-vec2f(0,0.012)));
  let y=q.y+dot(edge,vec2f(0.12,0.23))+0.12*sin(q.x*8.0+t)+cursor.x*0.4+impulse*0.43;
  let shine=0.5+0.5*cos(y*12.0+sin(y*8.0));
  let color=mix(base,vec3f(0.08,0.14,0.24)+shine*vec3f(0.82,0.85,0.88)+pow(shine,9.0)*0.27,mask(warped));
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
