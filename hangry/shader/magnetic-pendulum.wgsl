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
    let bob=readCell(vec2i(0));
    if(all(cell==vec2i(0))){
     if(seed){return vec4f(-0.37,0.19,0.008,-0.002);}
     if(clicks!=readCell(vec2i(1,0)).x){return vec4f((cfg.tap.xy-0.5)*aspect,0,0);}
     var force= -bob.xy*0.003;
     for(var i=0;i<3;i++){
      let dir=turn(vec2f(0.26,0),f32(i)*2.094)-bob.xy;
      force+=dir*0.000034/pow(dot(dir,dir)+0.009,1.5);
     }
     let vel=bob.zw*0.996+force;
     return vec4f(bob.xy+vel,vel);
    }
    if(all(cell==vec2i(1,0))){return vec4f(clicks,0,0,1);}
    let trace=exp(-145.0*abs(length(p)-0.28-0.09*sin(3.0*atan2(p.y,p.x+0.00001))));
    return vec4f(select(max(prev.x*0.988,exp(-distance(p,bob.xy)*93.0)),trace,seed),0,0,1);
  }
  let bob=readCell(vec2i(0)).xy;
  let dist=length(p-bob);
  var color=base+vec3f(0.12,0.96,0.87)*(prev.x+exp(-dist*64.0));
  for(var i=0;i<3;i++){color+=vec3f(1,0.38,0.1)*exp(-100.0*abs(distance(p,turn(vec2f(0.26,0),f32(i)*2.094))-0.023));}
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
