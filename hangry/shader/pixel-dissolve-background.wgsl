import { hash2 } from "./field.shared.wgsl";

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
  let p = rest + impact * ((hash2(floor(uv*32.0))-0.5)*vec2f(0.16,0.56));
  let base = select(vec3f(8.0,9.0,28.0)/255.0,vec3f(243.0,253.0,255.0)/255.0,light);
  let mid = select(vec3f(114.0,87.0,232.0)/255.0,vec3f(68.0,108.0,203.0)/255.0,light);
  let peak = select(vec3f(105.0,228.0,255.0)/255.0,vec3f(226.0,158.0,48.0)/255.0,light);

  let cells=aspect*48.0;
  let cell=floor(uv*cells);
  let seed=hash2(cell);
  let edge=0.5+0.59*sin(t*0.58);
  let phase=clamp((edge-(p.x/aspect.x+0.5))*3.0+seed-0.35+hover+impact,0.0,1.0);
  let coord=mix(uv,(cell+0.5)/cells,smoothstep(0.0,0.4,phase));
  let image=samplePhoto(coord+vec2f(0.0,phase*phase*seed*0.19)).rgb;
  let tile=1.0-smoothstep(0.41,0.51,max(abs(fract(uv*cells).x-0.5),abs(fract(uv*cells).y-0.5)));
  let sparks=mix(mid,peak,seed)*tile;
  let color=mix(mix(image,sparks,phase),base,smoothstep(0.38,1.0,phase));
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
