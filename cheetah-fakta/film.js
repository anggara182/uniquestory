// film.js · "Cheetah: cepat itu nggak cukup" — a vertical silkscreen-poster film. render(t) is a pure function of t.
import { makeTextures, paperSheet, ink, inkFinish, wipeRegion, wipeFront, squeegee, bandSteps, polyPath, circlePath, ringPath, rectPath, ridgeLine, hash, lerp, clamp, mix, mulberry } from './engine/silk.js';
import { beast, addPoly, ell, limb } from './engine/beast.js';

const W = 1080, H = 1920, PAPER = '#F3EAD3', STRIP = '#F8EFD9';
const PAL = {
  noon:  { sky1: '#F6E3B0', sky2: '#EFB466', far: '#7E6E9A', mid: '#A27C3E', near: '#2A221D', accent: '#D8452B', lit: '#F0B44C' },
  dusk:  { sky1: '#F5C08A', sky2: '#D2617A', far: '#5A4677', mid: '#7E4A3E', near: '#21162A', accent: '#F6C343', lit: '#EC9A4C' },
  night: { sky1: '#4C5C93', sky2: '#26305A', far: '#1D2546', mid: '#3A426E', near: '#0F1426', accent: '#F2C14E', lit: '#D2A160' },
};
const OFF = 0.3;                         // VO starts 0.3 s into the film
export const DUR = 59.9;
const GROUND = 1180, K = 1.7, X0 = 470;  // cheetah: ground line, scale, body centre x

let WORDS = [], CUES = [];
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const ramp = (t, a, b) => clamp((t - a) / (b - a));
// film time of the n-th (0-based) word starting with `w`
export function wt(w, n = 0) { const hits = WORDS.filter(x => x.w.toLowerCase().replace(/[^a-z0-9-]/g, '').startsWith(w.toLowerCase())); if (!hits[n]) throw new Error('wt: no word ' + w + ' #' + n); return +(hits[n].t0 + OFF).toFixed(3); }

// ---------- time map (filled in setup from the VO) ----------
let TM;
function timeMap() {
  const T = {
    cheetah: wt('cheetah'), bensin: wt('tanpa'), dia: wt('dia'), tembus: wt('tembus'), kilo: wt('kilometer'), jam: wt('jam'),
    rahasia: wt('rahasianya'), balap: wt('mobil'), tulang: wt('tulang'), per: wt('per', 1), satu: wt('satu'), tujuh: wt('tujuh'),
    hidung: wt('hidung'), paru: wt('paru'), jantung: wt('jantung'), turbo: wt('turbo'), kuku: wt('kukunya'), pul: wt('pul'),
    ekor: wt('ekornya'), setir: wt('setir'), belok: wt('belok'), garis: wt('garis'), diduga: wt('diduga'), kacamata: wt('kacamata'),
    tapi: wt('tapi'), larinya: wt('larinya'), jarang: wt('jarang'), meter: wt('meter', 1), habis: wt('habis'), dan: wt('dan'),
    dirampas: wt('dirampas'), singa: wt('singa'), hyena: wt('hyena'), kesel: wt('kesel'), oh: wt('oh'), mengaum: wt('mengaum'),
    dia2: wt('dia', 1), cicit: wt('mencicit'), burung: wt('burung'), alam: wt('alam'), tujuh2: wt('tujuh', 1), ekor2: wt('ekor.'.slice(0, 4), 1),
    jadi: wt('jadi'), belum: wt('belum'),
  };
  T.s1 = T.dia - .2; T.s2 = T.rahasia - .1; T.s3 = T.tapi - .15; T.s4 = T.oh - .15; T.s5 = T.alam - .15; T.s6 = T.jadi - .1;
  T.lieA = T.habis - .2; T.lieB = T.habis + .5; T.upA = T.alam + .1; T.upB = T.alam + .8;
  return T;
}

// ---------- integrals: world scroll and gallop phase ----------
const keysAt = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])); return keys[keys.length - 1][1]; };
let SCROLL, PHASE, SK, PK;
const STEP = 1 / 240;
function integrate() {
  SK = [[0, 1500], [TM.s2, 1500], [TM.s2 + .8, 160], [TM.kuku - .5, 160], [TM.kuku - .1, 0], [TM.s3, 0], [TM.s3 + .7, 1150], [TM.meter, 1150], [TM.meter + .7, 0], [99, 0]];
  PK = [[0, 2.6], [TM.s2, 2.6], [TM.s2 + .8, .55], [TM.s3, .55], [TM.s3 + .7, 2.4], [TM.meter, 2.4], [TM.meter + .9, .3], [99, .3]];
  const n = Math.ceil(DUR / STEP) + 2; SCROLL = new Float64Array(n); PHASE = new Float64Array(n);
  for (let i = 1; i < n; i++) { const t = (i - .5) * STEP; SCROLL[i] = SCROLL[i - 1] + keysAt(SK, t) * STEP; PHASE[i] = PHASE[i - 1] + keysAt(PK, t) * STEP; }
}
const sample = (A, t) => { const x = clamp(t, 0, DUR) / STEP, i = Math.floor(x); return lerp(A[i], A[Math.min(A.length - 1, i + 1)], x - i); };
const scrollAt = t => sample(SCROLL, t);
const tq = t => Math.floor(t * 12) / 12;            // characters move on twos

// ---------- the cheetah's pose at t ----------
function poseAt(t) {
  const q = tq(t);
  let phi = sample(PHASE, q);
  // freeze-frame at full extension for "satu langkah, tujuh meter"
  const fz0 = TM.satu - .35, fz1 = TM.hidung - .1, target = Math.round(sample(PHASE, fz0));
  const wf = ease(ramp(q, fz0, fz0 + .25)) * (1 - ease(ramp(q, fz1, fz1 + .3)));
  phi = lerp(phi, target, wf);
  const lie = ease(ramp(q, TM.lieA, TM.lieB)) * (1 - ease(ramp(q, TM.upA, TM.upB)));
  const show = ease(ramp(q, TM.kuku - .5, TM.kuku - .1)) * (1 - ease(ramp(q, TM.s3 + .1, TM.s3 + .5)));
  const gait = (1 - ease(ramp(q, TM.meter + .3, TM.lieA + .1))) * (1 - show);
  const bank = -.12 * Math.sin(Math.PI * ramp(q, TM.belok - .1, TM.belok + 1.1));
  const tailUp = .7 * Math.sin(Math.PI * ramp(q, TM.belok - .2, TM.belok + 1.2)) + (q > TM.ekor && q < TM.belok - .2 ? .25 * Math.sin((q - TM.ekor) * 6) : 0);
  const pant = q > TM.habis && q < TM.oh ? .35 + .3 * Math.abs(Math.sin(q * 7)) : 0;
  const roar = q > TM.mengaum && q < TM.mengaum + .7 ? .8 : 0;
  const chirp = q > TM.cicit && q < TM.cicit + 1.3 ? .35 * Math.abs(Math.sin((q - TM.cicit) * 14)) : 0;
  const breathe = lie > .5 ? 1 + .02 * Math.sin(q * 7) : 1;
  return { phi, gait, lie, bank, tailUp, mouth: Math.max(pant, roar, chirp), breathe, headDy: lie > .5 ? -6 : 0 };
}
// cheetah world transform
let AT = 0;   // time used by anchor()
function cheetahXform() { return { x: cheetahX(AT), y: GROUND, k: K }; }
// stable anchors (world coordinates) for camera targets, from a neutral pose
function anchor(name, pose) {
  const b = beast({ ...pose, phi: Math.round(pose.phi) + .25 }), a = b.anchors[name], X = cheetahXform();
  return [X.x + a[0] * X.k, X.y + a[1] * X.k];
}

// ---------- camera ----------
function camAt(t) {
  AT = t; const P = poseAt(t);
  const head = anchor('head', P), chest = anchor('chest', P), paw = anchor('pawF', { ...P, gait: 0 }), tail = anchor('tail', { ...P, gait: 0 });
  const C = [W / 2, H / 2];
  const keys = [
    [0, C, 1], [TM.s2, C, 1], [TM.s2 + 1.0, [W / 2, 960], 1.22], [TM.tulang, [W / 2, 900], 1.32], [TM.satu - .4, [W / 2, 1000], 1.04],
    [TM.hidung - .2, [chest[0] + 40, chest[1] - 40], 1.85], [TM.kuku - .2, [paw[0] - 60, paw[1] - 20], 2.4], [TM.ekor - .2, [tail[0] + 120, tail[1] - 60], 1.5],
    [TM.garis - .2, [head[0] - 10, head[1] + 20], 2.6], [TM.s3, C, 1], [TM.s4, [head[0] - 40, head[1] + 40], 2.1], [TM.s5, C, 1], [99, C, 1],
  ];
  // each move eases over 0.8 s (0.5 s for the pull-backs), then holds
  let f = keys[0][1], z = keys[0][2];
  for (let i = 1; i < keys.length; i++) {
    const [tk, fk, zk] = keys[i]; const d = zk < z ? .55 : .8;
    if (t < tk) break;
    const u = ease(ramp(t, tk, tk + d));
    f = [lerp(f[0], fk[0], u), lerp(f[1], fk[1], u)]; z = Math.exp(lerp(Math.log(z), Math.log(zk), u));
  }
  return { f, z };
}
const applyCam = (ctx, cam) => { ctx.translate(W / 2, H / 2); ctx.scale(cam.z, cam.z); ctx.translate(-cam.f[0], -cam.f[1]); };

// ---------- palette over time (re-ink sweeps) ----------
const SWEEP = .45;
function palName(t) { return t < TM.s3 ? 'noon' : t < TM.s4 ? 'dusk' : 'night'; }

// ---------- world (art coordinates) ----------
const REG = { sky2: [1, -1], far: [2, -1], mid: [-1, 2], near: [1, 1], lit: [-2, 1], accent: [2, 2], sky1: [0, 0] };
function acacia(cx, base, s) {
  const p = new Path2D();
  addPoly(p, [[cx - 6 * s, base], [cx - 3 * s, base - 70 * s], [cx - 30 * s, base - 105 * s], [cx - 24 * s, base - 110 * s], [cx, base - 82 * s], [cx + 22 * s, base - 112 * s], [cx + 30 * s, base - 106 * s], [cx + 5 * s, base - 70 * s], [cx + 7 * s, base]]);
  const r = mulberry(Math.floor(cx * 7 + s * 100));
  for (let i = 0; i < 6; i++) addPoly(p, ell([cx + (i - 2.5) * 22 * s, base - 118 * s - r() * 10 * s], 34 * s, 13 * s, 0, 14));
  addPoly(p, ell([cx, base - 124 * s], 95 * s, 14 * s, 0, 18));
  return p;
}
function tuft(x, y, s) { const p = new Path2D(); addPoly(p, [[x - 14 * s, y], [x - 10 * s, y - 26 * s], [x - 4 * s, y - 6 * s], [x, y - 34 * s], [x + 4 * s, y - 6 * s], [x + 11 * s, y - 24 * s], [x + 14 * s, y]]); return p; }

function drawWorld(ctx, t, pal, T, opt = {}) {
  const sc = opt.still ? 0 : scrollAt(t), night = pal === PAL.night;
  const L = -900, R = 2000;                       // art width covered (camera can see past the poster edge when panning to the tail)
  // sky
  ink(ctx, { path: rectPath(L, -200, R - L, 1200) }, { color: pal.sky1 });
  ink(ctx, { path: bandSteps(L, R - L, -200, 520, 6) }, { color: pal.sky2, reg: REG.sky2 });
  // sun (day) or moon (paper, night) with rings
  const sunP = [800, 520];
  if (night) {
    const st = new Path2D(); const r = mulberry(3); for (let i = 0; i < 70; i++) addPoly(st, ell([L + r() * (R - L), -150 + r() * 700], 2 + r() * 2, 2 + r() * 2, 0, 6));
    ink(ctx, { path: st }, { color: PAPER });
    ink(ctx, { path: circlePath(sunP[0], sunP[1] - 120, 70) }, { color: PAPER });
  } else {
    ink(ctx, { path: ringPath(sunP[0], sunP[1], 150, 164) }, { color: pal.accent, reg: REG.accent, alpha: .9 });
    ink(ctx, { path: ringPath(sunP[0], sunP[1], 186, 194) }, { color: pal.accent, reg: REG.accent, alpha: .9 });
    ink(ctx, { path: circlePath(sunP[0], sunP[1], 122) }, { color: pal.accent, reg: REG.accent });
  }
  // far hills + acacias (parallax .12)
  const fx = -sc * .12, hills = new Path2D(), pts = [];
  for (let x = L; x <= R; x += 20) { const u = (x - fx) / 260; pts.push([x, 735 - 40 * Math.sin(u * 1.3) - 22 * Math.sin(u * 3.1 + 1) - 12 * hash(Math.floor(u * 4))]); }
  pts.push([R, 900], [L, 900]); addPoly(hills, pts);
  const trees = new Path2D(), period = 520, i0 = Math.floor((L - fx) / period) - 1, i1 = Math.ceil((R - fx) / period) + 1;
  for (let i = i0; i <= i1; i++) { if (hash(i * 3.3) < .3) continue; trees.addPath(acacia(fx + i * period + hash(i) * 200, 790, .9 + hash(i * 1.7) * .6)); }
  hills.addPath(trees);
  ink(ctx, { path: hills }, { color: pal.far, reg: REG.far });
  // plain (mid) with a stepped horizon band
  ink(ctx, { path: rectPath(L, 790, R - L, 1400) }, { color: pal.mid, reg: REG.mid });
  ink(ctx, { path: bandSteps(L, R - L, 790, 880, 4) }, { color: pal.far, reg: REG.far });
  // mid tufts (parallax .45) and near tufts / stones (parallax 1)
  const mt = new Path2D(), mx = -sc * .45;
  for (let i = Math.floor((L - mx) / 90) - 1; i <= Math.ceil((R - mx) / 90) + 1; i++) mt.addPath(tuft(mx + i * 90 + hash(i * 9.1) * 60, 905 + hash(i * 4.4) * 90, .55 + hash(i) * .3));
  const nt = new Path2D(), nx = -sc;
  for (let i = Math.floor((L - nx) / 150) - 1; i <= Math.ceil((R - nx) / 150) + 1; i++) {
    const y = GROUND + 10 + hash(i * 2.1) * 260; nt.addPath(tuft(nx + i * 150 + hash(i * 5.3) * 90, y, .9 + hash(i * 7.7) * .9));
    if (hash(i * 1.9) > .6) addPoly(nt, ell([nx + i * 150 + 60, GROUND + 40 + hash(i * 3.1) * 200], 18, 9, 0, 12));
  }
  mt.addPath(nt);
  ink(ctx, { path: mt }, { color: pal.near, reg: REG.near });
  // hook: the toll road and a motorbike
  if (opt.road) drawRoad(ctx, t, pal, sc);
  // the impala (prey), the cheetah, the thieves
  if (!opt.still) drawPrey(ctx, t, pal);
  drawCheetah(ctx, t, pal, opt);
  if (!opt.still) drawThieves(ctx, t, pal);
  if (!opt.still && t > TM.burung - .4 && t < TM.s5 + .6) drawBirds(ctx, t, pal);
}

function drawRoad(ctx, t, pal, sc) {
  const y0 = GROUND + 18, y1 = GROUND + 112;
  ink(ctx, { path: rectPath(-900, y0, 2900, y1 - y0) }, { color: pal.far, reg: REG.far });
  const d = new Path2D(), off = -(sc * 1.25 % 220);
  for (let x = -900 + off; x < 2000; x += 220) d.rect(x, (y0 + y1) / 2 - 7, 110, 14);
  d.rect(-900, y0 + 6, 2900, 5);
  ink(ctx, { path: d }, { color: PAPER });
  // TOL sign passing by
  const sx = 1300 - ((t * 900) % 2600);
  const sign = new Path2D(); sign.rect(sx - 6, y0 - 230, 12, 230); sign.rect(sx - 70, y0 - 300, 140, 80);
  ink(ctx, { path: sign }, { color: pal.near, reg: REG.near });
  ink(ctx, { paint: (c, col) => { c.fillStyle = col; c.font = '900 64px BigShoulders'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TOL', sx, y0 - 258); } }, { color: pal.sky1 });
  // the motorbike: rides steadily, the cheetah overtakes it
  const bx = 640 + 10 * Math.sin(t * 9), by = y1 - 16, bob = 3 * Math.sin(tq(t) * 40);
  ctx.save(); ctx.translate(bx, by); ctx.scale(.82, .82); ctx.translate(-bx, -by);
  const bk = new Path2D();
  addPoly(bk, [[bx - 120, by - 70 + bob], [bx + 80, by - 82 + bob], [bx + 120, by - 50 + bob], [bx + 40, by - 40 + bob], [bx - 90, by - 38 + bob]]);
  addPoly(bk, [[bx + 70, by - 80 + bob], [bx + 92, by - 140 + bob], [bx + 108, by - 136 + bob], [bx + 96, by - 70 + bob]]);
  // rider (leaning, scared)
  addPoly(bk, limb([[bx - 40, by - 80 + bob], [bx - 20, by - 160 + bob], [bx + 20, by - 200 + bob]], [60, 56, 44]));
  addPoly(bk, ell([bx + 30, by - 230 + bob], 34, 32, 0, 16));
  addPoly(bk, limb([[bx, by - 170 + bob], [bx + 60, by - 150 + bob], [bx + 92, by - 140 + bob]], [20, 18, 14]));
  addPoly(bk, limb([[bx - 30, by - 82 + bob], [bx + 20, by - 60 + bob], [bx + 30, by - 20 + bob]], [26, 22, 18]));
  const wheels = new Path2D(); wheels.addPath(ringPath(bx - 95, by, 26, 42)); wheels.addPath(ringPath(bx + 95, by, 26, 42));
  bk.addPath(wheels);
  ink(ctx, { path: bk }, { color: pal.near, reg: REG.near });
  ink(ctx, { path: polyPath([[bx + 40, by - 244 + bob], [bx + 66, by - 236 + bob], [bx + 64, by - 222 + bob], [bx + 40, by - 226 + bob]]) }, { color: pal.sky1 });   // visor
  ink(ctx, { path: circlePath(bx + 122, by - 60 + bob, 10) }, { color: PAPER });
  ctx.restore();
}

function cheetahX(t) {
  // hook: enters from the left and overtakes the motorbike; later centred
  if (t < TM.s1) { const u = ease(ramp(t, TM.cheetah - .9, TM.cheetah + 1.0)); return lerp(-560, X0 + 140, u); }
  const lie = ease(ramp(t, TM.lieA, TM.lieB)) * (1 - ease(ramp(t, TM.upA, TM.upB)));
  return X0 - 150 * lie;
}
function drawCheetah(ctx, t, pal, opt) {
  const P = opt.pose || poseAt(t), b = beast(P), x = opt.still ? X0 : cheetahX(t);
  ctx.save(); ctx.translate(x, GROUND); ctx.rotate(P.bank); ctx.scale(K * (P.breathe || 1), K / (P.breathe || 1) ** .5);
  ink(ctx, { path: ell([0, 2], 230 - 80 * P.gait * Math.abs(Math.sin(Math.PI * 2 * P.phi)), 14, 0, 20).reduce((p, q, i) => (i ? p.lineTo(...q) : p.moveTo(...q), p), new Path2D()) }, { color: pal.near, alpha: .35 });
  ink(ctx, { path: b.far }, { color: pal.mid === PAL.night.mid ? mix(pal.lit, pal.near, .45) : mix(pal.lit, pal.near, .35), reg: [.6, .6] });
  ink(ctx, { path: b.body }, { color: pal.lit, reg: [-.6, .5], trap: 1 });
  ink(ctx, { path: b.belly }, { color: pal.sky1 === PAL.night.sky1 ? mix(pal.lit, PAPER, .45) : PAL.noon.sky1 });
  ctx.save(); ctx.clip(b.body); ink(ctx, { path: b.spots }, { color: pal.near, reg: [.5, 0] }); ctx.restore();
  // tear line: drawn down from the eye on "garis hitam" (and from then on)
  const tg = opt.still ? 1 : ramp(t, TM.garis, TM.garis + .7);
  if (tg >= 1) ink(ctx, { path: b.tear }, { color: pal.near });
  else if (tg > 0) { const a = b.anchors.eye; ctx.save(); const cl = new Path2D(); cl.rect(a[0] - 30, a[1] - 20, 80, 10 + 50 * tg); ctx.clip(cl); ink(ctx, { path: b.tear }, { color: pal.near }); ctx.restore(); }
  ink(ctx, { path: b.dark }, { color: pal.near });
  ink(ctx, { path: b.eyeG }, { color: PAPER });
  if (!opt.still) drawCheetahGags(ctx, t, pal, b);
  ctx.restore();
}
// things printed on the cheetah itself (local units)
function drawCheetahGags(ctx, t, pal, b) {
  const A = b.anchors;
  // racing number roundel on the flank
  const rn = ramp(t, TM.balap + .15, TM.balap + .35);
  if (rn > 0 && t < TM.hidung - .2) {
    const c = [A.back[0] - 30, A.back[1] + 52], cl = wipeRegion([c[0] - 50, c[1] - 50, 100, 100], 'right', rn, 4, 10);
    ink(ctx, { path: circlePath(c[0], c[1], 40) }, { color: PAPER, clip: cl });
    ink(ctx, { paint: (g, col) => { g.fillStyle = col; g.font = '900 60px BigShoulders'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', c[0], c[1] + 3); } }, { color: pal.near, clip: cl });
  }
  // spine = spring: accent line along the back, waving with the gallop
  const sp = ramp(t, TM.tulang + .1, TM.tulang + .8);
  if (sp > 0 && t < TM.satu + .2) {
    const pts = []; for (let i = 0; i <= 20; i++) pts.push(A.spineFn(i / 20 * sp).map((v, j) => v + (j ? 6 : 0)));
    if (pts.length > 1) { const p = new Path2D(); addPoly(p, limb(pts, pts.map(() => 9))); ink(ctx, { path: p }, { color: pal.accent, reg: [1, 1] }); }
    // zig-zag spring marks
    const zz = new Path2D(); for (let i = 1; i < 6 && i / 6 < sp; i++) { const p = A.spineFn(i / 6); addPoly(zz, [[p[0] - 8, p[1] - 22], [p[0] + 8, p[1] - 30], [p[0] + 12, p[1] - 24], [p[0] - 4, p[1] - 16]]); }
    ink(ctx, { path: zz }, { color: pal.accent });
  }
  // organs: nose, lungs, heart (accent), on their words
  if (t > TM.hidung && t < TM.kuku) {
    const nose = A.muzzle; if (t > TM.hidung) ink(ctx, { path: ringPath(nose[0] + 22, nose[1] - 8, 16, 22) }, { color: pal.accent });
    const ch = A.chest;
    if (t > TM.paru) { const p = new Path2D(); addPoly(p, ell([ch[0] - 36, ch[1] - 18], 26, 34, .2, 16)); addPoly(p, ell([ch[0] - 2, ch[1] - 20], 22, 32, -.2, 16)); ink(ctx, { path: p }, { color: pal.accent, reg: [1, 1] }); ink(ctx, { path: p }, { color: PAPER, alpha: .25 }); }
    if (t > TM.jantung) { const s = 1 + .15 * Math.max(0, Math.sin((t - TM.jantung) * 14)), c = [ch[0] - 18, ch[1] + 22], p = new Path2D(); addPoly(p, [[c[0], c[1] + 22 * s], [c[0] - 22 * s, c[1]], [c[0] - 20 * s, c[1] - 14 * s], [c[0] - 8 * s, c[1] - 18 * s], [c[0], c[1] - 8 * s], [c[0] + 8 * s, c[1] - 18 * s], [c[0] + 20 * s, c[1] - 14 * s], [c[0] + 22 * s, c[1]]]); ink(ctx, { path: p }, { color: pal.accent }); }
  }
  // claws: hooked claws on the front paws during the close-up
  if (t > TM.kuku - .3 && t < TM.ekor) {
    const cl = new Path2D();
    for (const pw of [A.pawF, A.pawH]) for (let i = 0; i < 3; i++) { const x = pw[0] + 6 + i * 6, y = pw[1] + 2; addPoly(cl, [[x, y - 4], [x + 9, y + 2], [x + 6, y + 10], [x + 3, y + 3]]); }
    ink(ctx, { path: cl }, { color: pal.near });
  }
  // sunglasses: drop onto the face on "kacamata", snap into register
  const sg = ramp(t, TM.kacamata, TM.kacamata + .18);
  if (sg > 0 && t < TM.s3 + .1) {
    const e = A.eye, dy = (1 - sg) * -60, p = new Path2D();
    addPoly(p, ell([e[0] + 2, e[1] + dy + 2], 19, 12, .05, 16)); addPoly(p, ell([e[0] + 40, e[1] + dy + 2], 13, 11, .05, 16));
    addPoly(p, [[e[0] + 18, e[1] + dy - 3], [e[0] + 30, e[1] + dy - 3], [e[0] + 30, e[1] + dy + 1], [e[0] + 18, e[1] + dy + 1]]);
    addPoly(p, [[e[0] - 16, e[1] + dy - 4], [e[0] - 46, e[1] + dy - 8], [e[0] - 46, e[1] + dy - 4], [e[0] - 16, e[1] + dy]]);
    ink(ctx, { path: p }, { color: pal.near, reg: sg < 1 ? [3, -2] : [0, 0] });
    ink(ctx, { path: polyPath([[e[0] - 8, e[1] + dy - 2], [e[0] - 2, e[1] + dy - 7], [e[0] + 2, e[1] + dy - 5], [e[0] - 4, e[1] + dy + 1]]) }, { color: PAPER });
  }
}

function drawPrey(ctx, t, pal) {
  if (t < TM.habis - .1 || t > TM.s5 + .2) return;
  const drag = ease(ramp(t, TM.hyena + .25, TM.kesel - .05));
  const x = 900 + drag * 700, y = GROUND + 4, p = new Path2D(), s = 1.25;
  addPoly(p, ell([x, y - 34 * s], 78 * s, 30 * s, -.05, 20));
  addPoly(p, limb([[x + 60 * s, y - 40 * s], [x + 100 * s, y - 60 * s], [x + 120 * s, y - 50 * s]], [22 * s, 18 * s, 16 * s]));
  addPoly(p, ell([x + 128 * s, y - 50 * s], 22 * s, 13 * s, .2, 14));
  addPoly(p, limb([[x + 120 * s, y - 62 * s], [x + 112 * s, y - 100 * s], [x + 126 * s, y - 130 * s]], [6, 5, 4]));
  addPoly(p, limb([[x + 128 * s, y - 62 * s], [x + 132 * s, y - 100 * s], [x + 148 * s, y - 126 * s]], [6, 5, 4]));
  for (const [a, b] of [[-40, .9], [-20, 1.2], [30, 1.0], [50, 1.3]]) addPoly(p, limb([[x + a * s, y - 20 * s], [x + a * s + Math.sin(b) * 70 * s, y - 20 * s - Math.cos(b) * 10 * s]], [9, 6]));
  // the appearance: one pull, left to right
  const cl = wipeRegion([x - 120, y - 200, 340, 220], 'right', ramp(t, TM.habis - .1, TM.habis + .25), 9, 20);
  ink(ctx, { path: p }, { color: pal.sky2, reg: [1, 1], clip: cl });
}

function drawThieves(ctx, t, pal) {
  if (t < TM.dirampas - .3 || t > TM.s5 + .2) return;
  // loose planes: slide in with paper gaps, snap into register on their word
  const lu = ease(ramp(t, TM.dirampas - .3, TM.singa)), hu = ease(ramp(t, TM.singa, TM.hyena));
  const out = ease(ramp(t, TM.hyena + .25, TM.kesel - .05)) * 700;
  const lx = lerp(1500, 1000, lu) + out, hx = lerp(-500, 1280, hu) + out;
  const loose = (t0, k) => t < t0 ? [6 * k, -5 * k] : [0, 0];
  if (hu > 0) {
    ctx.save(); ctx.translate(hx, GROUND); ctx.scale(1.25, 1.25);
    const h = beast({ phi: tq(t) * 2.2, gait: t < TM.hyena ? 1 : .2 }, 'hyena');
    ink(ctx, { path: h.body }, { color: pal.far, reg: loose(TM.hyena, 1) }); ctx.save(); ctx.clip(h.body); ink(ctx, { path: h.spots }, { color: pal.near }); ctx.restore(); ink(ctx, { path: h.dark }, { color: pal.near });
    ctx.restore();
  }
  if (lu > 0) {
    ctx.save(); ctx.translate(lx, GROUND); ctx.scale(-1.35, 1.35);
    const l = beast({ phi: tq(t) * 2, gait: t < TM.singa ? 1 : .15 }, 'lion');
    ink(ctx, { path: l.mane }, { color: pal.near, reg: loose(TM.singa, 1) }); ink(ctx, { path: l.body }, { color: pal.far, reg: loose(TM.singa, 1.5) }); ink(ctx, { path: l.dark }, { color: pal.near });
    ctx.restore();
  }
}

function drawBirds(ctx, t, pal) {
  const p = new Path2D(), b0 = [880, 640];
  addPoly(p, limb([[700, 690], [860, 655], [1100, 640]], [10, 8, 6]));
  for (let i = 0; i < 2; i++) { const x = b0[0] + i * 90, y = b0[1] + 8 - i * 6, hop = i === 0 && t > TM.burung ? -6 * Math.abs(Math.sin((t - TM.burung) * 10)) : 0;
    addPoly(p, ell([x, y - 20 + hop], 20, 15, -.2, 16)); addPoly(p, ell([x + 16, y - 36 + hop], 10, 10, 0, 12)); addPoly(p, [[x + 24, y - 40 + hop], [x + 38, y - 36 + hop], [x + 24, y - 32 + hop]]); addPoly(p, [[x - 18, y - 22 + hop], [x - 40, y - 34 + hop], [x - 36, y - 20 + hop]]); }
  const cl = wipeRegion([680, 560, 440, 160], 'right', ramp(t, TM.burung - .4, TM.burung - .1), 5, 20);
  ink(ctx, { path: p }, { color: pal.near, clip: cl });
}

// ---------- screen-space print layers: header, stamps, info band, subtitles ----------
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const pickInk = (bg, list) => list.slice().sort((a, b) => contrast(b, bg) - contrast(a, bg))[0];

function headerFor(t) {
  const H_ = [[0.15, 'KAMU vs CHEETAH'], [TM.s1 + .2, 'TERCEPAT DI DARAT'], [TM.s2 + .3, 'SPEC SHEET: CHEETAH'], [TM.s3 + .25, 'TAPI TUNGGU…'], [TM.habis, 'HABIS TENAGA'], [TM.s4 + .3, 'PLOT TWIST'], [TM.s5 + .25, 'TINGGAL SEDIKIT'], [TM.s6, null]];
  let cur = null; for (const h of H_) if (t >= h[0]) cur = h; return cur;
}
let TEXTLOG = [];
function txt(id, text, x0, y0, x1, y1, extra = {}) { TEXTLOG.push({ id, text, x0, y0, x1, y1, ...extra }); }

function drawHeader(ctx, t, pal) {
  const h = headerFor(t); if (!h || !h[1]) return;
  const p = ramp(t, h[0], h[0] + .35), col = pickInk(pal.sky2, [pal.near, PAPER, pal.sky1]);
  ctx.save(); ctx.font = '900 118px BigShoulders'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  let fs = 118; while (ctx.measureText(h[1]).width > 960 && fs > 60) { fs -= 4; ctx.font = `900 ${fs}px BigShoulders`; }
  const cl = wipeRegion([40, 120, 1000, 180], 'right', p, 17, 30);
  ink(ctx, { paint: (g, c) => { g.font = ctx.font; g.textAlign = 'center'; g.letterSpacing = '6px'; g.fillStyle = c; g.fillText(h[1], W / 2, 270); } }, { color: col, clip: cl, reg: [2, -1] });
  ctx.restore();
  if (p >= 1) txt('h' + h[0], h[1], 60, 160, 1020, 290);
}

function stamp(ctx, t, t0, text, x, y, rot, size, color, t1 = 1e9, id, fill) {
  if (t < t0 || t > t1) return;
  const k = t < t0 + .08 ? 1.25 - ramp(t, t0, t0 + .08) * .25 : 1;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.font = `900 ${size}px BigShoulders`; const w = ctx.measureText(text).width + size * .5, h = size * 1.05;
  const box = new Path2D(); box.rect(-w / 2, -h / 2, w, h); const inner = new Path2D(); inner.rect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16);
  if (fill) ink(ctx, { path: box }, { color, reg: [2, 1] }); else ink(ctx, { path: box, knock: inner }, { color, reg: [2, 1] });
  ink(ctx, { paint: (g, c) => { g.font = `900 ${size}px BigShoulders`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(text, 0, size * .05); } }, { color: fill || color, reg: fill ? [-1, 1] : [2, 1] });
  ctx.restore();
  txt(id || 's' + t0, text, x - w / 2, y - h / 2, x + w / 2, y + h / 2);
}
function tag(ctx, t, t0, text, x, y, toX, toY, pal, t1 = 1e9) {
  if (t < t0 || t > t1) return;
  const p = ramp(t, t0, t0 + .2);
  ctx.save(); ctx.font = '600 34px Outfit'; ctx.letterSpacing = '4px';
  const w = ctx.measureText(text).width + 40, h = 56;
  const lead = new Path2D(); addPoly(lead, limb([[x, y + h / 2], [toX, toY]], [5, 5]));
  ink(ctx, { path: lead }, { color: pal.near, clip: wipeRegion([Math.min(x, toX) - 10, Math.min(y, toY) - 10, Math.abs(toX - x) + 20, Math.abs(toY - y) + 70], 'down', p, 3, 10) });
  const cl = wipeRegion([x - w / 2, y - 4, w, h + 8], 'right', p, 5, 10);
  ink(ctx, { path: rectPath(x - w / 2, y, w, h) }, { color: STRIP, clip: cl, reg: [1, 1] });
  ink(ctx, { paint: (g, c) => { g.font = '600 34px Outfit'; g.letterSpacing = '4px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(text, x, y + h / 2 + 1); } }, { color: pal.near, clip: cl });
  ctx.restore();
  txt('tag' + t0, text, x - w / 2, y, x + w / 2, y + h);
}

// info band: dark panel with the facts (the infographic), printed last
const BAND = [54, 1490, 972, 280];
function bandContent(t) {
  const L = [[.75, 'fuel'], [TM.dia + .8, 'speed'], [TM.s2 + .6, 'spec'], [TM.satu, 'stride'], [TM.hidung + .25, 'organs'], [TM.kuku, 'claws'], [TM.ekor, 'tail'], [TM.garis, 'tear'], [TM.larinya - .1, 'stamina'], [TM.dan, 'thieves'], [TM.s4 + .5, 'roar'], [TM.s5 + .3, 'pop'], [TM.s6, null]];
  let c = null; for (const x of L) if (t >= x[0]) c = x; return c;
}
function bandText(ctx, s, x, y, size, color, o = {}) {
  ink(ctx, { paint: (g, c) => { g.font = `${o.w || 900} ${size}px ${o.f || 'BigShoulders'}`; g.letterSpacing = (o.ls || 0) + 'px'; g.textAlign = o.al || 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = c; g.fillText(s, x, y); } }, { color, reg: o.reg || [0, 0], clip: o.clip });
}
function drawBand(ctx, t, pal) {
  const c = bandContent(t); if (!c || !c[1]) return;
  const [bx, by, bw, bh] = BAND, first = ramp(t, .75, 1.05);
  ink(ctx, { path: rectPath(bx, by, bw, bh) }, { color: pal.near, reg: [2, 1], clip: wipeRegion([bx, by, bw, bh], 'right', first, 23, 30) });
  if (first < 1) return;
  const p = ramp(t, c[0], c[0] + .3), cl = wipeRegion([bx, by, bw, bh], 'right', p, 31, 24), A = pal.accent, Pp = PAPER;
  const lab = (s, x, y, al = 'left', col = Pp, cl2 = cl) => bandText(ctx, s, x, y, 30, col, { f: 'Outfit', w: 600, ls: 5, al, clip: cl2 });
  const big = (s, x, y, size, col = A, al = 'left', cl2 = cl) => bandText(ctx, s, x, y, size, col, { al, clip: cl2, reg: [2, 2] });
  const X = bx + 48, Y = by + 70, txtAll = [];
  const item = (t0, f) => { if (t >= t0) f(wipeRegion([bx, by, bw, bh], 'right', ramp(t, t0, t0 + .25), Math.floor(t0 * 10), 20)); };
  switch (c[1]) {
    case 'fuel': {
      lab('BAHAN BAKAR CHEETAH', X, Y); if (t < TM.bensin) big('???', X, Y + 150, 130, Pp); else item(TM.bensin, k => big('0 LITER', X, Y + 150, 130, A, 'left', k)); const g = [bx + 760, by + 190];
      const arc = new Path2D(); arc.arc(g[0], g[1], 120, Math.PI, 0); arc.arc(g[0], g[1], 100, 0, Math.PI, true); arc.closePath();
      ink(ctx, { path: arc }, { color: Pp, clip: cl });
      ink(ctx, { path: polyPath([[g[0] - 6, g[1]], [g[0] + 6, g[1]], [g[0] - 104, g[1] - 24], [g[0] - 108, g[1] - 14]]) }, { color: A, clip: cl });
      lab('E', g[0] - 112, g[1] + 40, 'center'); lab('F', g[0] + 112, g[1] + 40, 'center');
      txtAll.push([t < TM.bensin ? 'BAHAN BAKAR CHEETAH ???' : 'BAHAN BAKAR CHEETAH 0 LITER', 1.6]); break;
    }
    case 'speed': {
      lab('KECEPATAN PUNCAK', X, Y);
      const v = Math.round(100 * ease(ramp(t, TM.tembus, TM.jam)));
      big(String(v).padStart(3, '0'), X, Y + 160, 170); lab('KM/JAM', X + 300, Y + 160, 'left');
      const g = [bx + 760, by + 200], sp = new Path2D();
      for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI, r0 = i % 3 ? 106 : 92; addPoly(sp, limb([[g[0] + Math.cos(a) * r0, g[1] + Math.sin(a) * r0], [g[0] + Math.cos(a) * 124, g[1] + Math.sin(a) * 124]], [5, 5])); }
      ink(ctx, { path: sp }, { color: Pp, clip: cl });
      const a = Math.PI + v / 120 * Math.PI; const nd = new Path2D(); addPoly(nd, limb([[g[0], g[1]], [g[0] + Math.cos(a) * 110, g[1] + Math.sin(a) * 110]], [12, 4])); addPoly(nd, ell(g, 12, 12, 0, 12));
      ink(ctx, { path: nd }, { color: A, clip: cl, reg: [1, 1] });
      txtAll.push(['KECEPATAN PUNCAK 100 KM/JAM', 2]); break;
    }
    case 'spec': {
      lab('SPESIFIKASI', X, Y);
      item(TM.balap - .1, k => { big('21–72', X, Y + 140, 110, A, 'left', k); lab('KG · BERAT', X, Y + 186, 'left', Pp, k); });
      item(TM.balap + .5, k => { big('±80', X + 470, Y + 140, 110, A, 'left', k); lab('CM · TINGGI BAHU', X + 470, Y + 186, 'left', Pp, k); });
      txtAll.push(['SPESIFIKASI 21–72 KG BERAT ±80 CM TINGGI BAHU', 2]); break;
    }
    case 'stride': {
      lab('SATU LANGKAH', X, Y); big('7 METER', X, Y + 150, 140);
      const r = new Path2D(); for (let i = 0; i < 7; i++) if (t > TM.satu + .15 + i * .09) r.rect(bx + 600 + i * 46, by + 150, 34, 22);
      ink(ctx, { path: r }, { color: Pp, clip: cl }); lab('≈ 1,5 MOBIL', bx + 600, by + 230, 'left');
      txtAll.push(['SATU LANGKAH 7 METER ≈ 1,5 MOBIL', 2]); break;
    }
    case 'organs': {
      lab('MESIN NAPAS', X, Y); const cols = [['HIDUNG', TM.hidung], ['PARU-PARU', TM.paru], ['JANTUNG', TM.jantung]];
      cols.forEach(([s, t0], i) => item(t0, k => { big('BESAR', X + i * 300, Y + 120, 80, A, 'left', k); lab(s, X + i * 300, Y + 166, 'left', Pp, k); }));
      txtAll.push(['MESIN NAPAS BESAR HIDUNG BESAR PARU-PARU BESAR JANTUNG', 2]); break;
    }
    case 'claws': {
      lab('KUKU', X, Y); big('SEMI-TARIK', X, Y + 120, 96);
      item(TM.pul, k => { lab('≈ PUL SEPATU BOLA', X, Y + 176, 'left', A, k); const b = new Path2D(), x = bx + 760, y = by + 150; addPoly(b, [[x - 110, y + 20], [x - 100, y - 50], [x - 40, y - 60], [x - 20, y - 20], [x + 90, y - 10], [x + 110, y + 20]]); for (let i = 0; i < 5; i++) b.rect(x - 96 + i * 46, y + 20, 18, 22); ink(ctx, { path: b }, { color: Pp, clip: k }); });
      txtAll.push(['KUKU SEMI-TARIK ≈ PUL SEPATU BOLA', 2]); break;
    }
    case 'tail': {
      lab('EKOR', X, Y); big('= SETIR', X, Y + 130, 120); lab('PENYEIMBANG SAAT BELOK', X, Y + 182);
      const g = [bx + 790, by + 145], r = ((t - TM.ekor) > 1.6 ? -.5 * Math.sin(Math.PI * ramp(t, TM.belok - .1, TM.belok + 1.1)) : 0), w = new Path2D();
      w.addPath(ringPath(g[0], g[1], 72, 92)); for (let i = 0; i < 3; i++) { const a = r + Math.PI / 2 + i * 2.094; addPoly(w, limb([[g[0], g[1]], [g[0] + Math.cos(a) * 80, g[1] + Math.sin(a) * 80]], [16, 12])); } addPoly(w, ell(g, 18, 18, 0, 12));
      ink(ctx, { path: w }, { color: A, clip: cl, reg: [1, 1] });
      txtAll.push(['EKOR = SETIR PENYEIMBANG SAAT BELOK', 2]); break;
    }
    case 'tear': {
      lab('GARIS AIR MATA', X, Y); big('ANTI-SILAU*', X, Y + 130, 120); item(TM.diduga, k => lab('*MASIH DIDUGA, BELUM PASTI', X, Y + 184, 'left', A, k));
      txtAll.push(['GARIS AIR MATA ANTI-SILAU* *MASIH DIDUGA, BELUM PASTI', 2]); break;
    }
    case 'stamina': {
      lab('STAMINA', X, Y); const lvl = 1 - ramp(t, TM.larinya, TM.meter + .2);
      const out = new Path2D(); out.rect(X, Y + 40, 480, 110); const inn = new Path2D(); inn.rect(X + 10, Y + 50, 460, 90);
      ink(ctx, { path: out, knock: inn }, { color: Pp, clip: cl }); ink(ctx, { path: rectPath(X + 490, Y + 75, 18, 40) }, { color: Pp, clip: cl });
      if (lvl > 0) ink(ctx, { path: rectPath(X + 18, Y + 58, 444 * lvl, 74) }, { color: A, clip: cl });
      const d = Math.round(300 * ease(ramp(t, TM.larinya, TM.meter + .2)));
      big(d + ' M', bx + bw - 48, Y + 140, 120, Pp, 'right'); lab('JARANG > 300 M', X, Y + 190, 'left', A);
      txtAll.push(['STAMINA JARANG > 300 M', 2]); break;
    }
    case 'thieves': {
      lab('MAKANAN DIRAMPAS', X, Y);
      item(TM.singa, k => big('SINGA', X, Y + 140, 120, A, 'left', k)); item(TM.hyena, k => big('HYENA', X + 430, Y + 140, 120, A, 'left', k));
      txtAll.push(['MAKANAN DIRAMPAS SINGA HYENA', 2]); break;
    }
    case 'roar': {
      lab('SUARA CHEETAH', X, Y);
      item(TM.mengaum, k => { big('MENGAUM', X, Y + 130, 100, Pp, 'left', k); });
      item(TM.mengaum + .5, k => { const x = new Path2D(); addPoly(x, limb([[X - 10, Y + 60], [X + 380, Y + 120]], [12, 12])); ink(ctx, { path: x }, { color: A, clip: k }); });
      item(TM.cicit, k => { big('MENCICIT ✓', X + 420, Y + 130, 100, A, 'left', k); lab('+ MENDENGKUR', X + 420, Y + 180, 'left', Pp, k); });
      txtAll.push(['SUARA CHEETAH MENGAUM MENCICIT ✓ + MENDENGKUR', 2]); break;
    }
    case 'pop': {
      lab('SISA DI ALAM LIAR', X, Y);
      const n = Math.round(7000 * ease(ramp(t, TM.alam + .3, TM.ekor2)) / 10) * 10;
      big('±' + n.toLocaleString('id-ID'), X, Y + 150, 150); lab('EKOR', X + 470, Y + 150);
      item(TM.ekor2 + .2, k => lab('STATUS: RENTAN (IUCN)', X, Y + 196, 'left', A, k));
      const ic = new Path2D(); for (let i = 0; i < 7; i++) if (t > TM.alam + .3 + i * .22) { const x = bx + 640 + (i % 4) * 80, y = by + 110 + Math.floor(i / 4) * 80; addPoly(ic, ell([x, y], 28, 14, 0, 14)); addPoly(ic, ell([x + 30, y - 12], 12, 10, 0, 10)); addPoly(ic, limb([[x - 26, y - 4], [x - 46, y - 20]], [6, 4])); }
      ink(ctx, { path: ic }, { color: Pp, clip: cl }); lab('1 = 1.000', bx + 640, by + 250, 'left', Pp);
      txtAll.push(['SISA DI ALAM LIAR ±7.000 EKOR STATUS: RENTAN (IUCN)', 2]); break;
    }
  }
  if (p >= 1) for (const [s] of txtAll) txt('band' + c[0], s, bx, by, bx + bw, by + bh);
}

function cueAt(t) { for (const c of CUES) if (t >= c.t0 && t < c.t1) return c; return null; }
function drawSubs(ctx, t, pal) {
  const c = cueAt(t); if (!c) return;
  ctx.save(); ctx.font = '700 50px Outfit';
  const words = c.text.split(' '), lines = []; let cur = '';
  for (const w of words) { const s = cur ? cur + ' ' + w : w; if (ctx.measureText(s).width > 880 && cur) { lines.push(cur); cur = w; } else cur = s; }
  lines.push(cur);
  const lh = 62, h = lines.length * lh + 34, w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 64, y = 1462 - h, x = W / 2 - w / 2;
  const p = ramp(t, c.t0, c.t0 + .12), cl = wipeRegion([x, y, w, h], 'right', p, Math.floor(c.t0 * 7), 14);
  ink(ctx, { path: rectPath(x, y, w, h) }, { color: STRIP, clip: cl, reg: [1, 1] });
  // the spoken word is printed in the accent ink
  ink(ctx, { paint: (g, col) => {
    g.font = '700 50px Outfit'; g.textBaseline = 'middle';
    let wi = 0;
    lines.forEach((l, li) => {
      let xx = W / 2 - g.measureText(l).width / 2; const yy = y + 17 + lh * li + lh / 2;
      for (const word of l.split(' ')) { const ww = WORDS[c.i0 + wi]; g.fillStyle = ww && t >= ww.t0 + OFF && t < ww.t1 + OFF + .15 ? (contrast(pal.accent, STRIP) > 3 ? pal.accent : '#B4321E') : col; g.fillText(word, xx, yy); xx += g.measureText(word + ' ').width; wi++; }
    });
  } }, { color: '#2A221D', clip: cl });
  ctx.restore();
  txt('sub' + c.t0, c.text, x, y, x + w, y + h, { t0: c.t0 });
}

// ---------- the ending: drying rack of three re-inked prints ----------
function drawEnding(ctx, t, T) {
  const u = ease(ramp(t, TM.s6, TM.s6 + 1.3));
  // wall + rack
  paperSheet(ctx, T, 0, 0, W, H);
  ink(ctx, { path: rectPath(0, 0, W, H) }, { color: '#CDBB98' });
  const pl = new Path2D(); for (let i = 0; i < 12; i++) pl.rect(0, i * 170 + 160, W, 4); ink(ctx, { path: pl }, { color: '#B39F7A' });
  ink(ctx, { path: rectPath(0, 610, W, 14) }, { color: '#5B4632' });
  const pw = 310, ph = 551, gap = 40, y0 = 650;
  const finalRects = [0, 1, 2].map(i => [W / 2 - pw * 1.5 - gap + i * (pw + gap), y0, pw, ph]);
  const pals = [PAL.noon, PAL.dusk, PAL.night];
  [0, 2, 1].forEach(i => {
    const fr = finalRects[i], full = [0, 0, W, H], r = i === 1 ? full.map((v, j) => lerp(v, fr[j], u)) : fr;
    if (i !== 1 && u < .6) return;
    const sway = i === 1 ? 0 : .012 * Math.sin((t - TM.s6) * 2.2 + i * 2) * (1 - ramp(t, TM.s6 + 3, TM.s6 + 5));
    ctx.save(); ctx.translate(r[0] + r[2] / 2, r[1]); ctx.rotate(sway); ctx.translate(-r[2] / 2, 0);
    ink(ctx, { path: rectPath(8, 10, r[2], r[3]) }, { color: '#000', alpha: .18 });
    ctx.save(); const clp = new Path2D(); clp.rect(0, 0, r[2], r[3]); ctx.clip(clp);
    paperSheet(ctx, T, 0, 0, r[2], r[3]);
    ctx.scale(r[2] / W, r[3] / H);
    const pose = { phi: 3.62, gait: 0, lie: 0, bank: 0, tailUp: 0, mouth: 0, breathe: 1, headDy: 0 };
    drawWorld(ctx, TM.s6, pals[i], T, { still: true, pose });
    inkFinish(ctx, T, 0, 0, W, H);
    ctx.restore();
    // wooden clip
    if (u > .9) { ink(ctx, { path: rectPath(r[2] / 2 - 16, -26, 32, 56) }, { color: '#8A6A44' }); ink(ctx, { path: rectPath(r[2] / 2 - 4, -26, 8, 56) }, { color: '#5B4632' }); }
    ctx.restore();
  });
  // final lines, printed on the wall
  const l1 = ramp(t, TM.s6 + .3, TM.s6 + .7), l2 = ramp(t, TM.belum, TM.belum + .4);
  bandText(ctx, 'YANG TERCEPAT…', W / 2, 400, 120, '#2A221D', { al: 'center', clip: wipeRegion([0, 280, W, 160], 'right', l1, 41, 30), reg: [2, -1] });
  bandText(ctx, 'BELUM TENTU', W / 2, 1400, 120, '#2A221D', { al: 'center', clip: wipeRegion([0, 1280, W, 160], 'right', l2, 43, 30), reg: [2, -1] });
  bandText(ctx, 'YANG MENANG.', W / 2, 1540, 140, PAL.noon.accent, { al: 'center', clip: wipeRegion([0, 1410, W, 170], 'right', ramp(t, TM.belum + .35, TM.belum + .75), 47, 30), reg: [2, 2] });
  if (l1 >= 1) txt('end1', 'YANG TERCEPAT…', 100, 290, 980, 420);
  if (ramp(t, TM.belum + .35, TM.belum + .75) >= 1) txt('end2', 'BELUM TENTU YANG MENANG.', 100, 1290, 980, 1560);
  return u;
}

// ---------- the frame ----------
let CTX, TEX, EV = [];
export function setup(canvas, data) {
  WORDS = data.words; CUES = data.cues.map(c => ({ ...c }));
  let wi = 0; for (const c of CUES) { c.i0 = wi; wi += c.text.split(' ').length; }
  TM = timeMap(); integrate();
  canvas.width = W; canvas.height = H; CTX = canvas.getContext('2d'); TEX = makeTextures(PAPER, 7);
  // sound events for the mixer
  const E = (t, type, extra = {}) => EV.push({ t: +t.toFixed(3), type, ...extra });
  E(0, 'pull', { d: .7 }); E(0.15, 'pull', { d: .35 }); E(TM.cheetah - .6, 'whoosh', { d: 1.2 }); E(TM.cheetah + .3, 'pass'); E(.75, 'pull', { d: .3 }); E(TM.bensin, 'stamp', { v: .8 });
  E(TM.s1 - .15, 'tree'); E(TM.s1 + .2, 'pull', { d: .35 }); E(TM.dia + .8, 'pull', { d: .3 }); E(TM.tembus, 'rev', { d: TM.jam - TM.tembus + .3 }); E(TM.jam + .2, 'ding');
  E(TM.s2, 'whoosh', { d: .8 }); E(TM.s2 + .3, 'pull', { d: .35 }); E(TM.balap + .15, 'stamp'); E(TM.balap - .1, 'tick'); E(TM.balap + .5, 'tick');
  E(TM.tulang + .1, 'spring'); E(TM.satu, 'pull', { d: .3 }); for (let i = 0; i < 7; i++) E(TM.satu + .15 + i * .09, 'tick', { v: .5 });
  E(TM.hidung, 'tick'); E(TM.paru, 'tick'); E(TM.jantung, 'heart'); E(TM.turbo, 'turbo'); E(TM.turbo + .05, 'stamp');
  E(TM.kuku, 'pull', { d: .3 }); E(TM.kuku + .1, 'scratch'); E(TM.pul, 'tick'); E(TM.ekor, 'pull', { d: .3 }); E(TM.belok - .1, 'skid', { d: 1.1 });
  E(TM.garis, 'pencil', { d: .7 }); E(TM.diduga, 'tick'); E(TM.kacamata, 'whoosh', { d: .2 }); E(TM.kacamata + .18, 'snap');
  E(TM.s3 - .05, 'reink', { d: SWEEP }); E(TM.larinya - .1, 'pull', { d: .3 }); E(TM.meter + .2, 'down');
  E(TM.habis - .1, 'pull', { d: .35 }); E(TM.habis, 'pant', { d: TM.oh - TM.habis - .2 }); E(TM.dan, 'pull', { d: .3 });
  E(TM.singa, 'snap'); E(TM.singa - .1, 'growl', { d: 1.2 }); E(TM.hyena, 'snap'); E(TM.hyena - .05, 'cackle', { d: .9 }); E(TM.kesel, 'stamp', { v: 1.3 });
  E(TM.s4 - .05, 'reink', { d: SWEEP }); E(TM.mengaum - .05, 'stamp'); E(TM.mengaum + .5, 'scratch'); E(TM.cicit, 'chirp', { n: 4 }); E(TM.burung - .4, 'pull', { d: .3 }); E(TM.burung + .1, 'chirp', { n: 2, v: .6 });
  E(TM.s5, 'whoosh', { d: .6 }); E(TM.s5 + .3, 'pull', { d: .3 }); for (let i = 0; i < 7; i++) E(TM.alam + .3 + i * .22, 'tick', { v: .6 }); E(TM.ekor2 + .2, 'clack');
  E(TM.s6, 'lift', { d: 1.3 }); E(TM.s6 + .3, 'pull', { d: .4 }); E(TM.s6 + 1.25, 'clip'); E(TM.belum, 'pull', { d: .4 }); E(TM.belum + .35, 'pull', { d: .4 }); E(TM.belum + .75, 'stamp', { v: 1.2 });
  EV.sort((a, b) => a.t - b.t);
  return { dur: DUR, ev: EV, tm: TM };
}

function scene(ctx, t, pal, opt) {
  ctx.save(); applyCam(ctx, camAt(t)); drawWorld(ctx, t, pal, TEX, opt);
  ctx.restore();
  // tags and stamps: anchored to the world, printed at screen size
  const cam = camAt(t); AT = t; const w2s = p => [(p[0] - cam.f[0]) * cam.z + W / 2, (p[1] - cam.f[1]) * cam.z + H / 2];
  const P = poseAt(t), hd = w2s(anchor('head', P)), ch = w2s(anchor('chest', P)), sp = w2s(anchor('back', P)), pw = w2s(anchor('pawF', { ...P, gait: 0 })), tl = w2s(anchor('tail', { ...P, gait: 0 }));
  const cx = v => clamp(v, 170, W - 170);
  tag(ctx, t, TM.tulang + .5, 'PER', cx(sp[0] - 60), sp[1] - 190, sp[0] - 40, sp[1] - 30, pal, TM.satu);
  tag(ctx, t, TM.kuku + .5, 'NYENGKRAM', cx(pw[0] - 160), pw[1] - 260, pw[0], pw[1] - 30, pal, TM.ekor - .2);
  tag(ctx, t, TM.setir, 'SETIR', cx(tl[0] + 60), tl[1] - 220, tl[0], tl[1] - 20, pal, TM.garis - .3);
  tag(ctx, t, TM.diduga, '*DIDUGA', cx(hd[0] - 220), hd[1] - 300, hd[0] - 60, hd[1] - 40, pal, TM.s3 - .1);
  stamp(ctx, t, TM.turbo + .05, 'TURBO!', cx(ch[0] - 140), clamp(ch[1] - 260, 380, 1100), -.18, 90, pal.accent, TM.kuku + .6);
  stamp(ctx, t, TM.mengaum - .05, 'ROAR?', cx(hd[0] + 40), hd[1] - 280, .12, 90, pal.accent, TM.cicit - .1);
  if (t > TM.mengaum + .5 && t < TM.cicit - .1) { const x = new Path2D(), c = [cx(hd[0] + 40), hd[1] - 280]; addPoly(x, limb([[c[0] - 110, c[1] - 50], [c[0] + 110, c[1] + 50]], [14, 14])); addPoly(x, limb([[c[0] - 110, c[1] + 50], [c[0] + 110, c[1] - 50]], [14, 14])); ink(ctx, { path: x }, { color: PAPER }); }
  stamp(ctx, t, TM.cicit, 'CUIT! CUIT!', cx(hd[0] + 20), hd[1] - 280, -.1, 80, pal.accent, TM.s5);
  if (t > TM.habis + .3 && t < TM.dirampas) { stamp(ctx, t, TM.habis + .3, 'HAH… HAH…', cx(hd[0] + 60), hd[1] - 230, -.08, 80, pal.near, TM.dirampas, 'pant', PAPER); }
  stamp(ctx, t, TM.kesel, 'KESEL NGGAK?', W / 2, 700, -.08, 120, pal.accent, TM.oh + .6, 'kesel', pal.near);
}

export function render(t) {
  const ctx = CTX; TEXTLOG = [];
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (t >= TM.s6) { drawEnding(ctx, t, TEX); inkFinish(ctx, TEX, 0, 0, W, H); return; }
  paperSheet(ctx, TEX, 0, 0, W, H);
  const name = palName(t), pal = PAL[name];
  const road = t < TM.s1;
  // opening: the first pull prints the whole poster
  const open = ramp(t, 0, .7);
  if (open < 1) { ctx.save(); ctx.clip(wipeRegion([0, 0, W, H], 'down', open, 2, 60)); }
  scene(ctx, t, pal, { road });
  // tree wipe from the road poster into the savanna (a foreground acacia trucks past)
  if (t >= TM.s1 - .2 && t < TM.s1 + .2) {
    const u = ramp(t, TM.s1 - .2, TM.s1 + .2), tx = lerp(W + 500, -500, u);
    ctx.save(); const cl = new Path2D(); cl.rect(tx, 0, W + 600, H); ctx.clip(cl); paperSheet(ctx, TEX, 0, 0, W, H); scene(ctx, t, pal, { road: false }); ctx.restore();
    ctx.save(); ctx.translate(tx, 0); const tr = new Path2D(); addPoly(tr, [[-170, H], [-120, 900], [-300, 520], [-250, 500], [-40, 760], [60, 420], [120, 440], [40, 900], [140, H]]); addPoly(tr, ell([-300, 470], 420, 120, -.1, 24)); addPoly(tr, ell([140, 380], 380, 110, .1, 24));
    ink(ctx, { path: tr }, { color: pal.near }); ctx.restore();
  }
  // re-ink sweeps (noon → dusk, dusk → night): the next palette printed behind a horizontal blade
  for (const [ts, from] of [[TM.s3 - .05, 'noon'], [TM.s4 - .05, 'dusk']]) {
    if (t >= ts - 1e-6 && t < ts + SWEEP) {
      const u = ramp(t, ts, ts + SWEEP);
      // draw the old palette below the blade
      ctx.save(); const cl = new Path2D(); cl.rect(0, wipeFront([0, 0, W, H], 'down', u, 40), W, H); ctx.clip(cl); paperSheet(ctx, TEX, 0, 0, W, H); scene(ctx, t, PAL[from], { road: false }); ctx.restore();
    }
  }
  drawHeader(ctx, t, pal);
  drawBand(ctx, t, pal);
  if (open < 1) ctx.restore();
  inkFinish(ctx, TEX, 0, 0, W, H);
  // squeegees on top of the finish (they are objects above the paper)
  if (open < 1) { const y = wipeFront([0, 0, W, H], 'down', open, 60); squeegee(ctx, [-40, y + 30], [W + 40, y + 30], [0, 1], { beads: [{ t0: 0, t1: .35, color: PAL.noon.sky2 }, { t0: .35, t1: .7, color: PAL.noon.lit }, { t0: .7, t1: 1, color: PAL.noon.accent }], roll: t * 8, handle: .25, scale: 1.6, bead: 30 }); }
  for (const [ts, to] of [[TM.s3 - .05, 'dusk'], [TM.s4 - .05, 'night']]) if (t >= ts && t < ts + SWEEP) { const y = wipeFront([0, 0, W, H], 'down', ramp(t, ts, ts + SWEEP), 40); squeegee(ctx, [-40, y + 20], [W + 40, y + 20], [0, 1], { beads: [{ t0: 0, t1: .5, color: PAL[to].sky2 }, { t0: .5, t1: 1, color: PAL[to].lit }], roll: t * 8, handle: .2, scale: 1.5, bead: 28 }); }
  drawSubs(ctx, t, pal);
}
export function texts(t) { render(t); return TEXTLOG; }
