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
  let p = rest + impact * (vec2f(0,0.6*hash2(vec2f(floor(uv.x*50.0),0))));
  let base = select(vec3f(2.0,13.0,17.0)/255.0,vec3f(239.0,251.0,243.0)/255.0,light);
  let mid = select(vec3f(9.0,185.0,117.0)/255.0,vec3f(15.0,129.0,105.0)/255.0,light);
  let peak = select(vec3f(200.0,255.0,189.0)/255.0,vec3f(18.0,63.0,57.0)/255.0,light);

  let g=p*vec2f(72.0,45.0);
  let cell=floor(g);
  let speed=hash2(vec2f(cell.x,3.5));
  let tail=fract((cell.y-t*(4.0+speed*12.0))/29.0+speed);
  let pixel=floor(fract(g)*vec2f(6,9));
  let seed=hash2(cell+floor(t*3.0));
  let ink=step(0.54,hash2(pixel+seed*92.0))*step(pixel.x,3.0)*step(pixel.y,6.0);
  let value=pow(tail,3.0)*ink;
  let color=mix(base,mix(mid,peak,smoothstep(0.83,1.0,tail)),value);
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
