import { noise2, hash2 } from "./field.shared.wgsl";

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
  let p = rest + impact * (vec2f(0,0.17));
  let base = select(vec3f(4.0,11.0,36.0)/255.0,vec3f(238.0,251.0,255.0)/255.0,light);
  let mid = select(vec3f(55.0,248.0,188.0)/255.0,vec3f(0.0,133.0,104.0)/255.0,light);
  let peak = select(vec3f(164.0,140.0,255.0)/255.0,vec3f(115.0,77.0,204.0)/255.0,light);

  let q=p+vec2f(t*0.045,0);
  var color=base;
  for(var i=0;i<3;i++){
    let k=f32(i);
    let x=q.x+0.07*sin(q.y*4.0+k+t*0.2);
    let y=q.y+0.13*sin(4.2*x+k)+0.09*sin(7.0*x-k)+k*0.10-0.14;
    let beam=0.32+0.68*noise2(vec2f(x*105.0,k+t*0.4));
    let veil=smoothstep(-0.02,0.025,y)*exp(-max(0.0,y)*7.0)*beam;
    color=mix(color,mix(mid,peak,k*0.5),veil);
  }
  let star=hash2(floor(p*210.0));
  color=mix(color,peak,step(0.996,star)*(1.0-smoothstep(0.0,0.28,length(fract(p*210.0)-0.5))));
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
