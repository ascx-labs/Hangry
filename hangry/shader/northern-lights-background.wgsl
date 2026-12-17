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
  let p = rest + impact * (vec2f(0.16,hit.x));
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(66,255,188)/255.0;
  let lake=p.y-0.19;
  let x=p.x+max(lake,0.0)*0.12*sin(lake*380.0+t);
  let y=abs(lake);
  let ridge=0.08*cloud(vec2f(x*9.0,2));
  var color=base+vec3f(0.12,0.06,0.29)*exp(-y*3.0);
  for(var i=0;i<3;i++){
   let a=f32(i);
   let u=x+0.14*sin(x*5.0+t*0.4+a)+t*0.05;
   let h=y-0.11-a*0.06-0.1*sin(4.0*u+a);
   let band=exp(-abs(h)*select(55.0,6.0,h>0.0))*(0.4+noise2(vec2f(u*145.0,a)));
   color+=mix(mid,vec3f(0.55,0.14,0.97),a*0.46)*band*0.67;
  }
  color=mix(base,color,smoothstep(ridge,ridge+0.004,y)*select(1.0,0.54,lake>0.0));
  let value=dot(color,vec3f(0.29,0.59,0.12));
  let tinted=mix(color,cfg.tint.rgb*value*1.45+color*0.22,cfg.tint.a);
  let result=clamp(base+(tinted-base)*cfg.metrics.w,vec3f(0),vec3f(1));
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return vec4f(finishNoise + select(result,mix(vec3f(0.97),result,smoothstep(0.0,0.58,value)*0.77),light),1.0);
}
