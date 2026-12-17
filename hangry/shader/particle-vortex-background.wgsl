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
  let p = rest + impact * (vec2f(hit.y,-hit.x)*2.7);
  let base = select(vec3f(5.0,8.0,29.0)/255.0,vec3f(25.0,23.0,57.0)/255.0,light);
  let mid = select(vec3f(63.0,92.0,240.0)/255.0,vec3f(151.0,122.0,222.0)/255.0,light);
  let peak = select(vec3f(255.0,246.0,209.0)/255.0,vec3f(255.0,163.0,74.0)/255.0,light);

  let r=max(length(p),0.001);
  let theta=atan2(p.y,p.x+0.00001)/6.283185;
  var color=base;
  for(var i=1;i<=3;i++){
    let k=f32(i);
    let lane=log(r)*9.0+k*1.75+t*0.55;
    let grid=vec2f((theta+0.24*log(r)+t*0.035*k)*70.0,lane);
    let seed=hash2(vec2f(fract(floor(grid.x)/70.0)*70.0,floor(lane)));
    let d=fract(grid)-0.5;
    let spark=exp(-dot(d*vec2f(4,12),d*vec2f(4,12)));
    let arm=pow(0.5+0.5*sin((theta+log(r)*0.24)*25.1327+t*k*0.88),2.0);
    color+=mix(mid,peak,seed)*spark*seed*arm*smoothstep(0.05,0.22,r);
  }
  color=mix(color,mid,exp(-abs(r-0.12)*24.0)*0.44);
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
