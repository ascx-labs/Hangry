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
    let xy=vec2f(cell);
    if(seed){
     let arm=abs(sin(atan2(p.y,p.x+0.0001)*6.0+length(p)*2.3))*length(p);
     return vec4f(select(0.0,1.0,arm<0.007 && length(p)<0.28),step(0.84,hash2(xy)),0,1);
    }
    var walk=0.0;
    for(var i=0;i<4;i++){
     let dir=vec2i(round(turn(vec2f(1,0),f32(i)*1.570796)));
     let origin=cell-dir;
     if(i==i32(hash2(vec2f(origin)+tick)*4.0)){walk=max(walk,readCell(origin).y);}
    }
    let stuck=prev.x>0.5 || (walk>0.5 && mean.x>0.0) || brush>0.62;
    if(hash2(xy-tick)>0.992){walk=1.0;}
    return vec4f(select(0.0,1.0,stuck),select(walk,0.0,stuck),0,1);
  }
  let color=base+prev.x*vec3f(0.52,0.87,1)+mean.x*0.31+prev.y*vec3f(0.04,0.09,0.15);
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
