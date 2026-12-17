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
  let p = rest + impact * (-hit*1.35);
  let mid=vec3f(255,180,219)/255.0;
  let q=p+0.15*sin(p.yx*4.0+vec2f(0.55,0.38)*t);
  let u=smoothstep(-0.55,0.55,q.x+0.16*cos(t*0.47));
  let v=smoothstep(-0.43,0.43,q.y+0.13*sin(t*0.5));
  let sky=mix(mid,vec3f(0.41,0.88,0.99),u);
  let sea=mix(vec3f(0.11,0.14,0.34),vec3f(0.32,0.38,0.94),u);
  let color=mix(sky,sea,v)+0.24*exp(-8.0*dot(q,q));
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return gradientColor(color + finishNoise, cfg.tint, cfg.metrics.w, light);
}
