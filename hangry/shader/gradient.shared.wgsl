// Preserve the composition on tall displays without stretching circular features.
export fn gradientPoint(uv: vec2f, aspect: vec2f, pointer: vec4f, tap: vec2f) -> vec2f {
  let scale = aspect / max(0.5, min(1.0, aspect.x));
  let delta = (uv - pointer.xy) * scale;
  let hover = pointer.z * exp(-10.0 * dot(delta, delta));
  let offset = (uv - tap) * scale;
  let radius = length(offset);
  let wave = pointer.w * sin(32.0 * radius + 12.0 * pointer.w) * exp(-3.0 * radius);
  return (uv - 0.5) * scale + delta * (0.38 * hover) + offset * (0.32 * wave);
}

// Apply intensity last so zero always yields a uniform background in both themes.
export fn gradientColor(rgb: vec3f, tint: vec4f, gain: f32, light: bool) -> vec4f {
  let value = clamp(dot(rgb, vec3f(0.29, 0.59, 0.12)), 0.0, 1.0);
  let tinted = mix(rgb, tint.rgb * value * 1.35 + rgb * 0.22, tint.a);
  let paper = vec3f(0.975, 0.977, 0.995);
  let base = select(vec3f(0.024, 0.032, 0.068), paper, light);
  let daylight = mix(paper, tinted, 0.16 + 0.68 * smoothstep(0.0, 0.58, value));
  let color = mix(base, select(tinted, daylight, light), gain);
  return vec4f(clamp(color, vec3f(0), vec3f(1)), 1.0);
}
