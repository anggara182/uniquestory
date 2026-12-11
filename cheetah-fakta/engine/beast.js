// beast.js · a cheetah (and lion / hyena / impala) built from flat polygons for silk.js inks.
// Local units: x forward (right), y down, origin on the ground under the body centre. Everything is a pure function of the pose.
import { mulberry, lerp } from './silk.js';

const TAU = Math.PI * 2;
const V = (a, b) => [a[0] + b[0], a[1] + b[1]];
const rot = (p, r) => [p[0] * Math.cos(r) - p[1] * Math.sin(r), p[0] * Math.sin(r) + p[1] * Math.cos(r)];
const dirA = a => [Math.sin(a), Math.cos(a)];           // leg angle: 0 = straight down, + = forward

// add a closed polygon with positive winding, so that a union of many polygons fills without holes (nonzero rule)
export function addPoly(path, pts) {
  let A = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; A += p[0] * q[1] - q[0] * p[1]; }
  const P = A < 0 ? pts.slice().reverse() : pts;
  P.forEach((p, i) => i ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1])); path.closePath();
}
export const ell = (c, rx, ry, r = 0, n = 22) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU; return V(c, rot([Math.cos(a) * rx, Math.sin(a) * ry], r)); });
// tapered limb polygon through points with widths
export function limb(pts, ws) {
  const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const n = [-ty, tx], w = ws[i] / 2;
    L.push([pts[i][0] + n[0] * w, pts[i][1] + n[1] * w]); R.push([pts[i][0] - n[0] * w, pts[i][1] - n[1] * w]);
  }
  return L.concat(R.reverse());
}
const lerpPose = (a, b, t) => {
  if (t <= 0) return a; if (t >= 1) return b;
  const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => lerp(v, b[k][i], t)) : lerp(a[k], b[k], t); return o;
};

// ---------- poses ----------
function gallop(phi) {
  const c = Math.cos(TAU * phi), s = Math.sin(TAU * phi), f = -c, bob = -14 * s;
  const fl = p => { const cc = Math.cos(TAU * p), th = .8 * cc + .12, lo = th - (.25 + 1.1 * Math.max(0, Math.sin(TAU * p + .9))); return [th, lo, Math.min(1.6, Math.max(.6, lo + 1.1))]; };
  const hl = p => { const cc = Math.cos(TAU * p), th = -.8 * cc - .05, lo = th + (.35 + .9 * Math.max(0, Math.sin(TAU * p + 2.4))); return [th, lo, Math.min(1.6, Math.max(.6, lo + 1.0))]; };
  return {
    H: [-150 + 22 * f, -176 + bob + 6 * f], S: [150 - 22 * f, -186 + bob], arch: -30 * f - 6,
    fn: fl(phi), ff: fl(phi + .07), hn: hl(phi), hf: hl(phi + .07),
    head: [118, -32 + 6 * s], hr: .12, ta: [Math.PI - .12 + .16 * s, -.07],
  };
}
const STAND = { H: [-150, -180], S: [150, -190], arch: -6, fn: [.06, .02, 1.25], ff: [-.06, -.08, 1.25], hn: [.42, -.32, 1.25], hf: [.3, -.42, 1.2], head: [112, -62], hr: .05, ta: [Math.PI - .5, -.1] };
const LIE = { H: [-150, -78], S: [150, -100], arch: -4, fn: [1.25, 1.55, 1.55], ff: [1.15, 1.5, 1.5], hn: [1.1, -1.45, 1.35], hf: [1.0, -1.5, 1.3], head: [108, -108], hr: -.05, ta: [Math.PI - .32, .04] };

// pose = { phi, gait (0 stand → 1 gallop), lie (0..1), bank (rad), tailUp, headDy, mouth 0..1 }
export function rig(o) {
  let p = lerpPose(STAND, gallop(o.phi || 0), o.gait ?? 1);
  p = lerpPose(p, LIE, o.lie || 0);
  p = { ...p, ta: [p.ta[0] - (o.tailUp || 0), p.ta[1]], head: [p.head[0], p.head[1] + (o.headDy || 0)] };
  return p;
}

// ---------- body builder ----------
// returns Path2D parts in local units + anchor points
export function beast(o, kind = 'cheetah') {
  const P = rig(o), B = { cheetah: 1, lion: 1.18, hyena: 1.08 }[kind] || 1;
  const H = P.H, S = kind === 'hyena' ? V(P.S, [0, -26]) : P.S, M = [(H[0] + S[0]) / 2, (H[1] + S[1]) / 2 + P.arch];
  const q = u => [lerp(lerp(H[0], M[0], u), lerp(M[0], S[0], u), u), lerp(lerp(H[1], M[1], u), lerp(M[1], S[1], u), u)];
  const tg = u => { const a = q(Math.max(0, u - .01)), b = q(Math.min(1, u + .01)); const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const nd = u => { const t = tg(u); return [-t[1], t[0]]; };
  const depT = [[0, 62], [.25, 46], [.5, 50], [.75, 84], [1, 80]].map(([u, d]) => [u, d * (kind === 'lion' ? 1.25 : kind === 'hyena' ? 1.15 : 1)]);
  const dep = u => { for (let i = 1; i < depT.length; i++) if (u <= depT[i][0]) { const [u0, d0] = depT[i - 1], [u1, d1] = depT[i]; return lerp(d0, d1, (u - u0) / (u1 - u0)); } return 80; };
  const top = u => 40 + 8 * Math.sin(Math.PI * u);
  const at = (u, v) => { const p = q(u), n = nd(u), d = -top(u) + v * (top(u) + dep(u)); return [p[0] + n[0] * d, p[1] + n[1] * d]; };
  const body = new Path2D(), far = new Path2D(), belly = new Path2D(), spots = new Path2D(), dark = new Path2D(), eyeG = new Path2D();
  // torso with rounded rump and chest
  const T = [];
  for (let i = 0; i <= 18; i++) T.push(at(i / 18, 0));
  const cS = at(1, .5), rS = (top(1) + dep(1)) / 2;
  for (let i = 1; i < 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI; const t = tg(1), n = nd(1); T.push([cS[0] + (t[0] * Math.cos(a) - 0) * rS * .6 + n[0] * Math.sin(a) * rS, cS[1] + t[1] * Math.cos(a) * rS * .6 + n[1] * Math.sin(a) * rS]); }
  for (let i = 18; i >= 0; i--) T.push(at(i / 18, 1));
  const cH = at(0, .5), rH = (top(0) + dep(0)) / 2;
  for (let i = 1; i < 10; i++) { const a = Math.PI / 2 + i / 10 * Math.PI; const t = tg(0), n = nd(0); T.push([cH[0] + t[0] * Math.cos(a) * rH * .8 + n[0] * Math.sin(a) * rH, cH[1] + t[1] * Math.cos(a) * rH * .8 + n[1] * Math.sin(a) * rH]); }
  addPoly(body, T);
  // belly (light ink)
  const Bl = []; for (let i = 3; i <= 16; i++) Bl.push(at(i / 18, .62)); for (let i = 16; i >= 3; i--) Bl.push(at(i / 18, 1.02));
  // legs
  const legPts = (root, a, L) => { const k = V(root, dirA(a[0]).map(v => v * L[0])), an = V(k, dirA(a[1]).map(v => v * L[1])), toe = V(an, dirA(a[2]).map(v => v * L[2])); return [root, k, an, toe]; };
  const FL = [85, 78, 30].map(v => v * (kind === 'lion' ? 1.05 : 1)), HL = [95, 82, 32];
  const fRoot = V(S, [0, 30]), hRoot = V(H, [5, 22]);
  const legs = { fn: legPts(fRoot, P.fn, FL), ff: legPts(V(fRoot, [-8, -4]), P.ff, FL), hn: legPts(hRoot, P.hn, HL), hf: legPts(V(hRoot, [-8, -4]), P.hf, HL) };
  const fW = [48, 26, 18, 15].map(v => v * B), hW = [70, 34, 18, 15].map(v => v * B);
  const legPoly = (path, pts, W) => { addPoly(path, limb(pts, W)); addPoly(path, ell(pts[1], W[1] / 2, W[1] / 2, 0, 14)); addPoly(path, ell(pts[2], W[2] / 2, W[2] / 2, 0, 12)); addPoly(path, ell(V(pts[3], [0, -3]), 13 * B, 8 * B, 0, 14)); };
  legPoly(far, legs.ff, fW); legPoly(far, legs.hf, hW);
  legPoly(body, legs.fn, fW); legPoly(body, legs.hn, hW);
  // neck + head
  const hd = V(S, P.head), hr = P.hr, R = p => V(hd, rot(p, hr));
  const hs = kind === 'lion' ? 1.3 : kind === 'hyena' ? 1.25 : 1;
  addPoly(body, [V(S, [-34, -40]), R([-30 * hs, -26 * hs]), R([-2, 30 * hs]), V(S, [44, 58])]);
  addPoly(body, ell(hd, 50 * hs, 38 * hs, hr));
  addPoly(body, ell(R([38 * hs, 10 * hs]), 30 * hs, 22 * hs, hr));
  addPoly(body, [R([-34 * hs, -22 * hs]), R([-26 * hs, -50 * hs]), R([-8 * hs, -32 * hs])]);   // ear
  // tail
  const tl = kind === 'hyena' ? 5 : 8, tseg = kind === 'lion' ? 34 : 30, tp = [V(H, [-40, -22])];
  for (let i = 0; i < tl; i++) { const a = P.ta[0] + P.ta[1] * i * (i * .35 + 1); tp.push(V(tp[i], [Math.cos(a) * tseg, Math.sin(a) * tseg])); }
  const tw = tp.map((_, i) => lerp(22, 12, i / tl) * (kind === 'lion' ? .7 : 1));
  const tailPath = new Path2D(); addPoly(tailPath, limb(tp, tw)); addPoly(tailPath, ell(tp[tl], tw[tl] / 2 + 1, tw[tl] / 2 + 1, 0, 12));
  body.addPath(tailPath);
  // markings
  if (kind === 'cheetah' || kind === 'hyena') {
    const r = mulberry(kind === 'cheetah' ? 11 : 5), NU = kind === 'cheetah' ? 17 : 8, NV = kind === 'cheetah' ? 5 : 3, sc = kind === 'cheetah' ? 1 : 1.6;
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const u = (i + .2 + r() * .6 + (j % 2) * .5) / (NU + .5), v = .07 + (j + .2 + r() * .6) / NV * .6, rr = (3.6 + r() * 2.4) * sc; addPoly(spots, ell(at(u, v), rr, rr * (.8 + r() * .3), r() * 3, 10)); }
    for (const k of ['fn', 'hn', 'ff', 'hf']) { const L = legs[k]; for (let i = 0; i < 9; i++) { const sgi = i < 6 ? 0 : 1, t = .15 + r() * .7, p = [lerp(L[sgi][0], L[sgi + 1][0], t) + (r() - .5) * 14, lerp(L[sgi][1], L[sgi + 1][1], t)]; addPoly(spots, ell(p, 3.8 * sc, 3.4 * sc, 0, 9)); } }
    for (let i = 0; i < 7; i++) { const t = r(), p = [lerp(S[0] - 10, hd[0] - 20, t) + (r() - .5) * 20, lerp(S[1] - 20, hd[1], t) + (r() - .5) * 20]; addPoly(spots, ell(p, 4.5, 4, 0, 9)); }
    if (kind === 'cheetah') {
      for (let i = 0; i < 6; i++) { const p = R([-30 + r() * 40, -22 + r() * 18]); addPoly(spots, ell(p, 2.6, 2.4, 0, 8)); }
      for (let i = 1; i < tl * .6; i++) addPoly(spots, ell(V(tp[i], [(r() - .5) * 6, (r() - .5) * 6]), 5, 4.5, 0, 9));
      for (let i = Math.ceil(tl * .6); i <= tl; i++) { const a = tp[i], b = tp[Math.min(tl, i + 1)] || a, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, n = [-dy / l, dx / l], w = tw[i] / 2 + 2; addPoly(spots, [V(a, [n[0] * w - dx / l * 6, n[1] * w - dy / l * 6]), V(a, [n[0] * w + dx / l * 6, n[1] * w + dy / l * 6]), V(a, [-n[0] * w + dx / l * 6, -n[1] * w + dy / l * 6]), V(a, [-n[0] * w - dx / l * 6, -n[1] * w - dy / l * 6])]); }
      addPoly(spots, ell(tp[tl], tw[tl] / 2 + 2, tw[tl] / 2 + 2, 0, 12));
    }
  }
  // face: eye, nose, mouth, tear line
  addPoly(dark, ell(R([18 * hs, -9 * hs]), 9 * hs, 5.5 * hs, hr - .2, 14));
  addPoly(eyeG, ell(R([20 * hs, -10 * hs]), 2.2, 2.2, 0, 8));
  addPoly(dark, [R([60 * hs, -4 * hs]), R([70 * hs, 0]), R([66 * hs, 8 * hs]), R([56 * hs, 6 * hs])]);
  const m = o.mouth || 0;
  if (m > .02) addPoly(dark, [R([34 * hs, 24 * hs]), R([62 * hs, 17 * hs]), R([56 * hs, (19 + 22 * m) * hs]), R([36 * hs, (26 + 8 * m) * hs])]);
  else addPoly(dark, limb([R([40 * hs, 25 * hs]), R([52 * hs, 22 * hs]), R([60 * hs, 18 * hs])], [3, 3.5, 3]));
  const tearPts = [R([22, -6]), R([26, 4]), R([32, 13]), R([38, 20]), R([42, 25])];
  const tear = new Path2D(); if (kind === 'cheetah') addPoly(tear, limb(tearPts, [5.5, 5.5, 5, 4.5, 4]));
  const bellyP = new Path2D(); addPoly(bellyP, Bl);
  if (kind !== 'cheetah') addPoly(bellyP, []);
  // lion mane
  const mane = new Path2D();
  if (kind === 'lion') { const c = R([-14, 0]); const pts = []; for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, rr = (i % 2 ? 70 : 78) * 1.05; pts.push(V(c, [Math.cos(a) * rr * .9, Math.sin(a) * rr])); } addPoly(mane, pts); addPoly(mane, ell(V(tp[tl], [-4, 0]), 16, 12, 0, 12)); }
  return {
    body, far, belly: bellyP, spots, dark, eyeG, tear, tearPts, mane,
    anchors: { head: hd, eye: R([18, -9]), muzzle: R([40, 12]), mouth: R([48, 22]), chest: at(.85, .55), spine: [at(0, 0), at(.5, -.05), at(1, 0)], spineFn: u => at(u, -.02), back: at(.5, 0), hip: H, shoulder: S, pawF: legs.fn[3], pawH: legs.hn[3], tail: tp[Math.floor(tl * .7)], tailPts: tp, ear: R([-26, -46]) },
  };
}
