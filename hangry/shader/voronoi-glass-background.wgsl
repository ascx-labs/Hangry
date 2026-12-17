import { hash2, noise2, cloud, turn } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f, controls: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@fragment fn fs_main(@location(0) uv:vec2f)->@location(0) vec4f {
  let aspect = vec2f(cfg.metrics.x/cfg.metrics.y,1);
  let t = cfg.metrics.z;
  let p = (uv-0.5)*aspect/cfg.controls.x;
  let cursor = mix(vec2f(0.5),cfg.pointer.xy,cfg.pointer.z);
  let d = (uv-cursor)*aspect;
  let hit = (uv-cfg.tap.xy)*aspect;
  let press = cfg.pointer.w;
  let impulse = press*exp(-9.0*dot(hit,hit));
  let base = select(vec3f(0.023,0.03,0.065),vec3f(0.88,0.9,0.96),theme.mode.x>0.5);
  let a=p*6.0;
  var nearest=9.0;
  var next=9.0;
  var facet=vec2f(0);
  for(var i=-1;i<=1;i++){for(var j=-1;j<=1;j++){
   let cell=floor(a)+vec2f(f32(i),f32(j));
   let site=cell+0.5+0.42*sin(vec2f(hash2(cell),hash2(cell+1.0))*6.28+t*0.3+impulse*3.0);
   let r=distance(site,a);
   if(r<nearest){next=nearest;nearest=r;facet=site-a;}else{next=min(next,r);}
  }}
  let color=(0.54+0.44*cos(vec3f(2,4,5)+facet.x*1.6+p.y*4.0+cursor.x*2.0))*(0.72+facet.y*0.46)+0.4*exp(-70.0*(next-nearest));
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
