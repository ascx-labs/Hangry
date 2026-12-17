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
  let p = rest + impact * (vec2f(-rest.y,rest.x)*1.7);
  let mid=vec3f(252,135,98)/255.0;
  let v=p-vec2f(0.12*sin(t*0.45),0.06*cos(t*0.65))-cfg.pointer.z*(cfg.pointer.xy-0.5)*aspect/clamp(aspect.x,0.5,1.0);
  let a=atan2(v.y,v.x+0.000001)+t*0.32+0.75*length(v);
  let fan=0.5+0.5*cos(3.0*a);
  let shade=mix(vec3f(0.12,0.04,0.34),mid,fan);
  let color=mix(shade,vec3f(1,0.85,0.69),pow(0.5+0.5*sin(a*3.0),6.0)*0.74);
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return gradientColor(color + finishNoise, cfg.tint, cfg.metrics.w, light);
}
