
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
  let p = rest + impact * (vec2f(hit.y*1.5,0.16));
  let base = select(vec3f(6.0,6.0,23.0)/255.0,vec3f(22.0,15.0,50.0)/255.0,light);
  let mid = select(vec3f(46.0,223.0,255.0)/255.0,vec3f(118.0,161.0,255.0)/255.0,light);
  let peak = select(vec3f(255.0,48.0,139.0)/255.0,vec3f(255.0,159.0,53.0)/255.0,light);

  var color=base;
  for(var i=0;i<18;i++){
    let f=f32(i)/17.0;
    let y=p.y+0.24*sin(4.2*p.x+t*0.48+f*2.4)+0.12*sin(7.0*p.x-t*0.7+f*3.3);
    let d=abs(y);
    let line=0.48*exp(-d*420.0)+0.075*exp(-d*46.0);
    color+=mix(mid,peak,f)*line;
  }
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
