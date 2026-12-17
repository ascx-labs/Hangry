import { hash2, noise2, cloud, turn } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let light = theme.mode.x > 0.5;
  let aspect = vec2f(cfg.metrics.x / cfg.metrics.y,1.0);
  let t = cfg.metrics.z;
  let delta = (uv-cfg.pointer.xy)*aspect;
  let radius = length(delta);
  let hover = cfg.pointer.z * exp(-10.0*radius*radius);
  let pulse = cfg.pointer.w * sin(32.0*radius + 12.0*cfg.pointer.w) * exp(-3.0*radius);
  let p = (uv-0.5)*aspect + delta*(0.38*hover+0.32*pulse);
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(110,230,237)/255.0;
  let cyan=length(p-vec2f(0.38*cos(0.58*t),0.27*sin(t)));
  let rose=length(p-vec2f(0.47*cos(0.72*t+3.0),0.23*sin(t+2.0)));
  let lilac=length(p-vec2f(0.17*sin(t*0.35),0.32*cos(t*0.61)));
  let color=base+mid*exp(-cyan*cyan*9.0)+vec3f(0.96,0.18,0.42)*exp(-rose*rose*8.0)+vec3f(0.52,0.19,0.87)*exp(-lilac*lilac*12.0);
  let value=dot(color,vec3f(0.29,0.59,0.12));
  let tinted=mix(color,cfg.tint.rgb*value*1.45+color*0.22,cfg.tint.a);
  let result=clamp(base+(tinted-base)*cfg.metrics.w,vec3f(0),vec3f(1));
  return vec4f(select(result,mix(vec3f(0.97),result,smoothstep(0.0,0.58,value)*0.77),light),1.0);
}
