import { hash2, noise2, cloud, turn } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f, controls: vec4f};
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
  let rest = ((uv-0.5)*aspect + delta*(0.38*hover)) / cfg.controls.x;
  let p = rest + impact * (hit*2.4);
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(255,211,135)/255.0;
  let q=p-mix(vec2f(0.0),(cfg.pointer.xy-0.5)*aspect,cfg.pointer.z);
  var color=base+mid*exp(-length(q)*18.0);
  for(var i=0;i<14;i++){
   let a=f32(i);
   let v=turn(q,a*0.24);
   let w=vec2f(v.x,v.y*1.86);
   let r=abs(length(w)-0.12-a*0.032);
   let phase=atan2(w.y,w.x)+t*3.0/(a+1.0)+a;
   color+=mid*exp(-r*300.0)*(0.23+2.4*pow(max(cos(phase*3.0),0.0),100.0));
  }
  let value=dot(color,vec3f(0.29,0.59,0.12));
  let tinted=mix(color,cfg.tint.rgb*value*1.45+color*0.22,cfg.tint.a);
  let result=clamp(base+(tinted-base)*cfg.metrics.w,vec3f(0),vec3f(1));
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return vec4f(finishNoise + select(result,mix(vec3f(0.97),result,smoothstep(0.0,0.58,value)*0.77),light),1.0);
}
