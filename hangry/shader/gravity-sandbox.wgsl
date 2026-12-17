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
    if(cell.y!=0 || cell.x>=12){return vec4f(0);}
    let id=f32(cell.x);
    if(seed || (press>0.94 && (clicks%12.0)==id)){
     let pos=select((cfg.tap.xy-0.5)*aspect,turn(vec2f(0.1+0.027*id,0),id*2.4),seed);
     let radial=pos+vec2f(0.001,0);
     return vec4f(radial,vec2f(-radial.y,radial.x)*sqrt(0.000016/pow(max(length(radial),0.065),3.0)));
    }
    let v=prev.zw-prev.xy*0.000016/pow(max(length(prev.xy),0.065),3.0);
    return vec4f(prev.xy+v,v);
  }
  var color=base+vec3f(1,0.48,0.14)*(exp(-length(p)*14.0)+exp(-abs(length(p)-0.048)*240.0));
  for(var i=0;i<12;i++){
   let body=readCell(vec2i(i,0));
   let radius=length(body.xy);
   if(radius>0.001){
    color+=(0.55+0.45*cos(vec3f(0,2,4)+f32(i)))*(exp(-distance(p,body.xy)*73.0)*2.0+0.14*exp(-abs(length(p)-radius)*350.0));
   }
  }
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
