import { hash2, noise2, cloud, turn } from "./field.shared.wgsl";

struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tint: vec4f, trail: vec4f, tap: vec4f, controls: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;


@group(0) @binding(1) var history: texture_2d<f32>;
fn readCell(at:vec2i)->vec4f {
  let size=vec2i(textureDimensions(history));
  return textureLoad(history, (at+size)%size, 0);
}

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

  let clicks=cfg.controls.w;
  let drag=cfg.controls.z;
  let brush=max(drag*exp(-420.0*dot(d,d)),press*exp(-380.0*dot(hit,hit)));

  let grid=vec2f(textureDimensions(history));
  let cell=vec2i(uv*grid);
  let prev=readCell(cell);
  let east=readCell(cell+vec2i(1,0));
  let west=readCell(cell-vec2i(1,0));
  let north=readCell(cell-vec2i(0,1));
  let south=readCell(cell+vec2i(0,1));
  let mean=(east+west+north+south)*0.25;
  if(theme.mode.z>0.5){
    let seed=theme.mode.z>1.5;
    let tick=theme.mode.w;
    let angle=cloud(p*2.3+t*0.043)*11.0+2.0*exp(-7.0*dot(d,d));
    let direction=turn(vec2f(1,0),angle);
    let loc=vec2f(cell)-direction*1.32;
    let u=vec2i(floor(loc));
    let f=fract(loc);
    let a=mix(readCell(u).xy,readCell(u+vec2i(1,0)).xy,f.x);
    let b=mix(readCell(u+vec2i(0,1)).xy,readCell(u+vec2i(1,1)).xy,f.x);
    let field=mix(a,b,f.y)*0.959;
    let particle=step(0.993,hash2(vec2f(cell)+tick));
    if(seed){return vec4f(pow(abs(sin(angle*13.0)),18.0)*0.57,particle,0,1);}
    return vec4f(max(field,vec2f(particle,brush*hash2(vec2f(cell)))),0,1);
  }
  let color=base+vec3f(0.32,0.65,0.92)*prev.x+vec3f(1,0.42,0.09)*prev.y;
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
