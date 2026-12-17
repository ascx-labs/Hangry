import { hash2 } from "./field.shared.wgsl";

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
  let p = rest + impact * (-hit*0.95);
  let base = select(vec3f(25.0,22.0,46.0)/255.0,vec3f(252.0,244.0,252.0)/255.0,light);
  let mid = select(vec3f(255.0,102.0,121.0)/255.0,vec3f(237.0,108.0,84.0)/255.0,light);
  let peak = select(vec3f(104.0,195.0,255.0)/255.0,vec3f(119.0,97.0,229.0)/255.0,light);

  let grain=hash2(uv*cfg.metrics.xy);
  let q=p+vec2f(grain-0.5,hash2(p*813.0)-0.5)*0.054;
  var color=base;
  for(var i=0;i<3;i++){
    let f=f32(i);
    let center=vec2f(sin(t*0.36+f*2.1)*0.47,cos(t*0.48+f*3.0)*0.23);
    let glow=exp(-12.0*dot(q-center,q-center));
    color=mix(color,mix(mid,peak,f*0.5),glow);
  }
  color+=(grain-0.5)*0.115;
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
