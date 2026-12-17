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
  let p = rest + impact * (hit*sin(length(hit)*56.0+impact*10.0));
  let base = select(vec3f(2.0,23.0,46.0)/255.0,vec3f(16.0,157.0,167.0)/255.0,light);
  let mid = select(vec3f(3.0,126.0,153.0)/255.0,vec3f(130.0,234.0,220.0)/255.0,light);
  let peak = select(vec3f(173.0,255.0,235.0)/255.0,vec3f(255.0,255.0,255.0)/255.0,light);

  let q=p*6.0+0.32*vec2f(sin(p.y*11.0+t),cos(p.x*8.0-t));
  var first=10.0;
  var second=10.0;
  for(var i=-1;i<=1;i++){
    for(var j=-1;j<=1;j++){
      let offset=vec2f(f32(i),f32(j));
      let a=hash2(floor(q)+offset)*6.28+t*0.52;
      let dist=length(offset+0.5+0.38*vec2f(sin(a),cos(a*1.3))-fract(q));
      second=min(second,max(first,dist));
      first=min(first,dist);
    }
  }
  let beam=exp(-16.0*(second-first));
  let color=mix(mix(base,mid,0.25+first*0.8),peak,beam*0.82);
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
