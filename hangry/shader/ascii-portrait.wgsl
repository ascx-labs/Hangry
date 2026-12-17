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
  let p = rest + impact * (floor(hit*24.0)/32.0);
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(198,255,142)/255.0;
  let at=p/aspect+0.5;
  let grid=vec2f(88.0,48.0);
  let q=at*grid;
  let luma=dot(samplePhoto((floor(q)+0.5)/grid).rgb,vec3f(0.3,0.59,0.11));
  let glyphs=array<u32,6>(0u,4096u,145536u,4357252u,11512810u,33218239u);
  let cell=vec2u(fract(q)*vec2f(6,8));
  let bits=glyphs[u32(clamp(luma*5.7+0.25*sin(t+q.y*0.2),0.0,5.0))];
  let ink=select(0.0,1.0,all(cell<vec2u(5)) && ((bits>>(cell.y*5u+cell.x))&1u)==1u);
  let color=base+mid*(ink+luma*0.08);
  let value=dot(color,vec3f(0.29,0.59,0.12));
  let tinted=mix(color,cfg.tint.rgb*value*1.45+color*0.22,cfg.tint.a);
  let result=clamp(base+(tinted-base)*cfg.metrics.w,vec3f(0),vec3f(1));
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return vec4f(finishNoise + select(result,mix(vec3f(0.97),result*0.36,smoothstep(0.04,0.27,value)),light),1.0);
}
