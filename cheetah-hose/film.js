// film.js · "Cheetah: Cepat Itu Nggak Cukup" — vertical colour rubber-hose cartoon. render(t) is a pure function of t.
// The VO is the one ElevenLabs take from ../cheetah-fakta (vo/words.json, vo/cues.json); every beat is keyed to a word via wt().
import * as T from './engine/toon.js';
import { cat, car, pump, speedo, sun, meat, bird, boot, battery, podium, signpost, tuft, puff, heartShape, C } from './cast.js';
import { glove, shoe, P } from './engine/parts.js';
import { paintSavanna, paintRoad, drawBG, camBase, sunburst, GROUND, BGW } from './bg.js';
import { makeFilm, post } from './post.js';
import { sticker, subCard, bubble, iris, fatText } from './ui.js';
import { clamp, lerp, hash, TAU } from '/core/lib.js';

const OFF = 0.3;
export const DUR = 59.9;
const BEAT = 0.5;                                   // 120 bpm = 12 frames a beat at 24 fps
let WORDS = [], CUES = [], TM, F, BG, TEXTLOG = [];
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const tq = t => Math.floor(t * 12 + 1e-6) / 12;    // the cast moves on twos
const backOut = x => { x = clamp(x) - 1; return 1 + x * x * (2.7 * x + 1.7); };
const pop = (t, t0, d = .25) => t < t0 ? 0 : backOut((tq(t) - t0) / d);
const beat = t => Math.sin(TAU * tq(t) / BEAT);     // breathe on the beat
export function wt(w, n = 0) { const hits = WORDS.filter(x => x.w.toLowerCase().replace(/[^a-z0-9-]/g, '').startsWith(w.toLowerCase())); if (!hits[n]) throw new Error('wt: no word ' + w + ' #' + n); return +(hits[n].t0 + OFF).toFixed(3); }

function timeMap() {
  return {
    ngebut: wt('ngebut'), santai: wt('santai'), cheetah: wt('cheetah'), nyalip: wt('nyalip'), kamu2: wt('kamu', 1), tanpa: wt('tanpa'), bensin: wt('bensin'),
    dia: wt('dia'), tembus: wt('tembus'), kilo: wt('kilometer'), jam: wt('jam'), rahasia: wt('rahasianya'), mobil: wt('mobil'),
    tulang: wt('tulang'), per: wt('per', 1), satu: wt('satu'), langkah: wt('langkah'), tujuh: wt('tujuh'), hidung: wt('hidung'), paru: wt('paru'),
    jantung: wt('jantung'), mesin: wt('mesinnya'), turbo: wt('turbo'), kuku: wt('kukunya'), ditarik: wt('ditarik'), pul: wt('pul'), nyengkram: wt('nyengkram'),
    ekor: wt('ekornya'), setir: wt('setir'), belok: wt('belok'), mangsa: wt('mangsa'), garis: wt('garis'), diduga: wt('diduga'), silau: wt('silau'),
    kacamata: wt('kacamata'), tapi: wt('tapi'), larinya: wt('larinya'), jarang: wt('jarang'), meter: wt('meter', 1), habis: wt('habis'), dan: wt('dan'),
    makanan: wt('makanannya'), dirampas: wt('dirampas'), singa: wt('singa'), hyena: wt('hyena'), kesel: wt('kesel'), oh: wt('oh'),
    mengaum: wt('mengaum'), dia2: wt('dia', 1), cicit: wt('mencicit'), kayak3: wt('kayak', 3), burung: wt('burung'), alam: wt('alam'), tujuh2: wt('tujuh', 1),
    jadi: wt('jadi'), belum: wt('belum'), menang: wt('menang'),
  };
}

// ———————————————————— shots ————————————————————
let CAM = { x: 540, y: 960, z: 1 };
function setCam(x, y, z) { CAM = { x, y, z }; T.BASE.splice(0, 6, ...camBase(CAM)); T.reset(); }
const w2s = (x, y) => [540 + (x - CAM.x) * CAM.z, 960 + (y - CAM.y) * CAM.z];
const logText = (id, text, box, pass) => { if (box) TEXTLOG.push({ id, text, ...box, ...(pass ? { pass: true } : {}) }); };
const speedLines = (x, y, len, n, a = 1) => { for (let i = 0; i < n; i++) { const yy = y + (i - n / 2) * 46 + hash(i * 3.3) * 20, l = len * (.6 + hash(i * 7.7) * .5); T.stroke([[x - l, yy], [x - 30, yy]], T.S.lw * .6, { line: C.tanD, alpha: a }); } };

let SHOTS, STK;
function buildShots() {
  const M = TM;
  // stickers live above the shots (they may run across a cut): [t0, t1, text, x, y, size, opts]
  STK = [
    [.55, 2.95, 'NGEBUT?', 540, 330, 96, { bg: C.teal, rot: -.06 }],
    [M.tanpa, M.tanpa + 2.7, 'TANPA BENSIN!', 540, 330, 84, { bg: C.red, rot: .05 }],
    [M.jam - .4, M.jam + 2.05, '100 KM/JAM!', 540, 280, 86, { bg: C.red, rot: -.05, kind: 'burst' }],
    [M.mobil - .05, M.per + .03, 'MOBIL BALAP!', 540, 300, 84, { bg: C.teal, rot: -.05 }],
    [M.per + .05, M.tujuh - .1, 'BOING!', 540, 300, 110, { bg: C.mustard, rot: .07, kind: 'burst', wobble: 1, pass: true }],
    [M.tujuh - .05, M.tujuh + 2.3, '7 METER!', 540, 330, 100, { bg: C.red, rot: -.06, kind: 'burst' }],
    [M.turbo, M.turbo + 2.3, 'TURBO!', 540, 300, 120, { bg: C.red, rot: .06, kind: 'burst' }],
    [M.nyengkram - .5, M.setir - .02, 'CENGKRAM!', 540, 300, 96, { bg: C.teal, rot: -.05 }],
    [M.setir, M.setir + 2.3, 'SETIR!', 540, 300, 120, { bg: C.red, rot: -.07, kind: 'burst' }],
    [M.kacamata, M.kacamata + 2.45, 'KACAMATA!', 540, 280, 92, { bg: C.teal, rot: .05 }],
    [M.kesel, M.kesel + 2.55, 'KESEL NGGAK?', 540, 320, 84, { bg: C.mustard, rot: -.05, kind: 'burst' }],
    [M.mengaum, M.cicit + 1.0, 'ROAR?!', 540, 270, 120, { bg: C.red, rot: -.08, kind: 'burst', strike: t => ramp(tq(t), M.cicit, M.cicit + .3) }],
  ];
  SHOTS = [
    [0, 4.5, shotRoad], [4.5, 7.1, shotPump], [7.1, 11.5, shotSpeedo], [11.5, 15.4, shotShowroom], [15.4, 17.3, shotLeap],
    [17.3, M.kuku - .05, shotTurbo], [M.kuku - .05, 26.0, shotClaws], [26.0, M.garis - .1, shotSteer], [M.garis - .1, 34.85, shotShades],
    [34.85, M.habis + .6, shotBattery], [M.habis + .6, 47.2, shotTired], [47.2, 51.3, shotRoar], [51.3, M.jadi - .1, shotCount], [M.jadi - .1, DUR, shotPodium],
  ];
}
const shotAt = t => SHOTS.find(s => t < s[1]) || SHOTS[SHOTS.length - 1];

// A1 — toll road: "kamu" (the red car) speeds; the cheetah overtakes it
function shotRoad(t) {
  const M = TM, sg = F.sg, scroll = t * 620;
  setCam(540, 960, 1); drawBG(sg, BG.road, CAM, scroll);
  const q = tq(t), b = beat(t);
  // cheetah x (screen): enters at "Cheetah", passes the car at "nyalip"
  const cx = lerp(-260, 1250, ease(ramp(q, M.cheetah - .2, M.kamu2 + .45)));
  const passed = q > M.nyalip;
  const carO = { b, rot: scroll / 52, t, eyes: passed ? { type: 'wide', lx: .9 } : q > M.santai ? { lid: .35, lx: .6 } : { lx: .6 }, mouth: { type: passed ? 'wavy' : 'grin' }, sweat: passed ? [[150, -250, 10], [120, -270, 8]] : null, shake: passed ? 2 : 0 };
  car(520, GROUND + 152, 1.25, carO);
  if (cx > -250 && cx < 1240) {
    const ph = q * 19, waving = q > M.kamu2 - .1;
    speedLines(cx - 70, GROUND + 60, 360, 5);
    cat({ x: cx, y: GROUND + 260, k: .86, run: { ph }, lean: .2, look: waving ? -.6 : 1, eyes: { lx: waving ? -1 : 1, type: waving ? 'happy' : 'open' }, mouth: { type: 'beam' }, b: 0,
      armL: { x: -60 + Math.cos(ph) * 50, y: -270 + Math.sin(ph) * 30, hand: 'fist' }, armR: waving ? { x: 70, y: -470, hand: 'wave', front: true, rot: -1.2 + Math.sin(q * 30) * .3 } : { x: 60 - Math.cos(ph) * 50, y: -260 - Math.sin(ph) * 30, hand: 'fist', front: true }, tail: { a: 3.05, curl: -.3, wag: q * 9 } });
    for (let i = 0; i < 3; i++) { const a = ((q * 6 + i / 3) % 1); puff(cx - 80 - a * 200, GROUND + 250 - a * 30, 26 + a * 30, 1 - a); }
  }
  for (let i = 0; i < 6; i++) { const x = ((i * 260 - scroll * 1.25) % 1560 + 1560) % 1560 - 240; tuft(x, GROUND + 330, 1.2, C.grassD); }
}
// A2 — fuel pump offers petrol; the cheetah says no and zooms off
function shotPump(t) {
  const M = TM, sg = F.sg, q = tq(t), b = beat(t);
  setCam(540, 1010, 1.12); drawBG(sg, BG.road, CAM, 1900);
  const offer = ease(ramp(q, M.tanpa - .1, M.tanpa + .25)), gone = ease(ramp(q, M.dia, M.dia + .35));
  pump(300, GROUND + 18, 1.25, { b, arm: { x: lerp(120, 270, offer), y: lerp(-150, -230, offer) }, eyes: gone > 0 ? { type: 'wide', lx: 1 } : q > M.bensin + .3 ? { lx: .7, lid: .2 } : { lx: .8 }, brows: q > M.bensin + .3 ? 'sad' : null, mouth: { type: gone > 0 ? 'o' : q > M.bensin + .3 ? 'frown' : 'grin' } });
  const cx = lerp(740, 1700, gone);
  if (gone > 0) { speedLines(cx - 100, GROUND - 260, 520, 6); for (let i = 0; i < 5; i++) puff(cx - 160 - i * 90, GROUND - 30 - (i % 2) * 40, 40 + i * 10, clamp(1.2 - (q - M.dia) * .9)); }
  const wag = q > M.bensin && q < M.bensin + .6, thumb = q >= M.bensin + .6 && gone === 0;
  if (cx < 1600) cat({ x: cx, y: GROUND + 18, k: 1.0, b: gone ? 0 : b, dir: 1, look: gone ? 1 : -.7, lean: gone ? .22 : 0, run: gone ? { ph: q * 22 } : null,
    eyes: { lx: gone ? 1 : -.8, type: thumb ? 'happy' : 'open' }, brows: wag ? 'flat' : null, mouth: { type: thumb ? 'grin' : wag ? 'flat' : 'smile' },
    armL: { x: -100, y: -190, hand: 'open' }, armR: wag ? { x: 120, y: -470, hand: 'point', front: true, rot: -1.6 + Math.sin(q * 26) * .35 } : thumb ? { x: -20, y: -330, hand: 'thumb', front: true, rot: -1.5 } : { x: 100, y: -190, hand: 'open' },
    tail: { a: gone ? 3.05 : 2.4, curl: gone ? -.3 : -1.0 } });
}
// B — the speedometer with a face swings to 100
function shotSpeedo(t) {
  const M = TM, q = tq(t), b = beat(t);
  sunburst(F.sg, 540, 840, t, C.sky, C.sky2); setCam(540, 960, 1);
  let v = 22 + Math.sin(q * 9) * 2;
  const sw = ease(ramp(q, M.tembus, M.jam)); v = lerp(v, 100, sw);
  if (q > M.jam) v = 100 + Math.sin((q - M.jam) * 40) * 6 * Math.exp(-(q - M.jam) * 3);
  const hot = q > M.jam - .2, sus = q > M.rahasia;
  speedo(540, 860, 330, v, { b, eyes: sus ? { lid: .45, lx: -.6 } : hot ? { type: 'wide' } : { lx: lerp(-.6, .6, sw) }, mouth: { type: sus ? 'flat' : hot ? 'o' : 'smile' } });
  if (hot && !sus) for (let i = 0; i < 3; i++) { const a = ((q - M.jam) * 1.4 + i / 3) % 1; puff(540 + (i - 1) * 160, 470 - a * 260, 34 + a * 40, 1 - a); }
  const cx = lerp(-300, 1400, ease(ramp(q, M.tembus, M.jam + .1)));
  if (cx > -280 && cx < 1380) { speedLines(cx - 60, 1310, 420, 5); cat({ x: cx, y: 1420, k: .62, run: { ph: q * 22 }, lean: .22, look: 1, eyes: { lx: 1 }, mouth: { type: 'beam' }, armL: { x: -80, y: -300, hand: 'fist' }, armR: { x: 100, y: -260, hand: 'fist', front: true }, tail: { a: 3.05, curl: -.3 } }); }
}
// C — showroom: number 1, chequered flags; the spine becomes a spring
function shotShowroom(t) {
  const M = TM, q = tq(t), b = beat(t);
  sunburst(F.sg, 540, 860, t, '#F4D9A6', C.orange); setCam(540, 960, 1);
  T.fillOnly([[-50, 1330], [1130, 1330], [1130, 2000], [-50, 2000]], C.tealD, { boil: 0 });
  T.shape(T.ell(540, 1390, 380, 70, 60), { fill: C.gold, shade: () => T.fillOnly(T.ell(540, 1402, 330, 52, 50), '#E4B33A', { boil: 0 }) });
  // flags
  const flagOn = ease(ramp(q, M.mobil - .15, M.mobil + .15));
  for (const s of [-1, 1]) if (flagOn > 0) {
    const bx = 540 + s * 400, by = 1380 - 560 * flagOn;
    T.stroke([[bx, 1400], [bx, by]], T.S.lw * 1.4);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x0 = bx + s * c * 40, wv = Math.sin(q * 12 + c * .9) * 10; T.shape([[x0, by + r * 40 + wv], [x0 + s * 40, by + r * 40 + Math.sin(q * 12 + (c + 1) * .9) * 10], [x0 + s * 40, by + (r + 1) * 40 + Math.sin(q * 12 + (c + 1) * .9) * 10], [x0, by + (r + 1) * 40 + wv]], { fill: (r + c) % 2 ? C.spot : C.cream, lw: T.S.lw * .4, boil: .3 }); }
  }
  // spring: compress on "tulang…lentur", release on "per"
  const comp = ease(ramp(q, M.tulang + .1, M.per - .15)), dt = q - M.per;
  let coil = ease(ramp(q, M.tulang - .1, M.tulang + .2)), stretch = -.45 * comp;
  if (dt > 0) stretch = Math.cos(dt * 14) * 1.1 * Math.exp(-dt * 2.6) + .1;
  const boing = dt > 0 && dt < 1.2;
  cat({ x: 540, y: 1390, k: 1.4, b: coil ? 0 : b, num: '1', coil, stretch,
    eyes: boing ? { type: 'wide', ly: -.4 } : q > M.mobil ? { type: 'happy' } : { lx: .2 }, brows: q > M.mobil && !coil ? 'up' : null, mouth: { type: boing ? 'o' : q > M.mobil ? 'grin' : 'smile' },
    armL: q > M.mobil ? { x: -150, y: -360, hand: 'thumb', rot: -1.9, ride: 1 } : { x: -70, y: -210, hand: 'fist', ride: 1 }, armR: q > M.mobil ? { x: 150, y: -360, hand: 'thumb', rot: -1.25, ride: 1, front: true } : { x: 70, y: -210, hand: 'fist', front: true, ride: 1 },
    tail: { a: 2.5, curl: -1.1, wag: q * 4 } });
}
// D — one stride, seven metres: leap over a tape measure
function shotLeap(t) {
  const M = TM, q = tq(t), b = beat(t);
  setCam(540, 990, 1); drawBG(F.sg, BG.sav, CAM, 900);
  const X0 = 150, X1 = 880, Y = GROUND + 70;
  // tape
  T.shape(T.rr(X0 - 30, Y - 6, X1 - X0 + 60, 44, 8), { fill: C.mustard, lw: T.S.lw * .8, boil: .3 });
  for (let i = 0; i <= 7; i++) { const x = lerp(X0, X1, i / 7), on = q > M.tujuh && i === 7; T.stroke([[x, Y - 2], [x, Y + 14]], T.S.lw * .6); T.text(String(i), x, Y + 26, { font: `${on ? 34 : 24}px Limelight`, fill: on ? C.red : C.spot }); }
  logText('tape', '0 1 2 3 4 5 6 7', null, true);
  const u = ramp(q, M.langkah, M.tujuh), air = u > 0 && u < 1, landed = q >= M.tujuh;
  const x = lerp(X0, X1, ease(u)), y = GROUND + 60 - Math.sin(u * Math.PI) * 300;
  const crouch = q > M.satu - .1 && u === 0;
  const k = .86, land = landed ? Math.exp(-(q - M.tujuh) * 6) : 0;
  if (air) speedLines(x - 120, y - 200, 300, 4);
  cat({ x, y, k, b: air ? 0 : b, lean: air ? .95 : 0, sx: air ? 1.12 : 1 + land * .2, sy: air ? .9 : crouch ? .84 : 1 - land * .2, look: 1,
    eyes: { lx: 1, type: landed ? 'happy' : air ? 'wide' : 'open' }, mouth: { type: air ? 'beam' : landed ? 'grin' : 'smile' },
    legL: air ? { x: -160, y: -60 } : null, legR: air ? { x: 130, y: -110 } : null,
    armL: air ? { x: 110, y: -470, hand: 'open' } : landed ? { x: -150, y: -430, hand: 'open', rot: -2.2 } : { x: -100, y: -190, hand: 'open' },
    armR: air ? { x: 170, y: -430, hand: 'open', front: true } : landed ? { x: 150, y: -430, hand: 'open', rot: -1.0, front: true } : { x: 100, y: -190, hand: 'open', front: true },
    tail: { a: air ? 3.1 : 2.4, curl: air ? -.2 : -1.0 } });
  if (landed) for (let i = 0; i < 4; i++) puff(X1 + (i - 1.5) * 70, GROUND + 50, 34 + i * 6, clamp(1 - (q - M.tujuh) * 1.4));
}
// E — turbo close-up: nose, lungs, heart, exhaust
function shotTurbo(t) {
  const M = TM, q = tq(t), b = beat(t);
  sunburst(F.sg, 540, 900, t, C.sky, C.tealL); setCam(540, 960, 1);
  const nose = ease(ramp(q, M.hidung, M.hidung + .2)) * (1 - .6 * ease(ramp(q, M.paru, M.paru + .3)));
  const chest = ease(ramp(q, M.paru, M.paru + .25)) * (1 - .7 * ease(ramp(q, M.mesin, M.mesin + .3)));
  const heart = q > M.jantung ? 1 + .25 * Math.max(0, Math.sin(TAU * q * 2.2)) : 0;
  const turbo = q > M.turbo - .1;
  if (turbo) for (let i = 0; i < 5; i++) { const a = ((q - M.turbo) * 1.6 + i / 5) % 1; puff(250 - a * 400, 1450 - a * 120 + (i % 2) * 40, 40 + a * 70, 1 - a, i % 2 ? '#E9DCC0' : C.cream); }
  cat({ x: 540, y: 1960, k: 2.1, b: b * .6, puff: { nose, chest }, heart, look: 0,
    eyes: turbo ? { type: 'happy' } : nose > .5 ? { type: 'wide', lx: -.3, ly: .6 } : { lx: 0 }, brows: turbo ? 'angry' : 'up', mouth: { type: turbo ? 'grin' : chest > .5 ? 'o' : 'smile' },
    armL: { x: -170, y: turbo ? -620 : -320, hand: 'fist' }, armR: { x: 170, y: turbo ? -560 : -320, hand: turbo ? 'thumb' : 'fist', front: true, rot: turbo ? -1.4 : undefined },
    tail: { a: 2.6, curl: -1.0 } });
}
// F — claws: off comes the shoe; the claws stay out; a football boot nods; the paw digs in
function shotClaws(t) {
  const M = TM, q = tq(t), b = beat(t);
  setCam(540, 1150, 1.9); drawBG(F.sg, BG.sav, CAM, 1500);
  const kick = M.kuku + .15, kicked = q > kick;
  // flying shoe
  if (kicked && q < kick + 1.2) { const u = (q - kick) / 1.2; T.push(); T.translate(lerp(560, 900, u), 1300 - Math.sin(u * Math.PI) * 520 + u * 300); T.rotate(u * 9); shoe(0, 0, 1, 1.15); T.pop(); }
  const strain = q > M.ditarik - .2 && q < M.pul - .2, claws = !kicked ? 0 : strain ? .55 + .45 * Math.abs(Math.sin((q - M.ditarik) * 7)) : 1;
  const dig = ramp(q, M.nyengkram, M.nyengkram + .4), digging = q > M.nyengkram;
  const footR = !kicked ? { x: 60, y: -90 + Math.sin(q * 20) * 6 } : digging ? { x: lerp(60, -30, ease(dig)), y: 0 } : { x: 60, y: -60 };
  cat({ x: 400, y: 1340, k: 1, b, bare: kicked ? 'R' : null, claws, legR: footR, legL: { x: -40, y: 0 }, look: .5,
    eyes: strain ? { type: 'squeeze' } : { lx: .5, ly: .9, type: q > M.pul ? 'open' : 'wide' }, brows: strain ? 'angry' : digging ? 'angry' : null, mouth: { type: strain ? 'wavy' : digging ? 'grin' : 'o' },
    armL: { x: -110, y: -200, hand: 'open' }, armR: { x: 150, y: -240, hand: 'point', front: true, rot: .9 }, tail: { a: 2.4, curl: -1 } });
  if (digging) { for (let i = 0; i < 3; i++) T.stroke([[480 - i * 18, 1352], [330 - i * 18, 1352 + i * 3]], T.S.lw * .9, { line: C.earthD }); for (let i = 0; i < 6; i++) { const a = clamp((q - M.nyengkram) * 1.3 - i * .05); if (a > 0 && a < 1) T.shape(T.ell(380 - a * 220 - i * 18, 1320 - Math.sin(a * Math.PI) * 160 - i * 10, 10, 8), { fill: C.earthD, lw: T.S.lw * .5 }); } }
  const bootIn = ease(ramp(q, M.pul - .3, M.pul));
  if (bootIn > 0) boot(lerp(900, 640, bootIn), 1340 - Math.abs(Math.sin(q * 8)) * 14 * (q < M.nyengkram ? 1 : 0), .9, { b, eyes: { type: digging ? 'happy' : 'open', lx: -.8 }, mouth: { type: 'grin' } });
}
// G — the tail is a steering wheel: sharp turn
function shotSteer(t) {
  const M = TM, q = tq(t);
  const turnT = M.belok + .35, back = q > turnT;
  const sp = q < M.belok ? 900 : q < turnT ? lerp(900, 0, ramp(q, M.belok, turnT)) : -900;
  // integrate scroll (piecewise linear speed)
  const s1 = Math.min(q, M.belok) * 900, s2 = clamp(q - M.belok, 0, turnT - M.belok) * 450, s3 = Math.max(0, q - turnT) * -900;
  const scroll = s1 + s2 + s3;
  setCam(540, 960, 1); drawBG(F.sg, BG.sav, CAM, scroll + 3000);
  const skid = q > M.belok && q < turnT + .3, steerOn = pop(t, M.setir);
  const ph = q * 20;
  if (skid) { for (let i = 0; i < 2; i++) T.stroke([[300 + i * 30, 1340 + i * 6], [620 + i * 30, 1340 + i * 6]], T.S.lw * 1.6, { line: '#5A3A26' }); for (let i = 0; i < 5; i++) puff(620 - i * 70, 1320 - (i % 2) * 30, 40 + i * 8, .9); }
  if (!skid) speedLines(back ? 760 : 380, 1100, 320, 5);
  cat({ x: 470, y: 1340, k: 1.05, dir: back ? -1 : 1, run: skid ? null : { ph }, lean: skid ? -.3 : .2, look: 1,
    legL: skid ? { x: 80, y: 0 } : null, legR: skid ? { x: 170, y: 0 } : null,
    eyes: { lx: 1, type: skid ? 'wide' : 'open' }, brows: skid ? 'angry' : null, mouth: { type: skid ? 'wavy' : 'beam' },
    armL: { x: -60 + Math.cos(ph) * 50, y: -270, hand: 'fist' }, armR: { x: 60 - Math.cos(ph) * 50, y: -260, hand: 'fist', front: true },
    tail: { a: skid ? 3.6 : 3.0, curl: skid ? .3 : -.5 }, steer: steerOn > 0 ? { rot: skid ? -2.2 * ease(ramp(q, M.belok, turnT)) : Math.sin(q * 6) * .15 } : null });
  for (let i = 0; i < 6; i++) { const x = ((i * 260 - scroll * 1.25) % 1560 + 1560) % 1560 - 240; tuft(x, GROUND + 160, 1.3, C.grassD); }
}
// H — face close-up: the tear marks, the sun, built-in sunglasses; freezes on "Tapi"
function shotShades(t) {
  const M = TM, frz = t >= M.tapi, tt = frz ? M.tapi : t, q = tq(tt), b = frz ? 0 : beat(tt);
  setCam(540, 960, 1); drawBG(F.sg, BG.sav, { x: 540, y: 1250, z: 1.3 }, 2400);
  const glare = q > M.diduga - .2;
  sun(850, 300, 110, { t: tt, eyes: q > M.kacamata + .2 ? { type: 'open', lx: -.7 } : { type: 'happy' }, mouth: { type: q > M.kacamata + .2 ? 'frown' : 'grin' } });
  if (glare) for (let i = 0; i < 4; i++) T.stroke([[760 - i * 10, 380 + i * 22], [620 - i * 30, 560 + i * 20]], T.S.lw * .8, { line: C.mustard });
  const shades = q > M.kacamata ? backOut((q - M.kacamata) / .35) : 0;
  const squint = glare && q < M.kacamata;
  cat({ x: 540, y: 2120, k: 2.55, b: b * .5, tearHi: q > M.garis && q < M.diduga + .5, shades,
    eyes: squint ? { type: 'squeeze' } : shades > .5 ? { type: 'open' } : { lx: .5, ly: -.4 }, brows: squint ? 'angry' : shades > .5 ? 'flat' : null,
    mouth: { type: shades > .5 ? 'grin' : squint ? 'frown' : 'smile' }, armL: { x: -130, y: -140, hand: 'open' }, armR: { x: 130, y: -140, hand: 'open', front: true } });
  // pointer glove at the tear mark
  const pin = ease(ramp(q, M.garis - .1, M.garis + .2)) * (1 - ease(ramp(q, M.diduga + .3, M.diduga + .6)));
  if (pin > 0) { const gx = lerp(-80, 330, pin); T.shape(T.noodle([-120, 1180], [gx, 1090], 30, 30, 30), { fill: C.tan, lw: T.S.lw * .8 }); glove(gx, 1090, -.25, 'point', 1.6); }
}
// I — the battery drains: rarely more than 300 m
function shotBattery(t) {
  const M = TM, q = tq(t);
  const stopT = M.meter + .1, v = u => u < M.jarang ? 950 : u < stopT ? lerp(950, 0, ramp(u, M.jarang, stopT)) : 0;
  const t0 = 34.85, sA = (Math.min(q, M.jarang) - t0) * 950, sB = q > M.jarang ? (Math.min(q, stopT) - M.jarang) * 950 / 2 * (2 - ramp(q, M.jarang, stopT)) : 0;
  const scroll = sA + sB; setCam(540, 960, 1); drawBG(F.sg, BG.sav, CAM, scroll + 1200);
  const lvl = 1 - ramp(q, M.larinya, M.meter), running = q < stopT, ph = (q - t0) * 20 * (running ? 1 : 0);
  // the 300 m post: placed so it stops beside the cheetah
  const total = (M.jarang - t0) * 950 + (stopT - M.jarang) * 950 / 2, px = 700 + (total - scroll);
  if (px < 1400) { signpost(px, GROUND + 40, .7, ['300 M'], C.cream); const [a, bb] = w2s(px, GROUND + 40 - 432 * .7); if (px > 160 && px <= 921) logText('m300', '300 M', { x0: a - 160, x1: a + 160, y0: bb - 50, y1: bb + 50 }); }
  const tired = q > M.jarang;
  if (running) speedLines(380, 1100, 300 * (1 - ramp(q, M.jarang, stopT)), 5);
  cat({ x: 420, y: 1340, k: 1.0, run: running ? { ph, amp: 1 - .4 * ramp(q, M.jarang, stopT) } : null, lean: running ? .2 - .15 * ramp(q, M.jarang, stopT) : -.05, look: running ? 1 : 0,
    eyes: !running ? { type: 'shut' } : tired ? { lid: .45, lx: 1 } : { lx: 1 }, mouth: { type: tired ? 'open' : 'beam', open: .4 }, tongue: tired ? .8 : 0, sweat: tired ? [[-120, -520, 12], [120, -560, 10]] : null,
    armL: running ? { x: -60 + Math.cos(ph) * 50, y: -270, hand: 'fist' } : { x: -110, y: -120, hand: 'open' }, armR: running ? { x: 60 - Math.cos(ph) * 50, y: -260, hand: 'fist', front: true } : { x: 110, y: -120, hand: 'open', front: true },
    tail: { a: running ? 3.0 : 2.0, curl: running ? -.4 : -1.4 } });
  const blink = lvl < .2 && Math.floor(q * 4) % 2;
  battery(420, 700 + (running ? Math.sin(ph) * 8 : 0), 1.1, blink ? 0 : lvl);
}
// J — exhausted; lion and hyena steal the meal; "Kesel nggak?"; "Oh iya"
function shotTired(t) {
  const M = TM, q = tq(t);
  setCam(540, 960, 1); drawBG(F.sg, BG.sav, CAM, 3300);
  const up = ease(ramp(q, M.oh, M.oh + .3)), pant = Math.sin(TAU * q * 3) * (1 - up);
  const lionX = q < M.makanan ? 1400 : lerp(1400, 820, ease(ramp(q, M.makanan, M.dirampas)));
  const flee = ease(ramp(q, M.oh - .1, M.oh + .5)), grabbed = q > M.dirampas;
  const hyX = q < M.singa ? -300 : lerp(-300, 150, ease(ramp(q, M.singa - .2, M.hyena)));
  // the meal
  if (!grabbed) meat(700, 1320, 1, -.2);
  // hyena (left)
  if (hyX > -280) { const fx = lerp(hyX, -400, flee), laugh = q > M.hyena; cat({ kind: 'hyena', x: fx, y: 1340, k: .9, b: beat(t), lean: .12 + (laugh ? Math.sin(q * 30) * .05 : 0), dir: 1, look: .6, eyes: { lx: .8, type: laugh ? 'happy' : 'open' }, mouth: { type: laugh ? 'beam' : 'grin' }, armL: { x: -100, y: -200, hand: 'open' }, armR: laugh ? { x: 60, y: -330, hand: 'point', front: true, rot: -.4 } : { x: 110, y: -200, hand: 'grab', front: true } }); }
  // cheetah
  const kesel = q > M.kesel && q < M.oh;
  const look = q > M.hyena ? (Math.floor(q * 2) % 2 ? -1 : 1) : q > M.singa ? 1 : q > M.makanan ? .7 : 0;
  cat({ x: 470, y: 1340, k: 1.05, drop: lerp(120, 0, up), b: pant * .9, legL: up ? null : { x: -160, y: 0, dir: -1 }, legR: up ? null : { x: 160, y: 0 },
    eyes: up ? { type: 'wide' } : kesel ? { lx: 0 } : q > M.makanan ? { lx: look, lid: .35 } : { type: 'shut' }, brows: up ? 'up' : kesel ? 'angry' : 'sad',
    mouth: { type: up ? 'o' : kesel ? 'frown' : 'open', open: .45 }, tongue: up || kesel ? 0 : .9, blush: kesel, sweat: up ? null : [[-130, -470, 12], [140, -500, 10]],
    armL: up ? { x: -110, y: -150, hand: 'open' } : { x: -150, y: -60, hand: 'open' }, armR: up ? { x: 120, y: -520, hand: 'point', front: true, rot: -1.5 } : { x: 150, y: -60, hand: 'open', front: true }, tail: { a: 2.0, curl: -1.4 } });
  if (kesel) for (const s of [-1, 1]) puff(470 + s * 110, 760 - ((q * 3) % 1) * 80, 26, .9, '#F2F2F2');
  // lion (right): tiptoes in, grabs, gloats, runs
  if (lionX < 1380) { const fx = lerp(lionX, 1500, flee), sneak = q < M.dirampas; cat({ kind: 'lion', x: fx, y: 1340, k: 1.0, b: beat(t), dir: -1, lean: sneak ? .28 : 0, look: sneak ? .6 : -.4,
    legL: sneak ? { x: -40, y: -Math.abs(Math.sin(q * 8)) * 60 } : null, eyes: sneak ? { lx: .9, lid: .3 } : { type: 'happy' }, brows: 'angry', mouth: { type: sneak ? 'smile' : 'grin' },
    armL: { x: -90, y: -230, hand: 'open' }, armR: grabbed ? { x: 130, y: -420, hand: 'grab', front: true, hold: (x, y) => meat(x + 20, y - 40, .9, -1.2) } : { x: 140, y: -260, hand: 'grab', front: true } }); }
}
// K — the roar that isn't: "cit!"
function shotRoar(t) {
  const M = TM, q = tq(t), b = beat(t);
  sunburst(F.sg, 540, 860, t, '#F6D3A2', C.red); setCam(540, 960, 1);
  T.fillOnly([[-50, 1360], [1130, 1360], [1130, 2000], [-50, 2000]], C.earthD, { boil: 0 });
  const inh = ease(ramp(q, M.mengaum - .2, M.dia2)), cit = q > M.cicit, hold = q > M.dia2 && !cit;
  const deflate = cit ? 1 - ease(ramp(q, M.cicit, M.cicit + .25)) : 1;
  const jit = hold ? Math.sin(q * 70) * 6 : 0;
  cat({ x: 540 + jit, y: 1450, k: 1.45, b: hold ? 0 : b * .6, puff: { chest: inh * deflate }, sy: 1 + .08 * inh * deflate,
    eyes: cit ? { type: 'open', ly: -.8, lx: q > M.kayak3 ? .3 : 0 } : hold ? { type: 'wide' } : inh > .1 ? { type: 'shut' } : { lx: 0 }, brows: hold ? 'up' : cit ? 'sad' : null,
    mouth: cit ? { type: 'o', w: 22, open: .5 } : hold ? { type: 'flat' } : { type: inh > .1 ? 'o' : 'smile', w: 40 }, blush: q > M.cicit + .4,
    armL: { x: -150, y: hold ? -430 : -220, hand: hold ? 'fist' : 'open' }, armR: { x: 150, y: hold ? -430 : -220, hand: hold ? 'fist' : 'open', front: true }, tail: { a: 2.4, curl: -1.0 } });
  // the bird flies in and lands on the head
  const bu = ramp(q, M.cicit + .35, M.kayak3), bx = lerp(1250, 560, ease(bu)), by = lerp(500, 1450 - 548 * 1.45 - 44, ease(bu)) - Math.sin(bu * Math.PI) * 120;
  if (bu > 0) bird(bx, by, 1.3, { dir: -1, flap: bu < 1 ? Math.abs(Math.sin(q * 30)) : 0, beakOpen: q > M.burung && q < M.burung + .5 ? 1 : 0, eyes: { lx: -.5 } });
  if (cit) { const s = pop(t, M.cicit, .2), bx2 = 400, by2 = 640; logText('cit1', 'cit!', bubble(F.sg, 'cit!', bx2, by2, 50, 520, 760, s)); }
  if (q > M.burung) { const s = pop(t, M.burung, .2); logText('cit2', 'cit!', bubble(F.sg, 'cit!', 790, 520, 50, 610, 600, s), true); }
}
// L — about 7,000 left in the wild
function shotCount(t) {
  const M = TM, q = tq(t), b = beat(t);
  setCam(540, 960, 1); drawBG(F.sg, BG.sav, CAM, 2000);
  for (let i = 0; i < 4; i++) { const x = ((i * 300 + q * 60) % 1300) - 120, ph = q * 9 + i; cat({ x, y: GROUND + 12 + (i % 2) * 18, k: .3, run: { ph, amp: .5 }, look: 1, eyes: { lx: 1 }, mouth: { type: 'smile' }, armL: { x: -80, y: -230, hand: 'open' }, armR: { x: 80, y: -230, hand: 'open', front: true }, tail: { a: 2.8, curl: -.6 } }); }
  const bounce = q > M.tujuh2 ? Math.exp(-(q - M.tujuh2) * 5) * Math.abs(Math.sin((q - M.tujuh2) * 18)) * 30 : 0;
  signpost(760, GROUND + 60 - bounce, 1.0, ['± 7.000', 'EKOR'], C.cream);
  logText('sign7000', '± 7.000 EKOR', { x0: 760 - 236, x1: 760 + 236, y0: GROUND + 60 - 490 - bounce, y1: GROUND + 60 - 310 });
  cat({ x: 300, y: GROUND + 80, k: .95, b, look: .4, eyes: { lx: .8, ly: -.3 }, brows: 'sad', mouth: { type: 'frown' },
    armL: { x: -110, y: -190, hand: 'open' }, armR: { x: 200, y: -430, hand: 'point', front: true, rot: -.8 }, tail: { a: 2.2, curl: -1.2 } });
}
// M — the podium: fastest is not the winner; iris out; TAMAT
function shotPodium(t) {
  const M = TM, q = tq(t), b = beat(t), sg = F.sg;
  sunburst(sg, 540, 560, t, '#F7E3B4', C.mustard); setCam(540, 1150, 1.3);
  T.fillOnly([[-50, 1420], [1130, 1420], [1130, 2000], [-50, 2000]], C.tealD, { boil: 0 });
  podium(540, 1420, 1, ['2', 'TERCEPAT', '3']);
  { const [a, b2] = w2s(540, 1420 - 125 + 18); logText('tercepat', 'TERCEPAT', { x0: a - 120, x1: a + 120, y0: b2 - 30, y1: b2 + 30 }); }
  const bite = q > M.menang && Math.floor((q - M.menang) * 6) % 2 === 0, growl = q > M.belum;
  // lion on 2nd with the meat + a placard
  cat({ kind: 'lion', x: 300, y: 1250, k: .78, b, look: .3, eyes: { type: 'happy' }, brows: 'angry', mouth: { type: bite ? 'open' : 'grin' },
    armL: { x: -40, y: -470, hand: 'grab', hold: (x, y) => { T.stroke([[x, y], [x, y - 130]], T.S.lw * 1.4); T.shape(T.rr(x - 120, y - 250, 240, 120, 14), { fill: C.cream, lw: T.S.lw * .9 }); T.text('MENANG', x, y - 190, { font: '44px Shrikhand', fill: C.red }); } },
    armR: { x: 100, y: -300, hand: 'grab', front: true, hold: (x, y) => meat(x + 30, y - 30, .85, -.9) } });
  { const [a, b2] = w2s(300 - 40 * .78, 1250 - (470 + 190) * .78); logText('menang', 'MENANG', { x0: a - 120, x1: a + 120, y0: b2 - 50, y1: b2 + 50 }); }
  // hyena on 3rd, laughing
  cat({ kind: 'hyena', x: 780, y: 1300, k: .72, b, lean: Math.sin(q * 30) * .04, look: -.6, eyes: { type: 'happy' }, mouth: { type: 'beam' }, armL: { x: -150, y: -320, hand: 'point', rot: -2.6 }, armR: { x: 110, y: -200, hand: 'open', front: true } });
  // cheetah on 1st with a medal, hungry
  cat({ x: 540, y: 1170, k: .8, b, medal: 1, look: growl ? -.6 : 0, eyes: growl ? { lx: -1, lid: .3 } : { type: 'happy' }, brows: growl ? 'sad' : 'up', mouth: { type: growl ? 'frown' : 'grin' },
    armL: { x: -150, y: growl ? -200 : -460, hand: growl ? 'open' : 'thumb', rot: -1.9 }, armR: { x: 60, y: -230, hand: 'open', front: true, rot: 2.4 }, tail: { a: 2.4, curl: -1.0 } });
  if (growl) for (let i = 0; i < 2; i++) T.stroke([[570 + i * 30, 1000 + i * 26], [600 + i * 30, 990 + i * 26], [620 + i * 30, 1010 + i * 26], [650 + i * 30, 996 + i * 26]], T.S.lw * .6, { line: C.redD });
  // iris out on the cheetah, then TAMAT
  const IA = 57.2, IB = 58.0;
  if (t > IA) iris(sg, 540, 520, lerp(1300, 0, ease(ramp(t, IA, IB))));
  if (t > IB - .1) {
    const s = pop(t, IB - .1, .35);
    sg.save(); sg.setTransform(1, 0, 0, 1, 0, 0); sg.translate(540, 900); sg.scale(s, s);
    fatText(sg, 'TAMAT', 0, 0, 170, { face: C.cream, shadow: C.red, bounce: i => Math.sin(tq(t) * 8 + i) * 8 });
    sg.restore();
    logText('tamat', 'TAMAT', { x0: 270, x1: 810, y0: 800, y1: 1010 });
  }
}

// ———————————————————— stickers + subtitles ————————————————————
function stickerAt(t, t0, t1, text, x, y, size, o = {}) {
  if (!text || t < t0 || t >= t1) return null;
  const out = clamp((t1 - t) / .18), s = pop(t, t0, .28) * (out < 1 ? ease(out) : 1);
  const wob = o.wobble ? Math.sin(tq(t) * 20) * .06 : 0;
  const box = sticker(F.sg, text, x, y, size, { ...o, s, rot: (o.rot || 0) + wob, strike: o.strike ? o.strike(t) : 0 });
  if (box && out >= 1) logText('st_' + text, text, box, o.pass);
  return box;
}
function subtitles(t) {
  const c = CUES.find(c => t >= c.t0 && t < c.t1); if (!c) return;
  const toks = c.text.split(/\s+/), spoken = WORDS.filter(w => w.t0 + OFF >= c.t0 - .06 && w.t0 + OFF <= t).length - 1;
  const g = F.sg; g.save(); g.font = '46px "IM Fell English SC"';
  const lines = [[]]; let wsum = 0;
  toks.forEach((w, i) => { const ww = g.measureText(w + ' ').width; if (wsum + ww > 880 && lines[lines.length - 1].length) { lines.push([]); wsum = 0; } lines[lines.length - 1].push({ w, on: i === spoken }); wsum += ww; });
  g.restore();
  subCard(g, lines, 540, 1555, { size: 46 });
}

// ———————————————————— page contract ————————————————————
const EV = [];
export function setup(canvas, { words, cues }) {
  WORDS = words; CUES = cues; TM = timeMap(); buildShots();
  F = makeFilm(canvas); T.init(F.scene);
  BG = { sav: paintSavanna(), road: paintRoad() }; T.init(F.scene);
  const M = TM, E = (t, type, extra = {}) => EV.push({ t: +t.toFixed(3), type, ...extra });
  for (const s of SHOTS.slice(1)) E(s[0], 'cut');
  E(M.ngebut, 'honk'); E(.55, 'pop'); E(M.cheetah - .2, 'zip'); E(M.nyalip, 'zip'); E(M.kamu2, 'slide_up');
  E(M.tanpa, 'pop'); E(M.tanpa, 'squeak'); E(M.bensin, 'tsk'); E(M.bensin + .6, 'ding'); E(M.dia, 'zip');
  E(M.tembus, 'slide_up', { d: M.jam - M.tembus }); E(M.tembus, 'zip'); E(M.jam - .4, 'pop'); E(M.jam, 'bell'); E(M.rahasia, 'wood');
  E(M.mobil - .15, 'flag'); E(M.mobil - .05, 'pop'); E(M.tulang + .1, 'ratchet', { d: M.per - M.tulang - .25 }); E(M.per, 'boing'); E(M.per, 'pop');
  E(M.satu - .1, 'wood'); E(M.langkah, 'slide_up', { d: .5 }); E(M.tujuh, 'thud'); E(M.tujuh - .05, 'pop');
  E(M.hidung, 'inflate'); E(M.paru, 'inflate'); for (let i = 0; i < 4; i++) E(M.jantung + i * .4545, 'heart'); E(M.mesin + .3, 'vroom'); E(M.turbo, 'pop');
  E(M.kuku + .15, 'kick'); E(M.ditarik - .2, 'ratchet', { d: .9 }); E(M.pul - .3, 'squeak'); E(M.nyengkram, 'scrape'); E(M.nyengkram, 'pop');
  E(M.setir, 'ding'); E(M.setir, 'pop'); E(M.belok, 'skid'); E(M.belok + .35, 'zip');
  E(M.garis - .1, 'slide_up', { d: .25 }); E(M.diduga, 'shine'); E(M.kacamata, 'slide_down', { d: .3 }); E(M.kacamata + .35, 'ding'); E(M.kacamata, 'pop');
  E(M.tapi, 'scratch'); E(34.85, 'zip'); E(M.larinya, 'drain', { d: M.meter - M.larinya }); E(M.meter + .1, 'thud');
  E(M.habis + .1, 'pant', { d: M.oh - M.habis - .2 }); E(M.makanan, 'tiptoe', { d: M.dirampas - M.makanan }); E(M.dirampas, 'grab'); E(M.hyena, 'cackle'); E(M.kesel, 'pop'); E(M.kesel, 'steam');
  E(M.oh, 'ding'); E(M.oh, 'zip');
  E(M.mengaum - .2, 'inhale', { d: M.dia2 - M.mengaum + .2 }); E(M.mengaum, 'pop'); E(M.cicit, 'cit'); E(M.cicit, 'deflate'); E(M.cicit + .35, 'flap'); E(M.burung, 'cit');
  E(51.3, 'wood'); E(M.tujuh2, 'boing');
  E(M.belum, 'growl'); E(M.menang, 'bite'); E(57.2, 'iris'); E(57.9, 'tamat');
  EV.sort((a, b) => a.t - b.t);
  return { dur: DUR, ev: EV, tm: TM };
}
export function render(t) {
  t = clamp(t, 0, DUR - 1e-4); TEXTLOG = [];
  const sg = F.sg; sg.setTransform(1, 0, 0, 1, 0, 0); sg.fillStyle = C.sky; sg.fillRect(0, 0, 1080, 1920);
  T.frame(t); T.BASE.splice(0, 6, 1, 0, 0, 1, 0, 0); T.reset();
  const sh = shotAt(t); sh[2](t);
  T.BASE.splice(0, 6, 1, 0, 0, 1, 0, 0); T.reset();
  for (const [a, b2, tx, x, y, sz, o] of STK) stickerAt(t, a, b2, tx, x, y, sz, o);
  if (t < 57.4) subtitles(t);
  const cutF = SHOTS.some(s => s[0] > 0 && Math.round(s[0] * 24) === Math.round(t * 24));
  post(F, t, { jump: cutF ? 3 : 0, freeze: t >= TM.tapi && t < 34.85 ? TM.tapi : 0 });
}
export function texts(t) { render(t); return TEXTLOG; }
