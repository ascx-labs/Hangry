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
    let offset=select(hit,p+vec2f(0.18,0.04),seed);
    let r=length(offset);
    let a=atan2(offset.y,offset.x+0.00001);
    let jitter=(noise2(p*75.0)-0.5)*0.016+noise2(p*16.0)*0.06;
    let seam=abs(sin(a*5.0+sin(a*3.0)*0.72+jitter*4.0))*r;
    let fork=abs(sin(a*9.0+r*11.0+jitter*8.0))*r;
    let lines=exp(-135.0*seam)+0.56*exp(-122.0*fork)*exp(-6.0*seam);
    let spread=select((1.0-press)*0.97,0.68,seed);
    let crack=lines*(1.0-smoothstep(spread-0.06,spread,r))*select(0.0,1.0,seed || press>0.0);
    return vec4f(max(prev.x*select(1.0,0.0,seed),crack),0,0,1);
  }
  let mist=cloud(p*4.0+cursor*0.5);
  let color=vec3f(0.02,0.06,0.12)+vec3f(0.16,0.23,0.32)*mist*mist+vec3f(0.54,0.8,1)*(prev.x+0.27*mean.x);
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
