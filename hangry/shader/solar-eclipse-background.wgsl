import { cloud } from "./field.shared.wgsl";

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
  let p = rest + impact * (vec2f(0.18,0));
  let base = select(vec3f(11.0,6.0,22.0)/255.0,vec3f(255.0,232.0,191.0)/255.0,light);
  let mid = select(vec3f(201.0,56.0,24.0)/255.0,vec3f(227.0,103.0,52.0)/255.0,light);
  let peak = select(vec3f(255.0,206.0,130.0)/255.0,vec3f(255.0,241.0,174.0)/255.0,light);

  let r=length(p);
  let dir=p/max(0.001,r);
  let n=cloud(dir*6.0+vec2f(t*0.29,r*7.0));
  let d=abs(r-0.248);
  let rays=exp(-d*(7.0+25.0*n));
  let flare=pow(max(0.0,dot(dir,vec2f(cos(t*0.37),sin(t*0.37)))),22.0);
  let sky=mix(base,mid,rays)+peak*(exp(-d*260.0)+flare*exp(-d*21.0));
  let color=mix(vec3f(0.025,0.018,0.04),sky,smoothstep(0.244,0.249,r));
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
