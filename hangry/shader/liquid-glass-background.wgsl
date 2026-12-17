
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
  let p = rest + impact * (hit*(1.6-8.0*dot(hit,hit)));
  let base = select(vec3f(8.0,13.0,34.0)/255.0,vec3f(230.0,245.0,255.0)/255.0,light);
  let mid = select(vec3f(124.0,193.0,255.0)/255.0,vec3f(31.0,92.0,135.0)/255.0,light);
  let peak = select(vec3f(255.0,255.0,255.0)/255.0,vec3f(189.0,221.0,238.0)/255.0,light);

  let center=mix(vec2f(0.25*sin(t*0.55),0.08*cos(t)),(cfg.pointer.xy-0.5)*aspect,cfg.pointer.z);
  let d=p-center;
  let r=length(d);
  let lens=1.0-smoothstep(0.272,0.28,r);
  let dome=sqrt(max(0.0,1.0-r*r/0.0784));
  let at=uv+hit*impact*0.18/aspect-d/aspect*(dome*0.58+0.04*sin(r*36.0-t))*lens;
  let edge=d/aspect*0.042*lens;
  let rgb=vec3f(samplePhoto(at+edge).r,samplePhoto(at).g,samplePhoto(at-edge).b);
  let rim=exp(-abs(r-0.274)*160.0);
  let color=mix(base,rgb,select(0.74,0.49,light)+0.24*lens)+rim*peak*0.8+mid*0.12*lens;
  let gain = clamp(cfg.metrics.w,0.0,2.0);
  return vec4f(clamp(base+(color-base)*gain,vec3f(0),vec3f(1)),1.0);
}
