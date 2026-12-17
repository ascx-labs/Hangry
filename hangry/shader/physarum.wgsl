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
    if(seed){
     let field=pow(1.0-abs(noise2(p*9.0)*2.0-1.0),7.0);
     return vec4f(field,step(0.915,hash2(vec2f(cell))),0,1);
    }
    var agent=0.0;
    for(var i=0;i<4;i++){
     let dir=vec2i(round(turn(vec2f(1,0),f32(i)*1.570796)));
     let origin=cell-dir;
     if(readCell(origin).y<0.5){continue;}
     var best=-1.0;
     var chosen=0;
     for(var j=0;j<4;j++){
      let sensor=vec2i(round(turn(vec2f(3,0),f32(j)*1.570796)));
      let signal=readCell(origin+sensor).x+hash2(vec2f(origin)+vec2f(tick,f32(j)))*0.12;
      if(signal>best){best=signal;chosen=j;}
     }
     if(chosen==i){agent=1.0;}
    }
    agent=max(agent,step(0.997,hash2(vec2f(cell)+tick)));
    let trail=mix(prev.x,mean.x,0.34)*0.96+agent*0.22+brush;
    return vec4f(min(1.0,trail),agent,0,1);
  }
  let color=base+vec3f(0.24,0.82,0.66)*smoothstep(0.03,0.65,prev.x)+vec3f(0.95,0.52,0.12)*prev.y;
  let luma = dot(color,vec3f(0.299,0.587,0.114));
  let tinted = mix(color,color*0.23+cfg.tint.rgb*luma*1.36,cfg.tint.a);
  let grain = (hash2(floor(uv*cfg.metrics.xy))-0.5)*cfg.controls.y*0.32;
  return vec4f(mix(base,tinted+grain,cfg.metrics.w),1);
}
