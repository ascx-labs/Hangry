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
  let lens=1.0-smoothstep(0.16,0.17,length(d)-press*0.19);
  let wire=step(0.87,fract((p.x+p.y)*64.0+t*0.45));
  let edge=abs(mask(q)-mask(q+vec2f(0.003,0.012)));
  let color=mix(base,vec3f(0.74,0.81,0.94),mask(q)*(1.0-lens))+lens*vec3f(0.16,0.9,1)*(edge+wire*mask(q)+0.09);
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
