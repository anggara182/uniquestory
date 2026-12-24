// ink/kit.js — the v4 "ink" renderer: 3D sets that read like a hand-inked, hand-painted cartoon.
//  - every mesh uses ink(): Lambert light + a second render target with view normal / object id / depth
//  - one post pass draws the ink lines from that buffer, a second one does depth of field + grade
//  - characters are flat cards painted on a canvas (ink/cast.js), stepped on twos
// Deterministic: everything is a function of the frame time; no Math.random, no state kept between frames.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export { THREE, mergeGeometries };

export const INK = '#1b1418';
export const rnd = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
export const seg = (t, a, b) => clamp((t - a) / (b - a));
/** pop-in 0 → 1 with a small overshoot, starting at t0 */
export const pop = (t, t0, d = 0.35) => { const x = clamp((t - t0) / d); if (x <= 0) return 0; const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

// ---------- materials ---------------------------------------------------------------------------
let ids = 1;
const HEAD = 'layout(location = 1) out highp vec4 gInfo;\nuniform float uId;\n';
/** Lambert material that also writes the ink buffer. id: edges are drawn between different ids; line = 0 → no ink. */
export function ink(color = '#fff', o = {}) {
  const { line = 1, map = null, basic = false, id = ids++, ...rest } = o;
  const m = new (basic ? THREE.MeshBasicMaterial : THREE.MeshLambertMaterial)({ color, map, ...rest });
  const u = { value: line ? (id % 97) + 1 : 0 };
  m.onBeforeCompile = (s) => {
    s.uniforms.uId = u;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vInkP;').replace('#include <project_vertex>', '#include <project_vertex>\nvInkP = mvPosition.xyz;');
    s.fragmentShader = HEAD + s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vInkP;')
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\nvec3 inkN = normalize(cross(dFdx(vInkP), dFdy(vInkP)));\ngInfo = vec4(inkN.xy, uId, -vInkP.z);');
  };
  m.customProgramCacheKey = () => 'ink' + (basic ? 'b' : 'l');
  return m;
}

// ---------- painted textures -----------------------------------------------------------------------
const texCache = new Map();
export function paint(key, w, h, fn, { repeat = null } = {}) {
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  texCache.set(key, t); return t;
}
export const shade = (hex, k) => { const c = new THREE.Color(hex); const h = {}; c.getHSL(h); c.setHSL(h.h, clamp(h.s * (k < 0 ? 1.08 : 1)), clamp(h.l * (1 + k))); return '#' + c.getHexString(); };
/** soft dark edge on all sides: the "painted" look of the reference */
export const edge = (g, w, h, a = 0.35, r = 0.16) => {
  for (const [x0, y0, x1, y1] of [[0, 0, w * r, 0], [w, 0, w * (1 - r), 0], [0, 0, 0, h * r], [0, h, 0, h * (1 - r * 1.6)]]) {
    const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, `rgba(30,12,8,${a})`); gr.addColorStop(1, 'rgba(30,12,8,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
};
export const planks = (col, n = 7, vertical = false, seed = 1) => paint(`pl${col}${n}${vertical}${seed}`, 256, 256, (g, w, h) => {
  if (vertical) { g.translate(w, 0); g.rotate(Math.PI / 2); }
  for (let i = 0; i < n; i++) { const y = i * h / n, hh = h / n; g.fillStyle = shade(col, (rnd(i * 3.1 + seed) - 0.5) * 0.22); g.fillRect(0, y, w, hh + 1);
    g.strokeStyle = shade(col, -0.22); g.lineWidth = 1.6; for (let k = 0; k < 3; k++) { g.beginPath(); const yy = y + hh * (0.25 + 0.25 * k); g.moveTo(rnd(i + k * 7) * w * 0.6, yy); g.bezierCurveTo(w * 0.4, yy + 3, w * 0.7, yy - 3, w * (0.6 + 0.4 * rnd(i * 2 + k)), yy); g.stroke(); }
    const gr = g.createLinearGradient(0, y, 0, y + hh); gr.addColorStop(0, 'rgba(255,240,200,.18)'); gr.addColorStop(0.3, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(20,8,4,.28)'); g.fillStyle = gr; g.fillRect(0, y, w, hh);
    g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.setTransform(1, 0, 0, 1, 0, 0); edge(g, w, h);
});
/** corrugated tin / clay roof: ribs run down the slope */
export const roofTex = (col, seed = 1) => paint(`rf${col}${seed}`, 256, 256, (g, w, h) => {
  g.fillStyle = col; g.fillRect(0, 0, w, h); const n = 14;
  for (let i = 0; i < n; i++) { const x = i * w / n, ww = w / n, gr = g.createLinearGradient(x, 0, x + ww, 0); gr.addColorStop(0, 'rgba(20,6,6,.42)'); gr.addColorStop(0.35, 'rgba(255,235,200,.22)'); gr.addColorStop(1, 'rgba(20,6,6,.12)'); g.fillStyle = gr; g.fillRect(x, 0, ww, h); }
  for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(70,25,10,${0.05 + 0.1 * rnd(i + seed)})`; g.beginPath(); g.ellipse(rnd(i * 5 + seed) * w, rnd(i * 9 + seed) * h, 10 + 30 * rnd(i), 14 + 40 * rnd(i * 2), 0, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(27,20,24,.75)'; g.lineWidth = 3; for (const y of [0.34, 0.68]) { g.beginPath(); g.moveTo(0, h * y); g.lineTo(w, h * y); g.stroke(); }
  edge(g, w, h, 0.3, 0.1);
});
export const blotch = (key, base, cols, n = 90, { size = 512, repeat = [1, 1], r = [8, 40], alpha = 0.35 } = {}) => paint(key, size, size, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { g.globalAlpha = alpha * (0.4 + 0.6 * rnd(i * 1.7)); g.fillStyle = cols[i % cols.length]; const rr = lerp(r[0], r[1], rnd(i * 2.3)), x = rnd(i * 5.1) * w, y = rnd(i * 7.7) * h;
    for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { g.beginPath(); g.ellipse(x + ox, y + oy, rr * 1.7, rr * 0.7, rnd(i) * 0.6 - 0.3, 0, 7); g.fill(); } } g.globalAlpha = 1;
}, { repeat });

// ---------- geometry helpers --------------------------------------------------------------------------
export const box = (w, h, d, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (ry) g.rotateY(ry); g.translate(x, y, z); return g; };
export const cyl = (r0, r1, h, x = 0, y = 0, z = 0, n = 8, rx = 0, rz = 0) => { const g = new THREE.CylinderGeometry(r0, r1, h, n); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g; };
/** merged mesh: parts = [[geometry, material], …] grouped by material */
export function build(parts, { cast = true, receive = true } = {}) {
  const by = new Map(); for (const [g, m] of parts) { if (!by.has(m)) by.set(m, []); by.get(m).push(g.index ? g.toNonIndexed() : g); }
  const grp = new THREE.Group(); for (const [m, gs] of by) { const mesh = new THREE.Mesh(mergeGeometries(gs), m); mesh.castShadow = cast; mesh.receiveShadow = receive; grp.add(mesh); } return grp;
}
/** many copies of a built group; mats = [Matrix4 | null …]. set(i, matrix) before commit */
export function many(group, n) {
  const out = new THREE.Group(), im = group.children.map((m) => { const q = new THREE.InstancedMesh(m.geometry, m.material, n); q.castShadow = m.castShadow; q.receiveShadow = m.receiveShadow; q.frustumCulled = false; out.add(q); return q; });
  out.put = (i, mat) => { for (const q of im) q.setMatrixAt(i, mat); }; out.commit = (k = n) => { for (const q of im) { q.count = k; q.instanceMatrix.needsUpdate = true; } }; return out;
}
const _o = new THREE.Object3D();
export const M = (x, y, z, ry = 0, s = 1, sy = s, rx = 0, rz = 0) => { _o.position.set(x, y, z); _o.rotation.set(rx, ry, rz); _o.scale.set(s, sy, s); _o.updateMatrix(); return _o.matrix.clone(); };

// ---------- frame: scene + ink + depth of field + grade -----------------------------------------------
export function makeFrame(W, H) {
  const r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  r.setPixelRatio(1); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NoToneMapping;
  const rt = new THREE.WebGLRenderTarget(W, H, { count: 2, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true });
  rt.textures[1].minFilter = rt.textures[1].magFilter = THREE.NearestFilter;
  const mk = (w, h) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false });
  const a = mk(W, H), q1 = mk(W >> 2, H >> 2), q2 = mk(W >> 2, H >> 2);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; qs.add(quad);
  const pass = (frag, un) => new THREE.ShaderMaterial({ uniforms: un, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'varying vec2 v;\n' + frag });
  const px = new THREE.Vector2(1 / W, 1 / H), U = { focus: { value: 6 }, range: { value: 5 }, maxC: { value: 1 }, lw: { value: 1.9 * W / 1080 }, sat: { value: 1.12 }, con: { value: 0.16 }, tint: { value: new THREE.Color('#ffffff') }, vig: { value: 0.22 }, ink: { value: new THREE.Color(INK) }, inkFar: { value: 60 } };
  // 1. ink lines
  const mInk = pass(`uniform sampler2D c, i; uniform vec2 px; uniform float lw, inkFar; uniform vec3 ink;
    float E(vec4 a, vec4 b){ if (a.z < .5 || b.z < .5) return 0.; float dz = abs(a.w - b.w) / min(a.w, b.w); float n = length(a.xy - b.xy);
      float e = smoothstep(.5, 1.1, n); if (abs(a.z - b.z) > .5) e = 1.; return max(e, smoothstep(.06, .14, dz)); }
    void main(){ vec4 o = texture2D(i, v); vec3 col = texture2D(c, v).rgb; float e = 0.;
      vec4 q; float near = o.w; for (int k = 0; k < 4; k++){ vec2 d = k==0?vec2(1,0):k==1?vec2(-1,0):k==2?vec2(0,1):vec2(0,-1); near = min(near, texture2D(i, v + d * px * lw * 1.6).w); }
      float w = lw * clamp(7. / near, .5, 1.55);
      for (int k = 0; k < 8; k++){ float an = float(k) * .7853982; vec2 d = vec2(cos(an), sin(an)); e += E(o, texture2D(i, v + d * px * w)) + .5 * E(o, texture2D(i, v + d * px * w * .5)); }
      e = clamp(e / 4., 0., 1.) * mix(1., .32, clamp(near / inkFar, 0., 1.));
      gl_FragColor = vec4(mix(col, ink * .5, e * .96), o.w); }`, { c: { value: rt.textures[0] }, i: { value: rt.textures[1] }, px: { value: px }, lw: U.lw, ink: U.ink, inkFar: U.inkFar });
  // 2. quarter-size blur, weighted by circle of confusion (sharp things never smear into the blur)
  const COC = 'uniform float focus, range, maxC; float coc(float d){ return maxC * smoothstep(0., 1., (abs(d - focus) - range * .35) / range); }\n';
  const mDown = pass(`uniform sampler2D c; uniform vec2 px; ${COC} void main(){ vec4 s = vec4(0.); for (int x = 0; x < 2; x++) for (int y = 0; y < 2; y++){ vec4 t = texture2D(c, v + (vec2(float(x), float(y)) * 2. - 1.) * px); float w = coc(t.a) + .002; s += vec4(t.rgb, 1.) * w; } gl_FragColor = s / 4.; }`, { c: { value: a.texture }, px: { value: px }, focus: U.focus, range: U.range, maxC: U.maxC });
  const mBlur = pass(`uniform sampler2D c; uniform vec2 d; void main(){ vec4 s = vec4(0.); float w = 0.; for (int k = -5; k <= 5; k++){ float g = exp(-float(k*k) / 11.); s += texture2D(c, v + d * float(k)) * g; w += g; } gl_FragColor = s / w; }`, { c: { value: null }, d: { value: new THREE.Vector2() } });
  // 3. composite + grade + a light FXAA
  const mOut = pass(`uniform sampler2D c, b; uniform vec2 px; uniform float sat, con, vig; uniform vec3 tint; ${COC}
    vec3 S(vec2 p){ return texture2D(c, p).rgb; } float L(vec3 x){ return dot(sqrt(max(x, 0.)), vec3(.299,.587,.114)); }
    void main(){ vec4 m = texture2D(c, v); vec3 nw = S(v + vec2(-1,-1)*px), ne = S(v + vec2(1,-1)*px), sw = S(v + vec2(-1,1)*px), se = S(v + vec2(1,1)*px);
      float lnw=L(nw), lne=L(ne), lsw=L(sw), lse=L(se), lm=L(m.rgb), mn=min(lm,min(min(lnw,lne),min(lsw,lse))), mx=max(lm,max(max(lnw,lne),max(lsw,lse)));
      vec2 dir = vec2(-((lnw+lne)-(lsw+lse)), (lnw+lsw)-(lne+lse)); float rc = 1./(min(abs(dir.x),abs(dir.y))+max((lnw+lne+lsw+lse)*.03125,.0078)); dir = clamp(dir*rc, -8., 8.)*px;
      vec3 A = .5*(S(v+dir*(1./3.-.5))+S(v+dir*(2./3.-.5))), B = A*.5+.25*(S(v-dir*.5)+S(v+dir*.5)); float lb=L(B); vec3 x = (lb<mn||lb>mx)?A:B;
      vec4 bl = texture2D(b, v); vec3 bc = bl.rgb / max(bl.a, 1e-4); float k = max(coc(m.a), smoothstep(.35, .9, bl.a) * step(m.a, focus + 1e3)); k = mix(coc(m.a), k, step(focus, m.a)) * step(.01, maxC);
      x = mix(x, bc, clamp(k * 1.3, 0., 1.)); x *= tint;
      x = pow(clamp(x, 0., 1.), vec3(1./2.2)); float g = dot(x, vec3(.299,.587,.114)); x = mix(vec3(g), x, sat); x = clamp(x, 0., 1.); x = mix(x, x*x*(3.-2.*x), con);
      vec2 q = (v - .5) * vec2(.8, 1.); x *= 1. - vig * smoothstep(.12, .5, dot(q, q)*1.4); gl_FragColor = vec4(x, 1.); }`, { c: { value: a.texture }, b: { value: q1.texture }, px: { value: px }, focus: U.focus, range: U.range, maxC: U.maxC, sat: U.sat, con: U.con, vig: U.vig, tint: U.tint });
  const draw = (mat, target) => { quad.material = mat; r.setRenderTarget(target); r.render(qs, qc); };
  return { r, U, render(scene, cam) {
    r.setRenderTarget(rt); r.clear(); r.render(scene, cam); draw(mInk, a);
    if (U.maxC.value > 0) { draw(mDown, q1); for (let n = 0; n < 1; n++) { mBlur.uniforms.c.value = q1.texture; mBlur.uniforms.d.value.set(4.4 / W, 0); draw(mBlur, q2); mBlur.uniforms.c.value = q2.texture; mBlur.uniforms.d.value.set(0, 4.4 / H); draw(mBlur, q1); } }
    draw(mOut, null);
  } };
}
