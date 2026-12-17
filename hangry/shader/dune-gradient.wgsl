import { gradientPoint, gradientColor } from "./gradient.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f, controls: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let hit = (uv - cfg.tap.xy) * aspect;
  let impact = cfg.pointer.w * exp(-9.0 * dot(hit, hit));
  let rest = (gradientPoint(uv, aspect, cfg.pointer)) / cfg.controls.x;
  let p = rest + impact * (vec2f(0,0.17*sin(hit.x*12.0)));
  let mid=vec3f(255,188,128)/255.0;
  var color=mix(vec3f(0.92,0.56,0.43),vec3f(1.0,0.91,0.72),uv.y);
  for(var i=0;i<5;i++){
   let z=f32(i);
   let d=p.y+0.18-z*0.126-0.12*sin(p.x*3.6+z*1.83+t*0.24)-0.04*cos(p.x*6.0-t*0.32);
   let ridge=mix(vec3f(0.39,0.105,0.17),mid,exp(-6.0*abs(d)))*(1.0-0.11*z);
   color=mix(color,ridge,smoothstep(-0.006,0.006,d));
  }
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return gradientColor(color + finishNoise, cfg.tint, cfg.metrics.w, light);
}
