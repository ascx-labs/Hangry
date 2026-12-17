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
  let p = rest + impact * (vec2f(0,-0.16));
  let mid=vec3f(255,144,61)/255.0;
  let y=p.y+0.045+0.07*sin(t*0.42);
  let sky=mix(vec3f(0.32,0.16,0.63),mid,exp(-abs(y)*5.2));
  let sea=mix(vec3f(0.02,0.07,0.28),vec3f(0.34,0.46,0.96),exp(-abs(y)*7.0));
  let color=mix(sky,sea,smoothstep(-0.004,0.004,y))+vec3f(1,0.78,0.53)*exp(-abs(y)*56.0-abs(p.x-0.26*sin(t*0.52))*2.6);
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return gradientColor(color + finishNoise, cfg.tint, cfg.metrics.w, light);
}
