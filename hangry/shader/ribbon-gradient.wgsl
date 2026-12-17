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
  let p = rest + impact * (vec2f(0.15*sin(hit.y*15.0),0.09));
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(77,154,255)/255.0;
  let d=p.y+0.24*sin(p.x*3.2+t*0.48)+0.125*cos(6.0*p.x-t*0.41);
  let phase=4.0*d+t*0.14;
  let width=max(fwidth(phase),0.001);
  let stripe=fract(phase)*(1.0-smoothstep(1.0-width,1.0,fract(phase)));
  let depth=exp(-abs(d)*1.9);
  let color=base+mid*depth*(0.08+0.91*stripe*stripe)+vec3f(0.52,0.48,0.82)*depth*pow(stripe,9.0);
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return gradientColor(color + finishNoise, cfg.tint, cfg.metrics.w, light);
}
