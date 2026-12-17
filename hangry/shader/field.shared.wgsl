// Small, deterministic building blocks for continuous and cell-based fields.
export fn hash2(p: vec2f) -> f32 {
  var q = fract(p.xyx * vec3f(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

export fn noise2(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let w = f*f*(3.0-2.0*f);
  return mix(mix(hash2(i), hash2(i+vec2f(1,0)), w.x),
             mix(hash2(i+vec2f(0,1)), hash2(i+1.0), w.x), w.y);
}

export fn turn(p: vec2f, a: f32) -> vec2f {
  let cs = vec2f(cos(a), sin(a));
  return mat2x2f(cs, vec2f(-cs.y,cs.x))*p;
}

export fn cloud(p: vec2f) -> f32 {
  var q = p;
  var v = 0.0;
  var weight = 0.53;
  for(var i=0; i<4; i++){
    v += noise2(q)*weight;
    weight *= 0.5;
    q = turn(q,0.61)*2.04 + 5.7;
  }
  return v;
}
