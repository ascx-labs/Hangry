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
  let offset=(cursor-0.5)*0.03+vec2f(0.006+press*0.06,0.004);
  let dots=sin(p.x*480.0)*cos(p.y*480.0)*0.12+hash2(floor(p*560.0))*0.18;
  let blue=smoothstep(0.12,0.84,1.0-samplePhoto(q).r+dots);
  let pink=smoothstep(0.22,0.87,1.0-samplePhoto(q+offset).g+dots);
  let color=vec3f(1,0.95,0.83)*mix(vec3f(1),vec3f(0.08,0.34,0.96),blue)*mix(vec3f(1),vec3f(1,0.12,0.31),pink);
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
