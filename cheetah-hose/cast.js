// cast.js — the rubber-hose cast: cheetah / lion / hyena (one rig, three kinds) and the talking props.
// Local coordinates: origin = ground between the feet, y down (negative = up). The cheetah is ~560 units tall at k = 1.
import * as T from './engine/toon.js';
import { P, pieEye, brow, mouth, glove, shoe, hose, ribbon, union } from './engine/parts.js';
import { clamp, lerp, hash, TAU } from '/core/lib.js';
const { shape, stroke, ell, arc, spline, quad, rr, rect, push, pop, translate, rotate, scale, S } = T;

export const C = {
  cream: '#FFF3D6', teal: '#2E8C86', tealD: '#1D625E', tealL: '#7CC2B4', red: '#D8432F', redD: '#9C2A1E',
  mustard: '#EDAE3C', orange: '#E8783A', tan: '#E6A64A', tanD: '#BF7C2C', spot: '#2B1A10', sky: '#F7E2AE', sky2: '#F2C979',
  grass: '#A7B54E', grassD: '#6F8A3B', earth: '#D9985A', earthD: '#A86A3A', road: '#6B5A55', roadL: '#8C7A72',
  mane: '#A9482A', maneD: '#7E321D', lion: '#DDA54A', hyena: '#C5AC7C', hyenaS: '#6A4A30', blue: '#3D7FB3', pink: '#EE9A8E',
  gold: '#F3C442', silver: '#C9CDD0', bronze: '#C98A4E', meat: '#B4522E', bone: '#FFF6E2',
};
const KIND = {
  cheetah: { body: C.tan, belly: C.cream, spots: C.spot, ear: 'round', tears: true, tail: 'ringed' },
  lion: { body: C.lion, belly: '#F6D9A0', spots: null, ear: 'lion', tears: false, tail: 'tuft', mane: true },
  hyena: { body: C.hyena, belly: '#E8D7B0', muzzle: '#6A4A30', spots: C.hyenaS, ear: 'big', tears: false, tail: 'bush', ridge: true },
};

function fillClip(pts, col) { const s = pts.map(p => T.tx(p[0], p[1])); const g = T.g; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = col; g.beginPath(); g.moveTo(s[0][0], s[0][1]); for (const q of s) g.lineTo(q[0], q[1]); g.closePath(); g.fill(); }

// ———————————————————— the rig ————————————————————
// p: { x,y,k,dir, kind, b (beat breath −1..1), lean, sx, sy, look (−1..1), eyes{type,lx,ly,lid}, mouth{type,open,w}, brows,
//      armL/armR {x,y,hand,rot,front,bend}, legL/legR {x,y,dir,bend}, run {ph, amp}, tail {a, curl, wag}, tongue, sweat,
//      shades (0..1 drop), puff{nose,chest} (0..1), heart (0..1), coil (0..1 spring torso), num (racing number), blush, steer, holdR(fn) }
export function cat(p) {
  const K = KIND[p.kind || 'cheetah'], b = p.b || 0;
  push(); translate(p.x, p.y); scale(p.k || 1); if ((p.dir || 1) < 0) scale(-1, 1);
  scale(p.sx || 1, p.sy || 1);
  if (p.lean) rotate(p.lean);
  scale(1 - b * .03, 1 + b * .05);          // breathe with the beat (around the feet)
  const coil = p.coil || 0, drop = p.drop || 0, lift = drop - (p.stretch || 0) * 120;   // drop: sit down (hips sink); stretch: spring torso grows up (coil only)
  const hipY = -150, look = (p.look || 0) * 18;

  // —— tail (behind everything) ——
  const TL = p.tail || {}, ta = TL.a ?? 2.3, curl = TL.curl ?? -.9, wag = TL.wag || 0;
  const tp = []; let tx_ = -48, ty_ = hipY - 20 + drop, ang = ta;
  const n = K.tail === 'bush' ? 7 : 13, segL = K.tail === 'bush' ? 18 : 22;
  for (let i = 0; i <= n; i++) { tp.push([tx_, ty_]); const u = i / n; ang = ta + curl * u + Math.sin(u * 3 + wag) * .25 * (wag ? 1 : 0); tx_ += Math.cos(ang) * segL; ty_ += Math.sin(ang) * segL; }
  const tcurve = spline(tp, false, 4);
  if (K.tail === 'bush') shape(ribbon(tcurve, 22, 34), { fill: K.body, lw: S.lw * .85 });
  else {
    shape(ribbon(tcurve, 24, 15), { fill: K.body, lw: S.lw * .85 });
    if (K.tail === 'ringed') {          // black rings on the last 40 % + white tip
      const m = tcurve.length;
      for (const u of [.6, .7, .8]) { const i = Math.floor(u * (m - 1)); shape(ribbon(tcurve.slice(i, i + 3), 19, 18, false), { fill: C.spot, stroke: false, boil: .3 }); }
      const e = tcurve[m - 1]; shape(ell(e[0], e[1], 12, 12), { fill: C.cream, lw: S.lw * .7 });
    } else { const e = tcurve[tcurve.length - 1]; shape(spline([[e[0] - 16, e[1]], [e[0], e[1] - 18], [e[0] + 18, e[1] - 4], [e[0] + 8, e[1] + 16], [e[0] - 10, e[1] + 14]], true, 5), { fill: C.mane, lw: S.lw * .8 }); }
  }
  if (p.steer) { const e = tcurve[tcurve.length - 1]; wheel(e[0] - 4, e[1] - 40, 46, p.steer.rot || 0); }

  // —— legs ——
  const run = p.run;
  const leg = (key, s) => {
    let L = p[key] || { x: s * 34, y: 0 };
    if (run) { const ph = run.ph + (s > 0 ? 0 : Math.PI), r = 62 * (run.amp ?? 1); L = { x: Math.cos(ph) * r + s * 6, y: Math.min(0, Math.sin(ph) * r * .8) - (run.hop || 0), dir: 1 }; }
    return L;
  };
  const LL = leg('legL', -1), LR = leg('legR', 1);
  if (run && (run.blur ?? 1) > 0) {      // wheel blur: two motion arcs around the hips
    for (const r of [60, 74]) stroke(arc(0, hipY + 60, r * (run.amp ?? 1), r * .8 * (run.amp ?? 1), run.ph + .4, run.ph + 2.6, 16), S.lw * .5, { line: C.tanD, boil: .6 });
  }
  for (const [L, s] of [[LL, -1], [LR, 1]]) hose([s * 26, hipY + drop + 10], [L.x, L.y - 8], L.bend ?? s * -6, 22, K.body);
  for (const [L, s] of [[LL, -1], [LR, 1]]) if (p.bare === 'both' || (p.bare === 'R' && s > 0)) paw(L.x, L.y, K.body, p.claws ?? 1);
  else shoe(L.x - 6 * (L.dir ?? 1), L.y, L.dir ?? 1, 1.15, L.ang || 0);

  // —— arms behind ——
  const arm = (key, s) => { const A = p[key]; if (!A) return; const sh = [s * 40, -312 + lift]; hose(sh, [A.x, A.y + lift * (A.ride ? 1 : 0)], A.bend ?? s * -10, 19, K.body); glove(A.x, A.y + lift * (A.ride ? 1 : 0), A.rot ?? Math.atan2(A.y - sh[1], A.x - sh[0]), A.hand || 'open', A.hk ?? 1.05, { flip: A.flip ?? s < 0 }); if (A.hold) A.hold(A.x, A.y); };
  for (const [key, s] of [['armL', -1], ['armR', 1]]) if (p[key] && !p[key].front) arm(key, s);

  // —— torso (pear) or coil spring ——
  if (coil > .02) {
    const turns = 5, top = -330 + lift, bot = hipY + 10 + drop;
    for (let i = turns - 1; i >= 0; i--) { const y = lerp(bot, top, (i + .5) / turns); shape(ell(0, y, 64, 18 + 10 * (1 - coil)), { fill: K.body, lw: S.lw * .9 }); }
    shape(ell(0, top + 6, 46, 22), { fill: K.body, lw: S.lw * .9 });
  } else {
    push(); translate(0, lift);
    const pu = (p.puff && p.puff.chest) || 0, w = 1 + pu * .55;
    const body = spline([[-36 * w, -334], [0, -348 - pu * 20], [36 * w, -334], [64 * w, -262], [76, -182], [56, -136], [0, -124], [-56, -136], [-76, -182], [-64 * w, -262]], true, 6);
    shape(body, {
      fill: K.body, shade: () => {
        fillClip(ell(12 + look * .4, -220 - pu * 20, 44 * w, 78 + pu * 20), K.belly);
        if (K.spots) for (let i = 0; i < 26; i++) {
          const sx = -70 + (i % 6) * 28 + (hash(i * 3.7) - .5) * 14 + ((i / 6 | 0) % 2) * 14, sy = -320 + (i / 6 | 0) * 42 + (hash(i * 5.1) - .5) * 12;
          if (Math.hypot((sx - 12) / (44 * w), (sy + 220) / 78) < 1.05) continue;
          fillClip(ell(sx, sy, 6.5 + hash(i) * 2.5, 6 + hash(i + 9) * 2, 10), K.spots);
        }
        if (p.num) { push(); translate(14, -246); fillClip(ell(0, 0, 34, 34, 24), C.cream); pop(); }
      }
    });
    if (p.num) { stroke(ell(14, -246, 34, 34, 24).concat([[14 + 34, -246]]), S.lw * .7); T.text(p.num, 14, -244, { font: '56px Shrikhand', fill: C.red }); }
    if (p.heart) { const hk = .6 + p.heart * .8; heartShape(22, -270, hk); }
    if (p.medal) { stroke(quad([-30, -336], [0, -270], [30, -336]), S.lw * 1.6, { line: C.red }); shape(ell(0, -262, 30, 30, 24), { fill: C.gold, shade: () => fillClip(ell(-8, -270, 9, 7), 'rgba(255,255,255,.6)') }); }
    pop();
  }

  // —— head ——
  push(); translate(look * .5, lift + (p.headDy || 0)); if (p.headTilt) { translate(0, -400); rotate(p.headTilt); translate(0, 400); }
  const hx = 0, hy = -448;
  if (K.mane) {     // lion: ring of petals
    const pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, r = i % 2 ? 118 : 146; pts.push([hx + Math.cos(a) * r, hy + 6 + Math.sin(a) * r * .92]); }
    shape(spline(pts, true, 3), { fill: C.mane, shade: () => fillClip(ell(hx, hy + 6, 112, 104), C.maneD) });
  }
  const ear = s => {
    const big = K.ear === 'big', ex = hx + s * (big ? 64 : 66), ey = hy - (big ? 92 : 70), r = big ? 34 : 26;
    shape(ell(ex, ey, r, r * (big ? 1.45 : 1.05)), { fill: K.ear === 'round' ? C.spot : K.body });
    shape(ell(ex + s * 2, ey + 4, r * .55, r * (big ? .95 : .6)), { fill: big ? C.hyenaS : K.ear === 'lion' ? C.maneD : C.cream, stroke: false, boil: .3 });
  };
  ear(-1); ear(1);
  shape(ell(hx, hy, 104, 92, 48), {
    fill: K.body, shade: () => {
      if (K.ridge) fillClip(spline([[-14, -548], [14, -548], [10, -470], [-10, -470]], true, 4), C.hyenaS);
      if (K.spots) for (const [sx, sy, r] of [[-56, -500, 6], [-30, -522, 5], [0, -528, 6], [30, -522, 5], [56, -500, 6], [-76, -462, 5], [76, -462, 5], [-14, -506, 4], [16, -506, 4]]) fillClip(ell(sx + look * .3, sy, r, r * .9, 10), K.spots);
    }
  });
  // eyes + brows
  const fx = hx + look, mz = (p.puff && p.puff.nose) || 0;
  const E = p.eyes || {}, eyeY = hy - 16, erx = 23, ery = 31;
  // tear marks (cheetah): inner eye corner → muzzle edge (the muzzle covers the end)
  if (K.tears) for (const s of [-1, 1]) {
    const c = quad([fx + s * 16, eyeY + ery - 6], [fx + s * 20, hy + 34], [fx + s * 44, hy + 58], 8);
    shape(ribbon(c, 12, 9), { fill: C.spot, line: p.tearHi ? C.red : C.spot, lw: p.tearHi ? S.lw * 1.4 : S.lw * .4 });
  }
  for (const s of [-1, 1]) pieEye(fx + s * 34, eyeY, erx, ery, { ...E, lidCol: K.body, side: -s, lwk: .8 });
  if (p.brows) for (const s of [-1, 1]) brow(fx + s * 34, eyeY - ery - 12, 36, p.brows, s);
  // muzzle: one bean
  const muz = K.muzzle || K.belly;
  shape(spline([[fx - 54, hy + 46], [fx - 30, hy + 24], [fx, hy + 30], [fx + 30, hy + 24], [fx + 54, hy + 46], [fx + 44, hy + 80], [fx, hy + 92], [fx - 44, hy + 80]], true, 6), { fill: muz, lw: S.lw * .8 });
  // nose
  const nk = 1 + mz * 1.6;
  shape(spline([[fx - 16 * nk, hy + 30], [fx + 16 * nk, hy + 30], [fx + 5 * nk, hy + 30 + 15 * nk], [fx - 5 * nk, hy + 30 + 15 * nk]], true, 5), { fill: C.spot, lw: S.lw * .7 });
  shape(ell(fx - 6 * nk, hy + 33 + 2 * nk, 4 * nk, 2.5 * nk, 8), { fill: C.cream, stroke: false, boil: 0 });
  // mouth
  const M = p.mouth || { type: 'smile' };
  mouth(fx, hy + 58, M.w || 50, M.type, { open: .5, ...M });
  if (p.tongue) shape(spline([[fx - 12, hy + 74], [fx - 14, hy + 104 + p.tongue * 26], [fx + 2, hy + 116 + p.tongue * 30], [fx + 14, hy + 102 + p.tongue * 26], [fx + 12, hy + 74]], true, 5), { fill: P.dmid, lw: S.lw * .7 });
  if (p.blush) for (const s of [-1, 1]) shape(ell(fx + s * 72, hy + 30, 14, 8), { fill: C.pink, stroke: false, boil: .3 });
  // sunglasses: drop from above
  if (p.shades) {
    const dy = (1 - p.shades) * -260, a = clamp(p.shades * 3, 0, 1);
    for (const s of [-1, 1]) shape(rr(fx + s * 34 - 34, eyeY - 26 + dy, 68, 46, 20), { fill: '#1A1210', alpha: a, lw: S.lw * .8, shade: () => fillClip(rr(fx + s * 34 - 24, eyeY - 18 + dy, 18, 10, 5), 'rgba(255,255,255,.55)') });
    stroke([[fx - 4, eyeY - 10 + dy], [fx + 4, eyeY - 10 + dy]], S.lw * 1.2);
    for (const s of [-1, 1]) stroke([[fx + s * 68, eyeY - 12 + dy], [fx + s * 98, eyeY - 20 + dy]], S.lw * 1.1);
  }
  if (p.hat) p.hat(hx, hy - 92);
  pop();

  // —— arms in front ——
  for (const [key, s] of [['armL', -1], ['armR', 1]]) if (p[key] && p[key].front) arm(key, s);
  // sweat drops
  if (p.sweat) for (const [sx, sy, r] of p.sweat) shape(spline([[sx, sy - r * 1.7], [sx + r, sy], [sx, sy + r], [sx - r, sy]], true, 5), { fill: '#BFE6EE', lw: S.lw * .6 });
  pop();
}

// bare paw with claws out (for the claw shot)
export function paw(x, y, col, claws = 1) {
  shape(spline([[x - 30, y], [x - 30, y - 22], [x - 8, y - 36], [x + 22, y - 32], [x + 40, y - 14], [x + 38, y]], true, 5), { fill: col, lw: S.lw * .85 });
  for (const s of [0, 1, 2, 3]) stroke([[x - 16 + s * 17, y - 4], [x - 16 + s * 17, y - 14]], S.lw * .5);
  for (const s of [0, 1, 2, 3]) { const cx = x - 18 + s * 18, L = 18 * claws; if (L > 1) shape([[cx - 5, y - 2], [cx + 5, y - 2], [cx + 2, y + L]], { fill: C.cream, lw: S.lw * .55 }); }
}
export function heartShape(x, y, k = 1, col = C.red) {
  shape(spline([[x, y + 34 * k], [x - 36 * k, y], [x - 30 * k, y - 26 * k], [x - 10 * k, y - 30 * k], [x, y - 14 * k], [x + 10 * k, y - 30 * k], [x + 30 * k, y - 26 * k], [x + 36 * k, y]], true, 5), { fill: col, shade: () => fillClip(ell(x - 16 * k, y - 16 * k, 7 * k, 5 * k), 'rgba(255,255,255,.6)') });
}
// steering wheel
export function wheel(x, y, r, rot = 0) {
  push(); translate(x, y); rotate(rot);
  shape(ell(0, 0, r, r, 36), { fill: C.spot, shade: () => fillClip(ell(0, 0, r - 12, r - 12, 30), 'rgba(0,0,0,0)') });
  shape(ell(0, 0, r - 12, r - 12, 30), { fill: C.cream, lw: S.lw * .7 });
  for (const a of [Math.PI / 2, Math.PI * 7 / 6, -Math.PI / 6]) shape(ribbon([[0, 0], [Math.cos(a) * (r - 12), Math.sin(a) * (r - 12)]], 10, 8), { fill: C.spot, lw: S.lw * .5 });
  shape(ell(0, 0, 12, 12), { fill: C.red, lw: S.lw * .6 });
  pop();
}

// ———————————————————— props with faces ————————————————————
// 1930s roadster, side view facing +x; o = { rot (wheel angle), eyes, mouth, b, sweat, shake }
export function car(x, y, k = 1, o = {}) {
  push(); translate(x, y); scale(k); const b = o.b || 0; scale(1 - b * .03, 1 + b * .05);
  if (o.shake) translate(Math.sin(o.t * 90) * o.shake, 0);
  const wl = (wx) => { push(); translate(wx, -46); shape(ell(0, 0, 50, 50, 30), { fill: C.spot }); shape(ell(0, 0, 30, 30, 24), { fill: C.cream, lw: S.lw * .6 }); rotate(o.rot || 0); for (let i = 0; i < 4; i++) { rotate(Math.PI / 4); stroke([[-28, 0], [28, 0]], S.lw * .55); } shape(ell(0, 0, 8, 8), { fill: C.red, lw: S.lw * .5 }); pop(); };
  // body
  shape(spline([[-190, -60], [-196, -118], [-150, -150], [-70, -156], [-40, -224], [40, -228], [70, -160], [170, -150], [214, -122], [216, -70], [190, -52]], true, 5), {
    fill: C.red, shade: () => { fillClip(rect(-200, -112, 420, 16), C.redD); fillClip(spline([[-26, -214], [30, -216], [54, -162], [-48, -160]], true, 4), C.tealL); }
  });
  // fenders + wheels
  wl(-118); wl(128);
  shape(arc(-118, -46, 66, 60, Math.PI, TAU, 16).concat([[-52, -40], [-184, -40]]), { fill: C.redD, lw: S.lw * .8 });
  shape(arc(128, -46, 66, 60, Math.PI, TAU, 16).concat([[194, -40], [62, -40]]), { fill: C.redD, lw: S.lw * .8 });
  // face at the front: headlight eyes + bumper mouth
  const E = o.eyes || {};
  pieEye(180, -150, 20, 26, { ...E, lidCol: C.red, lwk: .75 }); pieEye(220, -146, 16, 22, { ...E, lidCol: C.red, lwk: .75 });
  mouth(206, -92, 50, (o.mouth && o.mouth.type) || 'grin', o.mouth || {});
  if (o.sweat) for (const [sx, sy, r] of o.sweat) shape(spline([[sx, sy - r * 1.7], [sx + r, sy], [sx, sy + r], [sx - r, sy]], true, 5), { fill: '#BFE6EE', lw: S.lw * .6 });
  pop();
}
// fuel pump with a face; o = { b, eyes, mouth, arm:{x,y} nozzle hand }
export function pump(x, y, k = 1, o = {}) {
  push(); translate(x, y); scale(k); const b = o.b || 0; scale(1 - b * .03, 1 + b * .05);
  shape(rr(-70, -22, 140, 22, 8), { fill: C.spot, lw: S.lw * .7 });
  shape(rr(-62, -330, 124, 312, 30), { fill: C.red, shade: () => { fillClip(rect(-70, -110, 140, 20), C.cream); fillClip(rect(30, -340, 40, 340), C.redD); } });
  shape(ell(0, -372, 52, 52, 30), { fill: C.cream, lw: S.lw * .85 });
  T.text('BENSIN', 0, -372, { font: '24px Shrikhand', fill: C.red });
  const E = o.eyes || {};
  pieEye(-24, -262, 20, 28, { ...E, lidCol: C.red, lwk: .75 }); pieEye(24, -262, 20, 28, { ...E, lidCol: C.red, lwk: .75 });
  mouth(0, -196, 54, (o.mouth && o.mouth.type) || 'smile', o.mouth || {});
  if (o.brows) for (const s of [-1, 1]) brow(s * 24, -305, 30, o.brows, s);
  // hose arm + glove holding the nozzle
  const A = o.arm || { x: 150, y: -180 };
  hose([58, -150], [A.x, A.y], -30, 16, C.spot);
  push(); translate(A.x, A.y); shape(rr(-6, -16, 70, 24, 8), { fill: C.silver, lw: S.lw * .7 }); shape(rr(56, -10, 34, 12, 4), { fill: C.silver, lw: S.lw * .6 }); pop();
  glove(A.x, A.y, 0, 'grab', 1);
  pop();
}
// speedometer with a face: dial 0..120, v = needle value; o = { eyes, mouth, b }
export function speedo(x, y, R, v, o = {}) {
  push(); translate(x, y); const b = o.b || 0; scale(1 - b * .02, 1 + b * .03);
  shape(ell(0, 0, R + 34, R + 34, 60), { fill: C.teal, shade: () => fillClip(ell(-R * .3, -R * .35, R * .5, R * .3), 'rgba(255,255,255,.12)') });
  shape(ell(0, 0, R, R, 60), { fill: C.cream, lw: S.lw * .9 });
  const a0 = Math.PI * .8, a1 = Math.PI * 2.2, av = u => lerp(a0, a1, u);
  shape(ribbon(arc(0, 0, R - 26, R - 26, av(100 / 120), av(1), 10), 20, 20, false), { fill: C.red, stroke: false, boil: .3 });
  for (let i = 0; i <= 12; i++) { const a = av(i / 12), r0 = i % 2 ? R - 30 : R - 44; stroke([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * (R - 14), Math.sin(a) * (R - 14)]], S.lw * (i % 2 ? .45 : .8)); if (!(i % 2)) T.text(String(i * 10), Math.cos(a) * (R - 66), Math.sin(a) * (R - 66), { font: `${R * .115 | 0}px Limelight`, fill: C.spot }); }
  T.text('KM/JAM', 0, R * .62, { font: `${R * .11 | 0}px Limelight`, fill: C.tealD });
  const E = o.eyes || {};
  pieEye(-R * .2, -R * .2, R * .12, R * .16, { ...E, lidCol: C.cream, lwk: .85 }); pieEye(R * .2, -R * .2, R * .12, R * .16, { ...E, lidCol: C.cream, lwk: .85 });
  mouth(0, R * .3, R * .26, (o.mouth && o.mouth.type) || 'smile', o.mouth || {});
  const an = av(clamp(v / 120, 0, 1.08));
  shape([[Math.cos(an + Math.PI / 2) * 12, Math.sin(an + Math.PI / 2) * 12], [Math.cos(an) * (R - 36), Math.sin(an) * (R - 36)], [Math.cos(an - Math.PI / 2) * 12, Math.sin(an - Math.PI / 2) * 12]], { fill: C.red, lw: S.lw * .7 });
  shape(ell(0, 0, 22, 22), { fill: C.spot, lw: S.lw * .6 });
  pop();
}
// sun with a face (rays turn)
export function sun(x, y, r, o = {}) {
  push(); translate(x, y); rotate((o.t || 0) * .3);
  for (let i = 0; i < 12; i++) { push(); rotate(i / 12 * TAU); shape([[r + 10, -16], [r + 58, 0], [r + 10, 16]], { fill: C.mustard, lw: S.lw * .7 }); pop(); }
  pop(); push(); translate(x, y);
  shape(ell(0, 0, r, r, 40), { fill: C.gold });
  const E = o.eyes || {};
  pieEye(-r * .3, -r * .15, r * .16, r * .22, { ...E, lidCol: C.gold, lwk: .8 }); pieEye(r * .3, -r * .15, r * .16, r * .22, { ...E, lidCol: C.gold, lwk: .8 });
  mouth(0, r * .32, r * .5, (o.mouth && o.mouth.type) || 'grin', o.mouth || {});
  pop();
}
// meat drumstick
export function meat(x, y, k = 1, rot = 0) {
  push(); translate(x, y); rotate(rot); scale(k);
  shape(rr(30, -9, 60, 18, 8), { fill: C.bone, lw: S.lw * .7 });
  for (const s of [-1, 1]) shape(ell(92, s * 11, 13, 13), { fill: C.bone, lw: S.lw * .7 });
  shape(spline([[-60, 0], [-50, -38], [0, -46], [38, -16], [38, 16], [0, 46], [-50, 38]], true, 5), { fill: C.meat, shade: () => fillClip(ell(-20, -18, 24, 12), 'rgba(255,220,180,.35)') });
  pop();
}
// little blue bird; o = { flap, beakOpen, eyes }
export function bird(x, y, k = 1, o = {}) {
  push(); translate(x, y); scale(k); if (o.dir < 0) scale(-1, 1);
  shape(ell(0, 0, 40, 34), { fill: C.blue, shade: () => fillClip(ell(8, 12, 24, 18), '#BFE0F2') });
  const f = o.flap || 0; shape(spline([[-14, -6], [-50, -30 - f * 30], [-40, 6], [-10, 12]], true, 5), { fill: C.blue, lw: S.lw * .7 });
  const bo = o.beakOpen || 0;
  shape([[34, -8], [66, -4 - bo * 8], [36, 2]], { fill: C.orange, lw: S.lw * .6 }); shape([[36, 4], [62, 6 + bo * 10], [34, 10]], { fill: C.orange, lw: S.lw * .6 });
  pieEye(18, -10, 10, 13, { ...(o.eyes || {}), lidCol: C.blue, lwk: .6 });
  stroke([[-6, 32], [-8, 46]], S.lw * .7); stroke([[8, 32], [8, 46]], S.lw * .7);
  pop();
}
// football boot with studs and a face
export function boot(x, y, k = 1, o = {}) {
  push(); translate(x, y); scale(k); const b = o.b || 0; scale(1 - b * .03, 1 + b * .05);
  for (let i = 0; i < 5; i++) shape(rr(-80 + i * 40, -6, 18, 26, 5), { fill: C.silver, lw: S.lw * .6 });
  shape(spline([[-110, -10], [-114, -96], [-60, -128], [-20, -120], [10, -70], [90, -56], [128, -36], [120, -6]], true, 5), { fill: C.teal, shade: () => { fillClip(rect(-120, -24, 260, 18), C.spot); fillClip(spline([[-104, -100], [-66, -126], [-36, -118], [-54, -96]], true, 4), C.cream); } });
  for (let i = 0; i < 3; i++) stroke([[-10 + i * 22, -96 + i * 6], [10 + i * 22, -70 + i * 6]], S.lw * .5, { line: C.cream });
  const E = o.eyes || {}; pieEye(48, -58, 12, 15, { ...E, lidCol: C.teal, lwk: .6 }); pieEye(76, -52, 10, 13, { ...E, lidCol: C.teal, lwk: .6 });
  mouth(98, -30, 26, (o.mouth && o.mouth.type) || 'smile', o.mouth || {});
  pop();
}
// battery (charge 0..1)
export function battery(x, y, k, lvl) {
  push(); translate(x, y); scale(k);
  shape(rr(-70, -34, 140, 68, 14), { fill: C.cream, shade: () => fillClip(rect(-62, -26, 124 * clamp(lvl, 0, 1), 52), lvl > .5 ? C.grass : lvl > .2 ? C.mustard : C.red) });
  shape(rr(70, -14, 14, 28, 4), { fill: C.spot, lw: S.lw * .6 });
  pop();
}
// podium blocks: places [{x, h, n, col}]
export function podium(x, y, k = 1, labels = ['2', '1', '3']) {
  push(); translate(x, y); scale(k);
  [[-240, 170, C.silver], [0, 250, C.gold], [240, 120, C.bronze]].forEach(([dx, h, col], i) => {
    const n = labels[i];
    shape(rr(dx - 115, -h, 230, h + 40, 10), { fill: C.cream, shade: () => fillClip(rect(dx - 120, -h, 240, 34), col) });
    T.text(n, dx, -h / 2 + 18, { font: `${n.length > 2 ? 38 : 92}px Shrikhand`, fill: n.length > 2 ? C.tealD : C.red, outlineW: 0 });
  });
  pop();
}
export function signpost(x, y, k, lines, col = C.cream) {
  push(); translate(x, y); scale(k);
  shape(rr(-12, -330, 24, 330, 6), { fill: C.earthD, lw: S.lw * .8 });
  shape(spline([[-220, -470], [220, -480], [232, -330], [-226, -322]], true, 3), { fill: col, shade: () => fillClip(rect(-240, -340, 480, 20), C.earth) });
  lines.forEach((l, i) => T.text(l, 0, -432 + i * 64 + (lines.length === 1 ? 30 : 0), { font: `${i === 0 ? 70 : 46}px Shrikhand`, fill: i === 0 ? C.red : C.tealD }));
  pop();
}
// tufts of grass / dust puff / speed line
export function tuft(x, y, k = 1, col = C.grassD) { push(); translate(x, y); scale(k); shape(spline([[-24, 0], [-18, -30], [-8, -8], [0, -44], [8, -8], [20, -32], [24, 0]], true, 3), { fill: col, lw: S.lw * .55, boil: .5 }); pop(); }
export function puff(x, y, r, a = 1, col = C.cream) {
  if (a <= 0) return;
  const pts = []; for (let i = 0; i < 9; i++) { const ang = i / 9 * TAU, rr_ = r * (i % 2 ? .78 : 1); pts.push([x + Math.cos(ang) * rr_, y + Math.sin(ang) * rr_ * .8]); }
  shape(spline(pts, true, 4), { fill: col, alpha: a, lw: S.lw * .6 });
}
