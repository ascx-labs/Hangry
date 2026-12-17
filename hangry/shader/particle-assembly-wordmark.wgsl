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
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let delta = (uv-cfg.pointer.xy)*aspect;
  let radius = length(delta);
  let hover = cfg.pointer.z * exp(-10.0*radius*radius);
  let hit = (uv - cfg.tap.xy) * aspect;
  let impact = cfg.pointer.w * exp(-9.0 * dot(hit, hit));
  let rest = ((uv-0.5)*aspect + delta*(0.38*hover)) / cfg.controls.x;
  let p = rest + impact * (-hit*hash2(floor(uv*110.0))*2.6);
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(243,188,92)/255.0;
  let mark=p*vec2f(1.0,3.98)/min(2.65,0.84*aspect.x)+0.5;
  let cell=floor(mark*vec2f(176,44));
  let seed=hash2(cell);
  let scatter=pow(0.5+0.5*sin(t-1.2),3.0);
  let q=mark+vec2f(seed-0.5,hash2(cell+4.0)-0.5)*scatter*0.68;
  let ink=samplePhoto(q);
  let paint=mix(ink.rgb,mid,0.32+0.45*seed)*select(1.0,0.1,seed<scatter*0.4);
  let mask=ink.a*select(0.0,1.0,all(q>=vec2f(0)) && all(q<=vec2f(1)));
  let color=mix(base,paint,mask);
  let value=dot(color,vec3f(0.29,0.59,0.12));
  let tinted=mix(color,cfg.tint.rgb*value*1.45+color*0.22,cfg.tint.a);
  let result=clamp(base+(tinted-base)*cfg.metrics.w,vec3f(0),vec3f(1));
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return vec4f(finishNoise + select(result,mix(vec3f(0.97),result*0.36,smoothstep(0.04,0.27,value)),light),1.0);
}
