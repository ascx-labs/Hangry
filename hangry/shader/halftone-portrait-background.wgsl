import { turn } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tap: vec4f};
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
  let rest = (uv-0.5)*aspect + delta*(0.38*hover);
  let p = rest + impact * (hit*0.85);
  let base = select(vec3f(9.0,11.0,24.0)/255.0,vec3f(249.0,235.0,203.0)/255.0,light);
  let mid = select(vec3f(246.0,139.0,87.0)/255.0,vec3f(36.0,35.0,54.0)/255.0,light);
  let peak = select(vec3f(132.0,238.0,234.0)/255.0,vec3f(163.0,39.0,71.0)/255.0,light);

  let size=vec2f(textureDimensions(photo));
  let q=turn(p,0.32);
  let grid=q*69.0;
  let center=turn((floor(grid)+0.5)/69.0,-0.32);
  let coord=center*vec2f(size.y/size.x,1.0)+0.5;
  let value=dot(samplePhoto(coord).rgb,vec3f(0.299,0.587,0.114));
  let sizeDot=0.54*sqrt(max(0.0,1.0-value))+0.04*sin(9.0*p.x+t)+hover*0.08;
  let dotMask=1.0-smoothstep(sizeDot-0.045,sizeDot+0.045,length(fract(grid)-0.5));
  let tint=smoothstep(-0.38,0.38,p.x+0.15*sin(t*0.4));
  let color=mix(base,mix(mid,peak,tint),dotMask);
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
