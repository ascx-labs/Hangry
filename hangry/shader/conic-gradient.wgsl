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
  let mid=vec3f(252,135,98)/255.0;
  let v=p-vec2f(0.12*sin(t*0.45),0.06*cos(t*0.65))-cfg.pointer.z*(cfg.pointer.xy-0.5)*aspect;
  let a=atan2(v.y,v.x)+t*0.32+0.75*length(v);
  let fan=0.5+0.5*cos(3.0*a);
  let shade=mix(vec3f(0.12,0.04,0.34),mid,fan);
  let color=mix(shade,vec3f(1,0.85,0.69),pow(0.5+0.5*sin(a*3.0),6.0)*0.74);
  let value=dot(color,vec3f(0.29,0.59,0.12));
  let tinted=mix(color,cfg.tint.rgb*value*1.45+color*0.22,cfg.tint.a);
  let result=clamp(base+(tinted-base)*cfg.metrics.w,vec3f(0),vec3f(1));
  return vec4f(select(result,mix(vec3f(0.97),result,smoothstep(0.0,0.58,value)*0.77),light),1.0);
}
