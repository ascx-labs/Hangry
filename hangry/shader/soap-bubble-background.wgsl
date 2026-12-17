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
  let p = rest + impact * (hit*3.0);
  let base=vec3f(0.024,0.032,0.068);
  let mid=vec3f(143,239,250)/255.0;
  let q=p-vec2f(0.06*sin(t),0.03*cos(t));
  let r=length(q);
  let dome=sqrt(max(0.0,1.0-r*r*8.16));
  let hue=dome*8.0+cloud(q*4.0+t*0.18)*6.0+q.y*9.0;
  let film=0.5+0.5*cos(hue+vec3f(0,2,4));
  let shine=exp(-length(q+vec2f(0.16,0.23))*30.0);
  let color=base+(1.0-smoothstep(0.348,0.353,r))*(film*(1.0-0.91*dome)+shine*2.0)+mid*exp(-abs(r-0.35)*145.0);
  let value=dot(color,vec3f(0.29,0.59,0.12));
  let tinted=mix(color,cfg.tint.rgb*value*1.45+color*0.22,cfg.tint.a);
  let result=clamp(base+(tinted-base)*cfg.metrics.w,vec3f(0),vec3f(1));
  let finishNoise = (fract(52.982 * fract(dot(uv*cfg.metrics.xy, vec2f(0.06711,0.00584))))-0.5)*cfg.controls.y*0.32;
  return vec4f(finishNoise + select(result,mix(vec3f(0.97),result,smoothstep(0.0,0.58,value)*0.77),light),1.0);
}
