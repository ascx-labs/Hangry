
struct Theme {mode: vec4f};
struct Config {metrics: vec4f, pointer: vec4f, tap: vec4f};
@group(1) @binding(0) var<uniform> theme: Theme;
@group(0) @binding(0) var<uniform> cfg: Config;

@group(0) @binding(1) var photo: texture_2d<f32>;
@group(0) @binding(2) var photoSampler: sampler;
fn samplePhoto(coord:vec2f)->vec4f {
  return textureSampleLevel(photo,photoSampler,clamp(coord,vec2f(0),vec2f(1)),0.0);
}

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
  let p = rest + impact * (vec2f(0,0.07*sin(hit.x*40.0+impact*9.0)));
  let base = select(vec3f(9.0,9.0,9.0)/255.0,vec3f(245.0,250.0,246.0)/255.0,light);
  let mid = select(vec3f(218.0,255.0,149.0)/255.0,vec3f(17.0,32.0,25.0)/255.0,light);
  let peak = select(vec3f(202.0,255.0,82.0)/255.0,vec3f(71.0,132.0,12.0)/255.0,light);

  let center=mix(vec2f(0.5+sin(t*0.7)*0.34,0.52),cfg.pointer.xy,cfg.pointer.z);
  let v=(uv-center)*aspect;
  let r=length(v);
  let wave=sin(14.0*r-3.0*t)*exp(-1.1*r);
  let q=p/aspect*1.14+0.5+wave*v/aspect*0.12+vec2f(0.0,0.021*sin(p.x*5.0-t));
  let pixel=samplePhoto(q)*select(0.0,1.0,all(q>=vec2f(0)) && all(q<=vec2f(1)));
  let ink=select(pixel.rgb,mix(mid,pixel.rgb,0.1),light&&pixel.r>0.85);
  let color=mix(base,ink+peak*wave*0.18,pixel.a);
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
