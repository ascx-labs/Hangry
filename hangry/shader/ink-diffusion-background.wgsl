import { turn, cloud } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tap: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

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
  let p = rest + impact * (-hit*(0.7+cloud(hit*18.0)));
  let base = select(vec3f(7.0,10.0,18.0)/255.0,vec3f(251.0,242.0,218.0)/255.0,light);
  let mid = select(vec3f(37.0,105.0,172.0)/255.0,vec3f(143.0,164.0,146.0)/255.0,light);
  let peak = select(vec3f(198.0,246.0,236.0)/255.0,vec3f(24.0,62.0,76.0)/255.0,light);

  let a=cloud(p*2.2+t*0.09);
  let b=cloud(turn(p,1.3)*3.4+a*2.5-t*0.11);
  let v=cloud(p*3.1+vec2f(a,b)*3.3);
  let band=0.5+0.5*sin(v*82.0);
  let color=mix(mix(base,mid,smoothstep(0.26,0.59,v)),peak,smoothstep(0.52,0.79,v)+0.13*band);
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
