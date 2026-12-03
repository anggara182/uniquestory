/* =========================================================================
 * stories/emu-id.js — "Perang Emu" (style v2 + character-driven toon acting)
 * Facts (Great Emu War, Western Australia, Nov 1932): ~20,000 emus raided
 * wheat farms in the Campion district; farmers asked for military help.
 * Major G.P.W. Meredith (Royal Australian Artillery) came with two soldiers,
 * two Lewis guns and 10,000 rounds. On 2 Nov the emus scattered out of range
 * in small groups; on 4 Nov an ambush of ~1,000 emus near a dam ended when a
 * gun jammed. A gun was mounted on a truck, but the emus (up to ~50 km/h)
 * outran it and the ride was too rough to aim. Meredith: "If we had a
 * military division with the bullet-carrying capacity of these birds it
 * would face any army in the world." The force was withdrawn on 8 Nov; the
 * press called it the "Emu War". No bird is shown being hit.
 *
 * Character acting: ENG.act() pose-to-pose keys synced to words, rig v2
 * (squash / lean / jump / headScale / eyeScale / jaw), toon FX pack.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const OB = () => root.D.outback, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const emu = (ctx, o) => OB().emu(ctx, o);
  const bump = (t, t0, d) => Math.sin(Math.PI * seg(t, t0, t0 + d));
  const hop = (t, f = 6, h = 40) => Math.abs(Math.sin(t * f)) * h; // repeated hops

  const KH = '#9a8a58', BELT = '#5a3d22';
  const MAJOR = { robe: KH, trim: BELT, hat: 'cap', mustache: true, wide: true, seed: 11 };
  const SOLDIER = (seed) => ({ robe: KH, trim: BELT, hat: 'slouch', seed });
  const FARMER = { robe: '#5d7fa6', trim: '#7a5230', hat: 'akubra', seed: 21 };
  const FARMER2 = { robe: '#a65d4f', trim: '#5a3d22', hat: 'akubra', beard: true, seed: 22 };

  const S = {
    ...root.STYLE.base(),
    id: 'emu-id', lang: 'id', title: 'Perang Emu',
    packs: ['light', 'toon', 'outback', 'rail'], voMode: 'continuous', vo: root.VO && root.VO['emu-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.26, tint: '90,40,20', shade: '#ecc9a4' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, bpm: 112 };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };

  const GROUND = 1700;
  const field = (ctx, lt, o = {}) => OB().land(ctx, { t: lt, horizon: 1050, gums: [[920, 1080, 0.55]], windmill: [140, 1070, 0.42], ...o });
  const bush = (ctx, x, y, s) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const [bx, by, r] of [[-170, -40, 110], [0, -90, 140], [170, -40, 120], [80, -10, 100], [-90, -5, 100]]) {
      root.D.ell(ctx, bx, by, r * 1.2, r); root.D.fs(ctx, '#6f8f52', root.D.INK, 6);
      root.D.ell(ctx, bx - r * 0.3, by - r * 0.4, r * 0.5, r * 0.25); ctx.fillStyle = 'rgba(255,255,210,.18)'; ctx.fill();
    }
    ctx.restore();
  };
  const tripodGun = (ctx, x, y, s, o) => {
    for (const d of [-1, 0, 1]) root.D.line(ctx, x, y, x + d * 90 * s, y + 150 * s, root.D.INK, 12 * s);
    OB().gun(ctx, { x, y, s, ...o });
  };
  /** a herd of n emus spread over the field; dir -1 = run left */
  const herd = (ctx, lt, o) => {
    const list = [];
    for (let i = 0; i < o.n; i++) {
      const r1 = root.ENG.rnd(i * 3.1 + 1), r2 = root.ENG.rnd(i * 7.7 + 2);
      const y = lerp(o.y0, o.y1, r2), sc = lerp(o.s0, o.s1, (y - o.y0) / Math.max(1, o.y1 - o.y0));
      let x = lerp(-300, 1380, r1) + (o.speed || 0) * lt * (0.6 + r2 * 0.5) * (o.dir || -1);
      x = ((x + 300) % 1700 + 1700) % 1700 - 300;
      list.push({ x, y, s: sc, i });
    }
    list.sort((a, b) => a.y - b.y);
    for (const e of list) emu(ctx, { x: e.x, y: e.y, s: e.s, t: lt + e.i * 0.37, seed: e.i, flip: (o.dir || -1) < 0, run: o.run ?? 0.8, peck: o.peck ? Math.max(0, Math.sin(lt * 3 + e.i)) * 0.9 : 0, expr: o.expr || 'neutral' });
  };

  // ====================================================================== 1
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1932, tentara Australia turun ke medan perang… melawan *burung*.',
    shots: (sc) => [{ t: 0, x: 420, y: 1250, zoom: 1.3 }, { t: sc.wt('burung') - 0.05, x: 600, y: 1220, zoom: 1.05, shake: 0.6 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('burung'), tt = tb + 0.3;
      field(ctx, lt);
      if (lt < tt) T().speedLines(ctx, 400, 1000, { t: lt, alpha: 0.18, color: '#fff3c0', rIn: 380 });
      const m = act(lt, [
        [0, { armR: 2.75, armL: 0.15, expr: 'determined', squash: 1.04, jump: 0, headScale: 1, eyeScale: 1, lean: -0.04, look: 0.2 }],
        [tt, { expr: 'shock', jump: 70, headScale: 1.3, eyeScale: 1.6, armR: 2.9, armL: 2.6, lean: -0.15, look: 1, squash: 1.12, _d: 0.14 }],
        [tt + 0.35, { jump: 0, squash: 0.92 }],
        [tt + 0.55, { squash: 1, headScale: 1.15 }],
      ]);
      char(ctx, { ...MAJOR, x: 400, y: GROUND, s: 1.05, t: lt, ...m });
      // emu slides in, neck stretched, nose to nose
      const ein = ease.outBack(seg(lt, tb - 0.15, tb + 0.25));
      if (ein > 0) emu(ctx, { x: lerp(1400, 900, ein), y: GROUND + 20, s: 1.0, t: lt, flip: true, neck: 1.2, expr: lt < tt + 0.2 ? 'side' : 'smug', look: -1, seed: 3 });
      if (lt > tt) T().emanata(ctx, 340, GROUND - 640, '!?', { q: seg(lt, tt, tt + 0.25), t: lt, s: 0.9 });
    },
  });

  // ====================================================================== 2
  S.scenes.push({
    id: 'invade', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dua puluh ribu emu menyerbu ladang gandum.',
    shots: (sc) => [{ t: 0, x: 540, y: 1050, zoom: 1.0 }, { t: sc.wt('gandum') - 0.15, x: 620, y: 1420, zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      OB().land(ctx, { t: lt, horizon: 760, fieldBottom: 1900, wheat: 'eaten', scroll: lt * 120, gums: [[150, 790, 0.4]], fence: true, fenceY: 800 });
      herd(ctx, lt, { n: 16, y0: 860, y1: 1420, s0: 0.28, s1: 0.62, speed: 260, dir: -1, run: 0.9 });
      // greedy foreground emu gobbling wheat
      const pk = Math.max(0, Math.sin(lt * 9)) ;
      emu(ctx, { x: 560, y: 1720, s: 1.0, t: lt, flip: true, peck: pk * 0.85, expr: pk > 0.5 ? 'laugh' : 'smug', seed: 3 });
      OB().wheatFG(ctx, 1760, { t: lt, h: 230 });
      const a = ease.outBack(seg(lt, sc.wt('ribu') - 0.1, sc.wt('ribu') + 0.2));
      if (a > 0) root.D.label(ctx, '20.000 EMU', 540, 560, { size: 104, color: '#ffd23f', scale: a, alpha: clamp(a) });
    },
  });

  // ====================================================================== 3
  S.scenes.push({
    id: 'farmers', trans: { type: 'push', dur: 0.32, focus: [540, 1200] },
    text: 'Para petani panik, dan minta bantuan militer.',
    shots: (sc) => [{ t: 0, x: 540, y: 1170, zoom: 1.2 }, { t: sc.wt('panik') - 0.08, x: 450, y: 1260, zoom: 1.55, shake: 0.8 }, { t: sc.wt('militer') - 0.12, x: 560, y: 1210, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('panik'), tm = sc.wt('militer');
      field(ctx, lt, { wheat: 'eaten' });
      emu(ctx, { x: 860, y: GROUND - 60, s: 0.8, t: lt, flip: true, peck: Math.max(0, Math.sin(lt * 6)) * 0.8, expr: 'smug', seed: 5 });
      const scream = lt > tp - 0.1;
      const f1 = act(lt, [[0, { expr: 'worried', armL: 0.3, armR: 0.3, headScale: 1, eyeScale: 1, jaw: 1 }], [tp - 0.1, { expr: 'scream', armL: 2.8, armR: 2.8, headScale: 1.35, eyeScale: 1.5, jaw: 2.1, _d: 0.12 }], [tm - 0.1, { expr: 'panic', armR: 2.2, armL: 0.6, headScale: 1.15, point: 1 }]]);
      char(ctx, { ...FARMER, x: 420, y: GROUND, s: 1.05, t: lt, ...f1, jump: scream ? hop(lt, 9, 46) : 0, shake: scream ? 0.8 : 0, sweat: 1, look: lt > tm ? 1 : 0.3 });
      const f2 = act(lt, [[0, { expr: 'worried' }], [tp + 0.15, { expr: 'cry', armL: 2.5, armR: 2.5 }]]);
      char(ctx, { ...FARMER2, x: 150, y: GROUND + 40, s: 0.95, t: lt, ...f2, shake: lt > tp ? 0.5 : 0 });
      if (scream) { T().emanata(ctx, 420, GROUND - 640, '!!', { q: seg(lt, tp - 0.1, tp + 0.15), t: lt, s: 0.9 }); T().spray(ctx, 420, GROUND - 450, { t: lt, s: 1.2 }); }
      if (lt > tm - 0.1) { const a = ease.outBack(seg(lt, tm - 0.1, tm + 0.2)); root.D.label(ctx, 'TOLONG!', 760, 640, { size: 96, color: '#e0303a', scale: a, alpha: clamp(a) }); }
    },
  });

  // ====================================================================== 4
  S.scenes.push({
    id: 'send', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Datanglah Mayor Meredith, dua prajurit,',
    say: 'Datanglah Mayor Meredit, dua prajurit,',
    shots: (sc) => [{ t: 0, x: 380, y: 1220, zoom: 1.1 }, { t: sc.wt('meredith') - 0.1, x: 500, y: 1250, zoom: 1.4 }, { t: sc.wt('prajurit') - 0.1, x: 540, y: 1200, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('meredith'), tp = sc.wt('prajurit');
      field(ctx, lt);
      const arrive = ease.outCubic(seg(lt, 0, tm - 0.05)), walking = lt < tm - 0.05;
      const sol = act(lt, [[0, { jump: 0, armR: 0.2, expr: 'determined', squash: 1 }], [tp - 0.05, { jump: 60, armR: 2.75, squash: 1.1, _d: 0.12 }], [tp + 0.3, { jump: 0, squash: 0.94 }], [tp + 0.5, { squash: 1 }]]);
      char(ctx, { ...SOLDIER(31), x: lerp(-260, 160, arrive), y: GROUND - 80, s: 0.8, t: lt, walk: walking, ...sol });
      char(ctx, { ...SOLDIER(32), x: lerp(-120, 300, arrive), y: GROUND - 60, s: 0.82, t: lt + 0.2, walk: walking, ...sol });
      const m = act(lt, [[0, { lean: -0.05, armR: 0.2, armL: 0.2, squash: 1, expr: 'determined', headScale: 1 }], [tm - 0.05, { lean: -0.2, squash: 0.9, _d: 0.1 }], [tm + 0.12, { lean: 0, squash: 1.06, armR: 2.75, expr: 'smirk', headScale: 1.12 }]]);
      char(ctx, { ...MAJOR, x: lerp(-60, 560, arrive), y: GROUND, s: 1.05, t: lt, walk: walking, ...m });
      const a = ease.outBack(seg(lt, tm, tm + 0.25));
      if (a > 0) root.D.label(ctx, 'MAYOR MEREDITH', 520, 760, { size: 64, color: '#ffffff', scale: a, alpha: clamp(a) });
    },
  });

  // ====================================================================== 5
  S.scenes.push({
    id: 'guns', trans: { type: 'cut' },
    text: 'dua senapan mesin, dan sepuluh ribu peluru.',
    shots: (sc) => [{ t: 0, x: 500, y: 1260, zoom: 1.25 }, { t: sc.wt('sepuluh') - 0.1, x: 580, y: 1250, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('sepuluh');
      field(ctx, lt);
      // crates drop in and bounce
      for (let i = 0; i < 6; i++) {
        const t0 = ts - 0.1 + i * 0.08, q = ease.outBounce(seg(lt, t0, t0 + 0.4));
        if (q <= 0) continue;
        const cx = 700 + (i % 3) * 130 - (i > 2 ? -65 : 0), cy = lerp(-200, GROUND - 60 - (i > 2 ? 110 : 0), q);
        ctx.beginPath(); ctx.rect(cx - 62, cy - 55, 124, 110); root.D.fs(ctx, '#7a6a3a', root.D.INK, 6);
        root.D.line(ctx, cx - 62, cy - 55, cx + 62, cy + 55, 'rgba(0,0,0,.25)', 6);
        root.D.label(ctx, 'AMMO', cx, cy, { size: 28, color: '#f4e9c8', stroke: false });
      }
      tripodGun(ctx, 520, GROUND - 260, 0.9, { t: lt, ang: -0.12 });
      tripodGun(ctx, 240, GROUND - 220, 0.75, { t: lt, ang: -0.2 });
      const pat = Math.abs(Math.sin(lt * 7));
      const m = act(lt, [[0, { expr: 'smug', armL: 1.5 - pat * 0.4, armR: 0.3, headScale: 1.1, look: 0.6 }], [ts, { expr: 'laugh', laugh: true, armL: 2.6, armR: 2.6, jump: 30, headScale: 1.2 }]]);
      char(ctx, { ...MAJOR, x: 330, y: GROUND + 60, s: 1.0, t: lt, ...m, armL: lt < ts ? 1.5 - pat * 0.4 : m.armL });
      const a = ease.outBack(seg(lt, ts + 0.1, ts + 0.4));
      if (a > 0) root.D.label(ctx, '10.000 PELURU', 760, 1180, { size: 72, color: '#ffd23f', scale: a, alpha: clamp(a) });
    },
  });

  // ====================================================================== 6
  S.scenes.push({
    id: 'easy', trans: { type: 'pull', dur: 0.3 },
    text: 'Kelihatannya bakal gampang.',
    shots: (sc) => [{ t: 0, x: 440, y: 1270, zoom: 1.2 }, { t: sc.wt('gampang') + 0.1, x: 900, y: 1060, zoom: 1.9 }],
    draw(ctx, lt, p, sc) {
      field(ctx, lt);
      emu(ctx, { x: 960, y: 1300, s: 0.6, t: lt, flip: true, expr: 'side', look: -1, neck: 1.1, seed: 3 }); // watching from the wheat
      OB().wheatFG(ctx, 1330, { t: lt, h: 150, n: 10, scroll: -700 });
      for (const [x, sd, s] of [[180, 31, 0.85], [620, 32, 0.85]]) char(ctx, { ...SOLDIER(sd), x, y: GROUND - 40, s, t: lt + sd, expr: 'laugh', laugh: true, armL: 0.5, armR: 0.5 });
      char(ctx, { ...MAJOR, x: 400, y: GROUND + 40, s: 1.05, t: lt, expr: 'laugh', laugh: true, armL: -0.5, armR: -0.5, tilt: -0.15, squash: 1 + Math.sin(lt * 20) * 0.03 });
    },
  });

  // ====================================================================== 7
  S.scenes.push({
    id: 'scatter', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Tapi begitu ditembaki, emu-emu itu langsung bubar… ke segala arah.',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.05 }, { t: sc.wt('bubar') - 0.1, x: 540, y: 1080, zoom: 0.92, shake: 0.5 }, { t: sc.wt('segala') - 0.1, x: 540, y: 1400, zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const tf = sc.wt('ditembaki'), tb = sc.wt('bubar'), ts = sc.wt('segala');
      OB().land(ctx, { t: lt, horizon: 650, fieldBottom: 1500, gums: [[880, 680, 0.4]], fenceY: 690 });
      const q = ease.outCubic(seg(lt, tb - 0.15, tb + 1.4));
      for (let i = 0; i < 12; i++) { // emus burst outward from the centre
        const ang = (i / 12) * Math.PI * 2 + 0.3, d = q * 900, cx = 540 + Math.cos(ang) * d, cy = 1000 + Math.sin(ang) * d * 0.35;
        const sc2 = 0.42 + (cy - 900) / 2000;
        emu(ctx, { x: cx, y: cy, s: sc2, t: lt + i, seed: i, flip: Math.cos(ang) < 0, run: q > 0 ? 1 : 0, expr: q > 0 ? (i % 3 ? 'shock' : 'laugh') : 'neutral', jump: q > 0 ? hop(lt + i, 10, 30) : 0, peck: q > 0 ? 0 : Math.max(0, Math.sin(lt * 3 + i)) * 0.8 });
        if (q > 0 && q < 0.6) T().dust(ctx, 540 + Math.cos(ang) * d * 0.6, 1000 + Math.sin(ang) * d * 0.2, q / 0.6, { s: 0.5 });
      }
      const firing = lt > tf - 0.05 && lt < ts;
      tripodGun(ctx, 540, 1540, 0.85, { t: lt, ang: -0.35, fire: firing ? 1 : 0, recoil: firing ? 1 : 0, flip: false });
      if (firing && Math.floor(lt * 8) % 2 === 0) T().burst(ctx, 820, 1330, 80, { text: 'DOR!', size: 40, rot: 0.2 });
      // gunner's head whips left-right in panic
      const look = lt > tb ? Math.sin(lt * 14) : 0.5;
      char(ctx, { ...SOLDIER(31), x: 400, y: 1820, s: 1.0, t: lt, expr: lt > tb ? 'panic' : 'determined', eyeScale: lt > tb ? 1.3 : 1, look, tilt: look * 0.15, armR: 1.4, armL: 1.2, headScale: lt > tb ? 1.25 : 1 });
      if (lt > tb + 0.2) T().emanata(ctx, 400, 1260, '?', { q: seg(lt, tb + 0.2, tb + 0.45), t: lt, s: 0.8 });
    },
  });

  // ====================================================================== 8
  S.scenes.push({
    id: 'ambush', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dua hari kemudian, mereka menyergap seribu emu di dekat bendungan.',
    shots: (sc) => [{ t: 0, x: 380, y: 1500, zoom: 1.5 }, { t: sc.wt('seribu') - 0.12, x: 560, y: 1180, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('seribu');
      OB().land(ctx, { t: lt, horizon: 820, fieldBottom: 1150, gums: [[180, 860, 0.5], [950, 850, 0.45]], fenceY: 860, dam: { x: 600, y: 1180, w: 760, h: 170 } });
      herd(ctx, lt, { n: 14, y0: 1060, y1: 1300, s0: 0.26, s1: 0.4, speed: 0, run: 0, peck: true });
      bush(ctx, 330, 1800, 1.0);
      // soldiers peek over the bush: sneaky, then grin
      const pk = act(lt, [[0, { y: 80, expr: 'determined', look: 1 }], [0.3, { y: 0 }], [tr + 0.2, { expr: 'smirk', eyeScale: 1.2 }]]);
      char(ctx, { ...MAJOR, x: 340, y: 1860 + pk.y, s: 0.95, t: lt, expr: pk.expr, look: pk.look, eyeScale: pk.eyeScale, armR: 2.2, armL: 0.2, point: 1 });
      char(ctx, { ...SOLDIER(32), x: 130, y: 1880 + pk.y, s: 0.85, t: lt, expr: pk.expr, look: 1 });
      bush(ctx, 330, 1900, 1.05);
      const a = ease.outBack(seg(lt, tr, tr + 0.25));
      if (a > 0) root.D.label(ctx, '± 1.000 EMU', 600, 920, { size: 80, color: '#ffffff', scale: a, alpha: clamp(a) });
    },
  });

  // ====================================================================== 9
  S.scenes.push({
    id: 'jam', trans: { type: 'push', dur: 0.3, focus: [540, 1100] },
    text: 'Tembakan dimulai… lalu senapannya *macet*.',
    shots: (sc) => [{ t: 0, x: 600, y: 1250, zoom: 1.1, shake: 0.4 }, { t: sc.wt('macet') - 0.08, x: 400, y: 1310, zoom: 1.8 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('macet');
      field(ctx, lt, { horizon: 980 });
      const firing = lt > 0.15 && lt < tj - 0.05;
      emu(ctx, { x: 960, y: 1450, s: 0.55, t: lt, flip: true, expr: lt > tj + 0.2 ? 'laugh' : 'side', look: -1, seed: 3 });
      const g = act(lt, [[0, { expr: 'determined', shake: 0, headScale: 1, eyeScale: 1, jaw: 1, squash: 1 }], [0.15, { shake: 0.7 }], [tj - 0.05, { expr: 'shock', shake: 0, headScale: 1.4, eyeScale: 1.7, jaw: 1.6, squash: 1.1, _d: 0.1 }], [tj + 0.6, { expr: 'cry', headScale: 1.3, squash: 0.94 }]]);
      char(ctx, { ...SOLDIER(31), x: 380, y: GROUND + 40, s: 1.05, t: lt, armR: 1.5, armL: 1.3, ...g });
      tripodGun(ctx, 560, GROUND - 300, 1.0, { t: lt, ang: -0.08, fire: firing ? 1 : 0, recoil: firing ? 1 : 0, jam: lt > tj ? 1 : 0 });
      if (lt > tj - 0.05) T().burst(ctx, 690, 1120, 100, { text: 'KLIK', size: 46, scale: ease.outBack(seg(lt, tj - 0.05, tj + 0.15)), color: '#ffffff', inner: false, textColor: '#1c1a20', rot: -0.15 });
      if (lt > tj + 0.15) T().emanata(ctx, 250, 1150, '!', { q: seg(lt, tj + 0.15, tj + 0.35), t: lt, s: 0.7 });
    },
  });

  // ====================================================================== 10
  S.scenes.push({
    id: 'truck', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Mereka pun memasang senapan di atas truk.',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 1.0 }, { t: sc.wt('truk') - 0.1, x: 500, y: 1150, zoom: 1.3, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('truk');
      field(ctx, lt);
      const q = ease.outBack(seg(lt, 0, tk + 0.1));
      const brake = bump(lt, tk - 0.05, 0.4);
      OB().truck(ctx, {
        x: lerp(-700, 560, q), y: GROUND + 20, s: 1.15, t: lt, spin: q * 14, bounce: lt < tk ? 0.3 : 0.05, dust: lt < tk + 0.4 ? 1 : 0,
        cargo: (c) => {
          c.rotate(-brake * 0.05);
          root.D.line(c, -190, -150, -190, -330, root.D.INK, 14);
          OB().gun(c, { x: -190, y: -350, s: 0.95, t: lt, ang: -0.1 });
          char(c, { ...SOLDIER(31), x: -290, y: -150, s: 0.68, t: lt, expr: 'determined', armR: 1.5, armL: 1.3 });
          char(c, { ...MAJOR, x: -60, y: -150, s: 0.75, t: lt, expr: lt > tk ? 'smirk' : 'determined', armR: 1.9, point: 1, lean: -brake * 0.25, squash: 1 + brake * 0.08 });
        },
      });
    },
  });

  // ====================================================================== 11
  S.scenes.push({
    id: 'outrun', trans: { type: 'cut' },
    text: 'Masalahnya, emu bisa lari sampai lima puluh kilometer per jam.',
    shots: (sc) => [{ t: 0, x: 560, y: 1200, zoom: 1.15 }, { t: sc.wt('lima') - 0.1, x: 640, y: 1150, zoom: 1.35, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('lima');
      OB().land(ctx, { t: lt, horizon: 1000, scroll: lt * 2400, gums: [[300, 1030, 0.5], [1200, 1030, 0.5], [2000, 1030, 0.5]], windmill: [900, 1020, 0.4] });
      const fall = seg(lt, 0, sc.dur || 4);
      OB().truck(ctx, { x: lerp(120, -350, fall), y: 1500, s: 0.55, t: lt, bounce: 0.8, dust: 1 });
      T().motion(ctx, 520, 1380, { t: lt, len: 320, h: 380, dir: -1, n: 7 });
      emu(ctx, { x: 640, y: 1720, s: 1.05, t: lt, run: 1, expr: lt > tl + 0.2 ? 'smug' : 'side', look: -1, seed: 3, lean: 0.22 });
      const a = ease.outBack(seg(lt, tl - 0.05, tl + 0.25));
      if (a > 0) root.D.label(ctx, '50 KM/JAM', 640, 680, { size: 110, color: '#ffd23f', scale: a, alpha: clamp(a) });
    },
  });

  // ====================================================================== 12
  S.scenes.push({
    id: 'bounce', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Truknya terguncang-guncang, penembaknya tak bisa membidik apa pun.',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.05, shake: 0.6 }, { t: sc.wt('penembaknya') - 0.1, x: 420, y: 1060, zoom: 1.5, shake: 0.9 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('penembaknya');
      OB().land(ctx, { t: lt, horizon: 1000, scroll: lt * 1700, gums: [[300, 1030, 0.5], [1200, 1030, 0.5]] });
      const b = (k) => Math.abs(Math.sin(lt * 11 + k)) * 70;
      OB().truck(ctx, {
        x: 470, y: 1640, s: 1.05, t: lt, bounce: 1.4, dust: 1,
        cargo: (c) => {
          const ang = Math.sin(lt * 9) * 0.6 - 0.4;
          root.D.line(c, -190, -150 - b(1) * 0.3, -190, -330 - b(1) * 0.3, root.D.INK, 14);
          OB().gun(c, { x: -190, y: -350 - b(1) * 0.3, s: 0.95, t: lt, ang, fire: 1, recoil: 1 });
          char(c, { ...SOLDIER(31), x: -300, y: -150, s: 0.7, t: lt, jump: b(0), expr: lt > tp ? 'dizzy' : 'panic', armR: 2.4, armL: 2.0, squash: 1 + Math.sin(lt * 22) * 0.12, tilt: Math.sin(lt * 13) * 0.3 });
          char(c, { ...MAJOR, x: -40, y: -150, s: 0.75, t: lt, jump: b(1.7), expr: 'scream', jaw: 1.4, armR: 2.9, armL: 2.6, sweat: 1, squash: 1 + Math.sin(lt * 22 + 1) * 0.12 });
        },
      });
      // emu jogs alongside, laughing
      emu(ctx, { x: 920, y: 1800, s: 0.9, t: lt, run: 0.6, expr: 'laugh', wing: 0.6, seed: 3 });
      if (lt > tp) T().dizzy(ctx, 250, 1060, { t: lt, r: 80 });
    },
  });

  // ====================================================================== 13
  S.scenes.push({
    id: 'admit', trans: { type: 'pull', dur: 0.3 },
    text: 'Sang mayor akhirnya mengakui:',
    shots: (sc) => [{ t: 0, x: 540, y: 1080, zoom: 1.45 }, { t: sc.wt('mengakui') - 0.1, x: 560, y: 1060, zoom: 1.6 }],
    light: { dx: 1, len: 0.8, alpha: 0.3, tint: '80,30,40', shade: '#e2b7a0' },
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mengakui');
      field(ctx, lt, { sky: ['#e2875a', '#f2b980', '#f7dfb0'], sunX: 220, sunY: 900, wheat: 'eaten' });
      ctx.fillStyle = 'rgba(255,120,60,.12)'; ctx.fillRect(-400, -400, 1880, 2700);
      const m = act(lt, [[0, { expr: 'worried', squash: 1, tilt: 0.12, headScale: 1.15, armR: 0.05 }], [tm - 0.05, { expr: 'sleepy', squash: 0.88, tilt: 0.2, armR: 2.6, _d: 0.3 }]]);
      const X = 480, Y = 1560, s = 1.15;
      char(ctx, { ...MAJOR, x: X, y: Y, s, t: lt, ...m, sweat: 1, armL: 0.05 });
      if (m.armR > 0.3) { // white flag of surrender, in the right hand
        const hx = X + s * (48 + Math.sin(m.armR) * 128), hy = Y + s * (-225 + Math.cos(m.armR) * 128) * m.squash;
        root.D.line(ctx, hx, hy + 60, hx + 30, hy - 330, root.D.INK, 14); root.D.line(ctx, hx, hy + 60, hx + 30, hy - 330, '#8a5a32', 7);
        const fx = hx + 28, fy = hy - 320, wv = (k) => Math.sin(lt * 9 - k * 2.2) * 18;
        ctx.beginPath(); ctx.moveTo(fx, fy);
        for (let k = 0; k <= 4; k++) ctx.lineTo(fx + k * 55, fy + wv(k));
        for (let k = 4; k >= 0; k--) ctx.lineTo(fx + k * 55, fy + 130 + wv(k));
        ctx.closePath(); root.D.fs(ctx, '#ffffff', root.D.INK, 6);
      }
    },
  });

  // ====================================================================== 14
  S.scenes.push({
    id: 'quote', trans: { type: 'push', dur: 0.32, focus: [540, 900] },
    text: '“Kalau kita punya pasukan setahan peluru burung-burung ini, kita sanggup melawan tentara mana pun.”',
    shots: (sc) => [{ t: 0, x: 600, y: 1180, zoom: 1.0 }, { t: sc.wt('burungburung') - 0.1, x: 460, y: 1050, zoom: 1.25 }, { t: sc.wt('tentara') - 0.1, x: 560, y: 1160, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('burungburung'), tt = sc.wt('tentara');
      T().sunburst(ctx, 540, 900, { t: lt, c1: '#ffd36a', c2: '#ffbf3a', spin: 0.15 });
      // imagined emu army: slouch hats, marching in step, salute on "tentara"
      const sal = lt > tt - 0.05;
      for (let row = 0; row < 2; row++) for (let i = 0; i < 4; i++) {
        const x = 90 + i * 210 + row * 90, y = 1120 + row * 190, s = 0.46 + row * 0.08;
        emu(ctx, { x, y, s, t: lt * 1.0 + (sal ? 0 : i * 0), seed: i + row * 4, walk: !sal, hat: 'slouch', expr: sal ? 'determined' : 'smug', wing: sal ? 1 : 0, jump: sal ? bump(lt, tt - 0.05, 0.3) * 40 : hop(lt + i * 0.0, 4.5, 10) });
      }
      const m = act(lt, [[0, { expr: 'cry', armR: 2.75, squash: 1.04, headScale: 1.15 }], [tt - 0.05, { squash: 1.12, jump: 30, _d: 0.15 }], [tt + 0.3, { jump: 0, squash: 1.04 }]]);
      char(ctx, { ...MAJOR, x: 840, y: 1720, s: 1.05, t: lt, ...m, look: -0.6, flip: true });
      if (lt > tt) T().burst(ctx, 540, 640, 140, { scale: ease.outBack(seg(lt, tt, tt + 0.25)), text: 'SIAP!', size: 60, color: '#ffffff', textColor: '#c8243c' });
    },
  });

  // ====================================================================== 15
  S.scenes.push({
    id: 'retreat', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Seminggu kemudian, pasukan itu ditarik mundur.',
    shots: (sc) => [{ t: 0, x: 540, y: 1220, zoom: 1.1 }, { t: sc.wt('mundur') - 0.1, x: 720, y: 1300, zoom: 1.3 }],
    light: { dx: 1, len: 0.9, alpha: 0.3, tint: '80,30,40', shade: '#e2b7a0' },
    draw(ctx, lt, p, sc) {
      field(ctx, lt, { sky: ['#e2875a', '#f2b980', '#f7dfb0'], sunX: 900, sunY: 950, wheat: 'eaten' });
      ctx.fillStyle = 'rgba(255,120,60,.12)'; ctx.fillRect(-400, -400, 1880, 2700);
      const w = lt * 70;
      for (const [x0, sd, s] of [[380, 31, 0.8], [520, 32, 0.8]]) char(ctx, { ...SOLDIER(sd), x: x0 - w, y: GROUND - 60, s, t: lt + sd, walk: true, flip: true, expr: 'cry', squash: 0.92, tilt: 0.15 });
      char(ctx, { ...MAJOR, x: 240 - w, y: GROUND - 20, s: 0.9, t: lt, walk: true, flip: true, expr: 'sleepy', squash: 0.9, tilt: 0.2, sweat: 1 });
      // emus wave goodbye
      emu(ctx, { x: 820, y: GROUND + 60, s: 0.95, t: lt, flip: true, expr: 'laugh', wing: 1, seed: 3 });
      emu(ctx, { x: 1010, y: GROUND - 60, s: 0.75, t: lt + 1, flip: true, expr: 'smug', wing: 0.7, seed: 5 });
    },
  });

  // ====================================================================== 16
  S.scenes.push({
    id: 'news', trans: { type: 'cut' },
    text: 'Koran-koran menjulukinya *Perang Emu*.',
    shots: (sc) => [{ t: 0, x: 540, y: 980, zoom: 1.0, creep: 0.06 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('perang');
      ctx.fillStyle = '#3a2c22'; ctx.fillRect(-400, -400, 1880, 2700);
      const q = ease.outBack(seg(lt, 0, 0.5));
      root.D.rail.newspaper(ctx, {
        x: 540, y: 900, s: 1.25 * q, rot: (1 - q) * 6 + 0.04, masthead: 'KABAR 1932', headline: lt > tp - 0.1 ? 'PERANG EMU!' : 'MILITER VS BURUNG',
        picture: (c) => { emu(c, { x: -170, y: 250, s: 0.72, t: lt, expr: 'smug', run: 0.8, seed: 3, shadow: false }); char(c, { ...MAJOR, x: 330, y: 250, s: 0.62, t: lt, expr: 'scream', jaw: 1.6, walk: true, flip: true, armL: 2.6, armR: 2.6 }); },
      });
      // the emu itself reads the paper, laughing
      emu(ctx, { x: 930, y: 1960, s: 0.95, t: lt, flip: true, expr: lt > tp ? 'laugh' : 'side', look: -1, neck: 1.1, seed: 3 });
    },
  });

  // ====================================================================== 17
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Dan pemenangnya… jelas bukan manusia.',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.0 }, { t: sc.wt('manusia') - 0.12, x: 560, y: 900, zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('manusia');
      T().sunburst(ctx, 540, 900, { t: lt, c1: '#ffd36a', c2: '#ffbf3a', spin: 0.2 });
      // crate podium
      ctx.beginPath(); ctx.rect(330, 1500, 420, 300); root.D.fs(ctx, '#8a5a32', root.D.INK, 7);
      root.D.label(ctx, '1', 540, 1650, { size: 140, color: '#ffd23f' });
      const e = act(lt, [[0, { wing: 0, squash: 1, jump: 0 }], [tm - 0.15, { wing: 1, squash: 1.1, jump: 40, _d: 0.12 }], [tm + 0.2, { jump: 0, squash: 0.95 }], [tm + 0.35, { squash: 1 }]]);
      emu(ctx, { x: 500, y: 1500, s: 1.15, t: lt, hat: 'cap', medal: true, expr: lt > tm - 0.15 ? 'smug' : 'determined', seed: 3, ...e });
      char(ctx, { ...MAJOR, hat: undefined, x: 160, y: 1880, s: 0.75, t: lt, expr: 'cry', squash: 0.9, tilt: 0.15, shadow: false });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'burung', type: 'slideUp', gain: 0.8 },
    { scene: 'hook', word: 'burung', type: 'boing', offset: 0.3, gain: 0.7 },
    { scene: 'invade', at: 0, type: 'scamper', sceneDur: true, gain: 0.7 },
    { scene: 'invade', word: 'ribu', type: 'pop' },
    { scene: 'farmers', word: 'panik', type: 'screech', dur: 0.5, gain: 0.35 },
    { scene: 'send', at: 0.05, type: 'steps', dur: 1.2, gain: 0.7 },
    { scene: 'send', word: 'prajurit', type: 'boing', gain: 0.5 },
    { scene: 'guns', word: 'sepuluh', type: 'clang', gain: 0.5 },
    { scene: 'easy', word: 'gampang', type: 'chatter', dur: 1.0, gain: 0.5 },
    { scene: 'scatter', word: 'ditembaki', type: 'gunburst', dur: 1.2, gain: 0.55 },
    { scene: 'scatter', word: 'bubar', type: 'scamper', dur: 1.6, gain: 0.8 },
    { scene: 'ambush', word: 'seribu', type: 'pop' },
    { scene: 'jam', at: 0.15, type: 'gunburst', dur: 0.9, gain: 0.5 },
    { scene: 'jam', word: 'macet', type: 'click', gain: 1.0 },
    { scene: 'jam', word: 'macet', type: 'slideDown', offset: 0.35, gain: 0.8 },
    { scene: 'truck', at: 0, type: 'rumble', dur: 1.6, gain: 0.5 },
    { scene: 'truck', word: 'truk', type: 'thump' },
    { scene: 'outrun', at: 0, type: 'scamper', sceneDur: true, gain: 0.8 },
    { scene: 'outrun', word: 'lima', type: 'zip' },
    { scene: 'bounce', at: 0, type: 'rumble', sceneDur: true, gain: 0.5 },
    { scene: 'bounce', at: 0.2, type: 'boing', gain: 0.45 },
    { scene: 'bounce', word: 'penembaknya', type: 'boing', gain: 0.45 },
    { scene: 'admit', word: 'mengakui', type: 'slideDown', dur: 0.9, gain: 0.6 },
    { scene: 'quote', word: 'tentara', type: 'pop' },
    { scene: 'retreat', at: 0.1, type: 'steps', sceneDur: true, gain: 0.5 },
    { scene: 'news', at: 0, type: 'whoosh', gain: 0.6 },
    { scene: 'news', word: 'perang', type: 'thump' },
    { scene: 'punch', word: 'manusia', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', invade: 'action', farmers: 'tense', send: 'light', guns: 'light', easy: 'light', scatter: 'action', ambush: 'tense', jam: 'silent', truck: 'light', outrun: 'action', bounce: 'action', admit: 'calm', quote: 'light', retreat: 'calm', news: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
