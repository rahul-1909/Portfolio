// Animated assistant orb: one WebGL quad. data-mood sets the state, data-level follows the voice.
export function startOrb(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true });
  if (!gl) return () => {};
  const VS = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }';
  const FS = `precision highp float;
  uniform vec2 res; uniform float t, e, v; uniform vec2 m;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for(int k=0;k<5;k++){ s += a*n(p); p = p*2.03 + 1.7; a *= 0.5; } return s; }
  void main(){
    vec2 uv = (gl_FragCoord.xy*2.0 - res) / min(res.x, res.y);
    float r = length(uv); vec2 d = uv / max(r, 0.0001);
    float ang = atan(uv.y, uv.x);
    float wob = (n(d*1.6 + t*0.5) - 0.5)*(0.06 + 0.16*v) + (n(d*3.4 - t*1.1) - 0.5)*(0.015 + 0.13*v)
              + sin(ang*5.0 + t*4.0)*0.022*v*n(d*2.0 + t);
    float R = 0.60 + 0.085*v + wob + 0.014*sin(t*1.3);
    float inside = smoothstep(R+0.008, R-0.008, r);
    float z = sqrt(max(0.0, 1.0 - (r*r)/(R*R)));
    float spin = t*0.25*(0.4 + e);
    mat2 rot = mat2(cos(spin), -sin(spin), sin(spin), cos(spin));
    vec2 q = rot * uv/(0.55 + 0.45*z) + m*0.12;
    vec2 w = vec2(fbm(q*1.9 + t*0.18), fbm(q*1.9 + vec2(5.2, 1.3) - t*0.15));
    float f = fbm(q*2.2 + w*(2.2 + 1.4*v) + t*0.12);
    vec3 col = mix(vec3(0.02), vec3(0.34), smoothstep(0.36, 0.66, f));
    col = mix(col, vec3(0.92), smoothstep(0.6, 0.8, f));
    float shell = smoothstep(0.42, 0.95, r/R + (w.x - 0.5)*0.55);
    col = mix(col, vec3(0.9 + 0.1*sin(f*26.0 + ang*3.0)), shell*0.86);
    vec3 light = vec3(0.86, 0.88, 0.92);
    float glint = smoothstep(0.5, 0.78, fbm(q*1.4 - w*1.6 - t*0.1));
    col = mix(col, light, clamp(glint*(0.15 + 0.7*v), 0.0, 1.0)*smoothstep(0.3, 0.6, f));
    col += light * v * 0.45 * pow(max(0.0, 1.0 - r/(R*0.62)), 2.0);
    col = mix(col, vec3(0.98), pow(1.0 - z, 3.0));
    col += pow(max(0.0, 1.0 - length(uv - vec2(-0.2, 0.25) - m*0.1)/0.32), 3.0)*0.6;
    float glow = exp(-max(r - R, 0.0)*(18.0 - 6.0*v)) * (0.10 + 0.16*v) * (1.0 - inside) * smoothstep(1.0, 0.82, r);
    vec3 gc = light;
    gl_FragColor = vec4(inside*col + glow*gc, clamp(inside + glow, 0.0, 1.0));
  }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = (k) => gl.getUniformLocation(pr, k);
  const moods = { idle: 0.1, listening: 0.5, thinking: 1.2, speaking: 0.7 };
  let raf = 0, t = 3, e = 0.1, v = 0, tap = 0, last = performance.now(), mx = 0, my = 0, tx = 0, ty = 0;
  const move = (ev) => { const b = canvas.getBoundingClientRect(); tx = Math.max(-1, Math.min(1, (ev.clientX - b.left - b.width / 2) / 400)); ty = Math.max(-1, Math.min(1, -(ev.clientY - b.top - b.height / 2) / 400)); };
  window.addEventListener('pointermove', move);
  canvas.addEventListener('pointerdown', () => { tap = 1; });
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05); last = now;
    const target = moods[canvas.dataset.mood] || 0.1;
    const voice = Math.max(Number(canvas.dataset.level) || 0, tap);
    tap *= Math.exp(-4 * dt);
    e += (target - e) * Math.min(1, dt * 4);
    v += (voice - v) * Math.min(1, dt * (voice > v ? 22 : 9));
    t += dt * (0.6 + 1.5 * e + 1.2 * v); mx += (tx - mx) * dt * 4; my += (ty - my) * dt * 4;
    const px = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 1.5));
    if (px && canvas.width !== px) { canvas.width = px; canvas.height = px; }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U('res'), canvas.width, canvas.height); gl.uniform1f(U('t'), t); gl.uniform1f(U('e'), e); gl.uniform1f(U('v'), v);
    gl.uniform2f(U('m'), mx, my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  raf = requestAnimationFrame(frame);
  return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
}
