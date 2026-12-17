import { turn, hash2 } from "./field.shared.wgsl";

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
  let p = rest + impact * (-normalize(hit+0.00001)*0.18);
  let base = select(vec3f(16.0,11.0,9.0)/255.0,vec3f(255.0,247.0,233.0)/255.0,light);
  let mid = select(vec3f(246.0,158.0,66.0)/255.0,vec3f(175.0,80.0,24.0)/255.0,light);
  let peak = select(vec3f(255.0,248.0,204.0)/255.0,vec3f(70.0,36.0,10.0)/255.0,light);

  var color=base;
  let q=p-delta*hover*1.05;
  for(var i=1;i<=3;i++){
    let k=f32(i);
    let g=turn(q,0.35*k)*vec2f(34.0,48.0)*k+vec2f(t*0.6,0);
    let cell=floor(g);
    let seed=hash2(cell);
    let d=fract(g)-0.5-0.31*vec2f(cos(seed*27.0+t),sin(seed*19.0-t*0.7));
    let density=0.5+0.5*sin(13.0*q.y+3.0*sin(4.0*q.x+t*0.3)+k);
    let grain=exp(-dot(d,d)*mix(25.0,130.0,seed));
    color=mix(color,mix(mid,peak,seed),grain*min(1.0,density+hover));
  }
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
