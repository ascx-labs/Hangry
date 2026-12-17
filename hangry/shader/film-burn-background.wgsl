import { cloud, hash2 } from "./field.shared.wgsl";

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
  let p = rest + impact * (vec2f(0.22*sign(hit.x),0.16));
  let base = select(vec3f(22.0,12.0,30.0)/255.0,vec3f(253.0,235.0,207.0)/255.0,light);
  let mid = select(vec3f(252.0,66.0,18.0)/255.0,vec3f(230.0,95.0,33.0)/255.0,light);
  let peak = select(vec3f(255.0,242.0,187.0)/255.0,vec3f(158.0,21.0,51.0)/255.0,light);

  let edge=p.x+0.19*sin(4.0*p.y+t)+0.16*cloud(p*4.0+t*0.22)+0.62*cos(t*0.44);
  let glow=exp(-abs(edge)*4.0);
  let grain=hash2(floor(uv*cfg.metrics.xy)+floor(t*20.0));
  let color=mix(mix(base,mid,glow),peak,smoothstep(0.62,1.0,glow))+0.11*(grain-0.5);
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
