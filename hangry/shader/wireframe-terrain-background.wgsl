import { noise2 } from "./field.shared.wgsl";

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
  let p = rest + impact * (vec2f(0,0.24));
  let base = select(vec3f(11.0,9.0,37.0)/255.0,vec3f(245.0,245.0,255.0)/255.0,light);
  let mid = select(vec3f(132.0,50.0,184.0)/255.0,vec3f(100.0,97.0,187.0)/255.0,light);
  let peak = select(vec3f(255.0,138.0,136.0)/255.0,vec3f(247.0,123.0,82.0)/255.0,light);

  let y=p.y+0.14;
  let z=0.33/max(y,0.025);
  let plane=vec2f(p.x*z,z+t*0.38);
  let h=noise2(plane*1.6)*0.3*sin(plane.x*2.0);
  let g=(plane+vec2f(0,h))*9.0;
  let cell=abs(fract(g-0.5)-0.5)/max(fwidth(g),vec2f(0.001));
  let line=1.0-smoothstep(0.3,1.2,min(cell.x,cell.y));
  let fog=exp(-abs(y)*7.0);
  let sun=1.0-smoothstep(0.127,0.132,length(p+vec2f(0,0.19)));
  let sky=mix(mix(base,mid,fog*0.6),peak,sun*0.96);
  let color=mix(sky,mix(mix(base,mid,fog*0.42),select(peak,mid,light),line*0.86),smoothstep(0.0,0.11,y));
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
