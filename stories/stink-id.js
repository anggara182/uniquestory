/* =========================================================================
 * stories/stink-id.js — "Bau yang Menyelamatkan London" (character-driven)
 * Facts (the Great Stink, London, summer 1858): an unusually hot summer and a
 * Thames full of raw sewage (flush toilets emptied into the river) made the
 * smell unbearable. Parliament, on the riverbank, hung curtains soaked in
 * chloride of lime; MPs discussed moving elsewhere. A bill to fund Joseph
 * Bazalgette's intercepting sewers (carrying waste away downstream) was passed
 * in about 18 days. Most experts believed in miasma (bad air causes disease);
 * in fact cholera spreads through contaminated water, as John Snow had shown
 * in 1854. Keeping sewage out of drinking water largely ended London's
 * cholera epidemics (the last major one, 1866, struck an area not yet
 * connected). Music: house track STYLE.music.mystery. Framing: ENG.focus.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const LD = () => root.D.london, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const GENT = { robe: '#2a2a36', trim: '#1c1a20', hat: 'stovepipe', mustache: true, tie: '#f4f0e6', seed: 101 };
  const LADY = { robe: '#7a4a7a', trim: '#f2e6c8', hat: 'bonnet2', seed: 102 };
  const BOAT = { robe: '#5a6a4a', trim: '#3a2a1a', hat: 'worker', beard: true, seed: 103 };
  const MP1 = { robe: '#2a2a36', trim: '#1c1a20', hat: 'stovepipe', mustache: true, tie: '#f4f0e6', wide: true, seed: 104 };
  const MP2 = { robe: '#3a3040', trim: '#1c1a20', hat: 'tophat', beard: true, tie: '#f4f0e6', seed: 105 };
  const SERV = { robe: '#6a5a4a', trim: '#3a2a1a', hat: 'worker', seed: 106 };
  const BAZ = { robe: '#2f2a34', trim: '#1c1a20', hat: 'stovepipe', mustache: true, tie: '#a8323e', seed: 107 };
  const SNOW = { robe: '#2a3a4a', trim: '#1c1a20', tie: '#f4f0e6', seed: 108 };
  const DOC = { robe: '#3a2a2a', trim: '#1c1a20', hat: 'tophat', glasses: true, beard: true, tie: '#f4f0e6', seed: 109 };
  const baz = (ctx, o) => { char(ctx, o); LD().chops(ctx, o); };

  const S = {
    ...root.STYLE.base(),
    id: 'stink-id', lang: 'id', title: 'Bau yang Menyelamatkan London',
    packs: ['light', 'toon', 'london'], voMode: 'continuous', vo: root.VO && root.VO['stink-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.26,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '60,50,30', shade: '#dcd6c0' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.mystery, level: 0.48 }; // preset level 0.55 measured -14.6 dB rel; 0.48 ≈ -15.8
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const HZ = 1100;
  const boat = (ctx, x, y, s, t) => {
    ctx.save(); ctx.translate(x, y + Math.sin(t * 2.2) * 8); ctx.rotate(Math.sin(t * 1.7) * 0.03); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-260, -60); ctx.lineTo(260, -60); ctx.quadraticCurveTo(230, 40, 160, 50); ctx.lineTo(-170, 50); ctx.quadraticCurveTo(-240, 40, -260, -60); ctx.closePath(); root.D.fs(ctx, '#7a4a2a', root.D.INK, 7);
    root.D.line(ctx, -250, -40, 250, -40, '#5a3418', 6);
    ctx.restore();
  };

  // ====================================================================== 1
  const G1 = { ...GENT, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1858, London diselamatkan oleh… *bau busuk*.',
    say: 'Tahun seribu delapan ratus lima puluh delapan, London diselamatkan oleh, bau busuk.',
    shots: (sc) => [{ t: 0, ...at(F(G1, 'body')), zoom: 1.4 }, { t: sc.wt('bau') - 0.1, ...at(F(G1, 'face')), zoom: 1.8, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bau');
      LD().thames(ctx, { t: lt, horizon: HZ, stink: 0.6 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.2, armL: 0.2, eyeScale: 1, headScale: 1, squash: 1 }], [tb - 0.1, { expr: 'shock', armR: 2.3, armL: 0.6, eyeScale: 1.7, headScale: 1.3, squash: 1.1, jaw: 1.4, _d: 0.12 }]]);
      const o = { ...G1, t: lt, ...m, shake: lt > tb ? 0.5 : 0 };
      char(ctx, o);
      LD().green(ctx, o, seg(lt, tb - 0.1, tb + 0.3));
      if (lt > tb - 0.1) for (const sx of [250, 830]) LD().stink(ctx, sx, 1600, { t: lt + sx, n: 2, h: 520, s: 1.1, alpha: 0.8 * seg(lt, tb - 0.1, tb + 0.3) });
    },
  });

  // ====================================================================== 2
  const B2 = { ...BOAT, x: 540, y: 1560, s: 0.95 };
  S.scenes.push({
    id: 'river', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Musim panas itu sangat terik, dan Sungai Thames penuh limbah kotoran.',
    say: 'Musim panas itu sangat terik, dan Sungai Tems penuh limbah kotoran.',
    shots: (sc) => [{ t: 0, x: 600, y: 900, zoom: 0.9 }, { t: sc.wt('thames') - 0.1, x: 540, y: F(B2, 'body')[1] + 40, zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kotoran'), tr = sc.wt('terik');
      LD().thames(ctx, { t: lt, horizon: HZ, stink: seg(lt, tk - 0.4, tk + 0.4), sunX: 600, sunY: 380 });
      if (lt > tr - 0.1 && lt < sc.wt('thames')) { const q = pop(lt, tr - 0.1); root.D.label(ctx, '☀ PANAS!', 600, 600, { size: 90, color: '#e0603a', scale: q, alpha: clamp(q) }); }
      const g = lt > tk - 0.1;
      const m = act(lt, [[0, { expr: 'worried', armL: 1.3, armR: 1.1 }], [tk - 0.1, { expr: 'shock', armR: 2.3, armL: 1.6, eyeScale: 1.5, headScale: 1.2, _d: 0.12 }]]);
      const o = { ...B2, t: lt, ...m, sweat: 1, shadow: false };
      char(ctx, o);
      LD().green(ctx, o, seg(lt, tk - 0.1, tk + 0.3));
      boat(ctx, 540, 1610, 1.0, lt);
      if (g) T().emanata(ctx, 760, 1080, '!', { q: seg(lt, tk, tk + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 3
  const L3 = { ...LADY, x: 540, y: 1740, s: 1.1 };
  S.scenes.push({
    id: 'stink', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Baunya begitu parah, sampai dijuluki The Great Stink.',
    say: 'Baunya begitu parah, sampai dijuluki, de greit stingk.',
    shots: (sc) => [{ t: 0, ...at(F(L3, 'bust')), zoom: 1.4 }, { t: sc.wt('great') - 0.1, x: 540, y: F(L3, 'bust')[1] - 80, zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('parah'), tg = sc.wt('great');
      LD().street(ctx, { t: lt, ground: 1250, haze: 1 });
      const m = act(lt, [[0, { expr: 'worried', lean: 0, armL: 0.3, armR: 2.2 }], [tp - 0.1, { expr: 'dizzy', lean: -0.35, armL: 2.6, armR: 2.6, squash: 0.95, _d: 0.3 }]]);
      const o = { ...L3, t: lt, ...m };
      char(ctx, o);
      LD().green(ctx, o, seg(lt, 0, tp + 0.3) * 0.9);
      if (lt > tp) T().dizzy(ctx, F(o, 'face')[0] - 60, F(o, 'face')[1] - 120, { t: lt, r: 90 });
      LD().stink(ctx, 300, 1700, { t: lt, n: 3, h: 500 }); LD().stink(ctx, 800, 1700, { t: lt + 0.5, n: 3, h: 500 });
      const q = pop(lt, tg - 0.1);
      if (q > 0) root.D.label(ctx, 'THE GREAT STINK', 540, 900, { size: 92, color: '#8ac34a', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 4
  const M4 = { ...MP1, x: 820, y: 1840, s: 1.0, flip: true };
  S.scenes.push({
    id: 'parliament', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Masalahnya, gedung Parlemen berdiri tepat di tepi sungai.',
    shots: (sc) => [{ t: 0, x: 560, y: 820, zoom: 1.0 }, { t: sc.wt('tepi') - 0.1, ...at(F(M4, 'bust')), zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tepi');
      LD().thames(ctx, { t: lt, horizon: HZ, palaceX: 540, palaceS: 1.0, stink: 1 });
      for (let k = 0; k < 4; k++) LD().stink(ctx, 260 + k * 180, 1060, { t: lt + k * 0.4, n: 2, h: 420, s: 1.2, alpha: 0.8 });
      // an MP on the embankment gets the full blast
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, look: -1 }], [tt - 0.1, { expr: 'shock', armR: 2.3, eyeScale: 1.6, headScale: 1.25, squash: 1.08, look: 0, _d: 0.12 }]]);
      const slide = ease.outBack(seg(lt, tt - 0.45, tt - 0.05)); // MP slides in just before the take
      const o = { ...M4, x: lerp(1400, M4.x, slide), t: lt, ...m, shadow: false };
      if (slide > 0) char(ctx, o);
      LD().green(ctx, o, seg(lt, tt - 0.1, tt + 0.3));
    },
  });

  // ====================================================================== 5
  const SV = { ...SERV, x: 560, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'curtains', trans: { type: 'pull', dur: 0.3 },
    text: 'Tirainya dibasahi cairan kapur klorin, supaya baunya tertahan.',
    shots: (sc) => [{ t: 0, x: 560, y: 1230, zoom: 1.05 }, { t: sc.wt('kapur') - 0.1, ...at(F(SV, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dibasahi'), tk = sc.wt('kapur'), tt = sc.wt('tertahan');
      LD().commons(ctx, { t: lt, floor: 1300, wet: seg(lt, td, td + 0.6) });
      const swing = Math.sin(lt * 6);
      const m = act(lt, [[0, { expr: 'determined', armL: 1.6, armR: 1.6, lean: 0 }], [tt - 0.1, { expr: 'smile', armL: 2.6, armR: 0.4, lean: -0.05, _d: 0.14 }]]);
      char(ctx, { ...SV, t: lt, ...m, armR: lt < tt - 0.1 ? 1.8 + swing * 0.4 : m.armR, look: -0.6 });
      // bucket of chloride of lime
      const bx = SV.x + 150, by = SV.y - 260 + swing * 20;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.4 + swing * 0.2);
      ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(50, -50); ctx.lineTo(40, 50); ctx.lineTo(-40, 50); ctx.closePath(); root.D.fs(ctx, '#8a8a92', root.D.INK, 5);
      root.D.label(ctx, 'KLORIN', 0, 4, { size: 20, color: '#1c1a20', stroke: false });
      ctx.restore();
      if (lt > td) for (let k = 0; k < 6; k++) { const q = (lt * 2 + k / 6) % 1; root.D.ell(ctx, bx - 60 - q * 220, by - 40 - Math.sin(q * Math.PI) * 120, 10, 14); root.D.fs(ctx, `rgba(210,240,180,${1 - q})`, null); }
      const q = pop(lt, tk - 0.05);
      if (q > 0) root.D.label(ctx, 'KAPUR KLORIN', 540, F(SV, 'face')[1] - 260, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 6
  const M6 = { ...MP1, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'flee', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Para anggota parlemen bahkan sempat ingin pindah.',
    shots: (sc) => [{ t: 0, ...at(F(M6, 'bust')), zoom: 1.25 }, { t: sc.wt('pindah') - 0.1, ...at(F(M6, 'face')), zoom: 1.6, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pindah');
      LD().commons(ctx, { t: lt, floor: 1300, wet: 1 });
      for (const [o, x, sd] of [[MP2, 170, 1], [DOC, 910, -1]]) { const oo = { ...o, x, y: 1700, s: 0.85, t: lt + sd, expr: 'worried', armR: 2.3, sweat: 1, flip: sd < 0 }; char(ctx, oo); LD().green(ctx, oo, 0.8); }
      const m = act(lt, [[0, { expr: 'worried', armR: 2.3, armL: 0.3, headScale: 1 }], [tp - 0.1, { expr: 'scream', jaw: 1.8, armR: 2.8, armL: 2.8, headScale: 1.3, eyeScale: 1.5, jump: 50, _d: 0.12 }], [tp + 0.3, { jump: 0 }]]);
      const o = { ...M6, t: lt, ...m, shake: lt > tp ? 0.6 : 0 };
      char(ctx, o);
      LD().green(ctx, o, 0.8);
      if (lt > tp - 0.05) { const q = pop(lt, tp - 0.05); root.D.label(ctx, 'PINDAH?!', 540, F(M6, 'face')[1] - 290, { size: 96, color: '#e0303a', scale: q, alpha: clamp(q) }); }
    },
  });

  // ====================================================================== 7
  S.scenes.push({
    id: 'law', trans: { type: 'push', dur: 0.3, focus: [540, 1000] },
    text: 'Dalam sekitar delapan belas hari, undang-undang langsung disahkan.',
    shots: () => [{ t: 0, x: 540, y: 1150, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('delapan'), ts = sc.wt('disahkan');
      T().sunburst(ctx, 540, 1000, { t: lt, c1: '#e8d9a8', c2: '#dcc890', spin: 0.12 });
      LD().bill(ctx, 540, 900, 0.95, { open: seg(lt, 0, 0.45), stamp: seg(lt, ts - 0.1, ts + 0.1), rot: -0.03 });
      const q = pop(lt, td - 0.1);
      if (q > 0) root.D.label(ctx, '± 18 HARI', 540, 520, { size: 96, color: '#c8243c', scale: q, alpha: clamp(q) });
      const cheer = lt > ts;
      for (const [o, x, sd] of [[MP1, 240, 1], [MP2, 840, -1]]) char(ctx, { ...o, x, y: 1800, s: 0.95, t: lt + sd, expr: cheer ? 'laugh' : 'worried', armL: cheer ? 2.7 : 0.3, armR: cheer ? 2.7 : 2.3, jump: cheer ? Math.abs(Math.sin(lt * 9 + sd)) * 40 : 0, flip: sd < 0, shadow: false });
    },
  });

  // ====================================================================== 8
  const B8 = { ...BAZ, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'bazalgette', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Insinyur Joseph Bazalgette membangun jaringan selokan raksasa,',
    say: 'Insinyur Josef Bazalget membangun jaringan selokan raksasa,',
    shots: (sc) => [{ t: 0, ...at(F(B8, 'bust')), zoom: 1.45 }, { t: sc.wt('raksasa') - 0.12, x: 540, y: 1150, zoom: 0.85, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('raksasa');
      LD().sewer(ctx, { t: lt, cy: 1150, lamp: true });
      const m = act(lt, [[0, { expr: 'determined', armR: 1.2, armL: 0.3, headScale: 1 }], [sc.wt('membangun') - 0.1, { expr: 'smirk', armR: 2.6, point: 1, _d: 0.14 }], [tr - 0.12, { expr: 'smug', armL: 2.4, armR: 2.4, squash: 1.06 }]]);
      baz(ctx, { ...B8, t: lt, ...m });
      const q = pop(lt, sc.wt('joseph') - 0.05);
      if (q > 0 && lt < tr) root.D.label(ctx, 'JOSEPH BAZALGETTE', 540, F(B8, 'face')[1] - 270, { size: 58, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 9
  S.scenes.push({
    id: 'away', trans: { type: 'cut' },
    text: 'yang mengalirkan kotoran jauh dari kota.',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      LD().map(ctx, { t: lt, p: seg(lt, 0, (sc.dur || 2) * 0.9) });
      const q = pop(lt, sc.wt('jauh') - 0.1);
      if (q > 0) root.D.label(ctx, 'KE HILIR ➜', 760, 1290, { size: 70, color: '#c8243c', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 10
  const D10 = { ...DOC, x: 380, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'miasma', trans: { type: 'pull', dur: 0.3 },
    text: 'Saat itu, orang percaya bau busuklah penyebar penyakit.',
    shots: () => [{ t: 0, x: 560, y: 1160, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('busuklah'), tp = sc.wt('penyakit');
      LD().street(ctx, { t: lt, ground: 1250, haze: 0.6 });
      char(ctx, { ...D10, t: lt, expr: lt > tp ? 'determined' : 'smug', armR: 2.3, point: 1, look: 1, headScale: 1.1 });
      // menacing smell cloud with a face
      const q = pop(lt, tb - 0.15, 0.35), cx = 780, cy = 1050 + Math.sin(lt * 2) * 10;
      if (q > 0) {
        ctx.save(); ctx.translate(cx, cy); ctx.scale(q, q);
        for (const [x, y, r] of [[-90, 20, 90], [0, -30, 110], [100, 20, 90], [10, 60, 100]]) { root.D.ell(ctx, x, y, r, r * 0.85); root.D.fs(ctx, '#9ac36a', root.D.INK, 6); }
        root.D.line(ctx, -50, -20, -10, 0, root.D.INK, 8); root.D.line(ctx, 50, -20, 10, 0, root.D.INK, 8);
        root.D.ell(ctx, -30, 20, 10, 10); root.D.ell(ctx, 30, 20, 10, 10); ctx.fillStyle = root.D.INK; ctx.fill();
        ctx.beginPath(); ctx.moveTo(-40, 70); ctx.quadraticCurveTo(0, 50, 40, 70); ctx.lineWidth = 7; ctx.stroke();
        ctx.restore();
        LD().stink(ctx, cx, cy - 90, { t: lt, n: 3, h: 240, alpha: q });
      }
      const q2 = pop(lt, tp - 0.1);
      if (q2 > 0) root.D.label(ctx, 'BAU = PENYAKIT?', 560, 760, { size: 78, color: '#ffffff', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 11
  S.scenes.push({
    id: 'twist', trans: { type: 'cut' },
    text: 'Ternyata mereka salah.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.15 }, { t: sc.wt('salah') - 0.1, x: 540, y: 1000, zoom: 1.35, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('salah');
      T().sunburst(ctx, 540, 1000, { t: lt, c1: '#2a3a2a', c2: '#223022', spin: 0.15 });
      const q = pop(lt, 0.05, 0.35);
      LD().germ(ctx, { x: 540, y: 1020, s: 1.6 * q, t: lt, expr: lt > ts - 0.1 ? 'laugh' : 'sneaky', look: 0.6, squash: lt > ts - 0.1 ? 1.1 : 1, jump: lt > ts ? Math.abs(Math.sin(lt * 10)) * 30 : 0 });
      const q2 = pop(lt, ts - 0.1, 0.2);
      if (q2 > 0) root.D.label(ctx, 'SALAH!', 540, 700, { size: 120, color: '#e0303a', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 12
  const W12 = { ...GENT, x: 360, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'water', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Kolera menyebar lewat air minum yang tercemar kotoran.',
    shots: (sc) => [{ t: 0, x: 560, y: 1200, zoom: 1.05 }, { t: sc.wt('tercemar') - 0.1, ...at(F(W12, 'bust')), zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('air'), tc = sc.wt('tercemar');
      LD().street(ctx, { t: lt, ground: 1250, pump: [720, 1760, 1.05], pumpOpts: { water: true, pumpA: Math.sin(lt * 5) * 0.2 } });
      // germs ride the water stream into the cup
      for (let k = 0; k < 3; k++) { const q = (lt * 0.7 + k / 3) % 1; LD().germ(ctx, { x: lerp(860, 520, q), y: lerp(1500, 1460, q) + Math.sin(q * 6) * 20, s: 0.32, t: lt + k, expr: 'sneaky', look: -1, flip: true, seed: k }); }
      const m = act(lt, [[0, { expr: 'smile', armR: 1.8, armL: 0.3 }], [tc - 0.1, { expr: 'shock', armR: 1.8, eyeScale: 1.6, headScale: 1.25, squash: 1.08, _d: 0.12 }]]);
      const o = { ...W12, t: lt, ...m, look: 0.8 };
      char(ctx, o);
      const [hx, hy] = [W12.x + W12.s * (48 + Math.sin(1.8) * 128), W12.y + W12.s * (-225 + Math.cos(1.8) * 128)];
      ctx.beginPath(); ctx.moveTo(hx - 30, hy - 40); ctx.lineTo(hx + 30, hy - 40); ctx.lineTo(hx + 22, hy + 30); ctx.lineTo(hx - 22, hy + 30); ctx.closePath(); root.D.fs(ctx, '#d8dde4', root.D.INK, 5);
      const q = pop(lt, ta - 0.1);
      if (q > 0) root.D.label(ctx, 'KOLERA', 440, F(W12, 'face')[1] - 270, { size: 84, color: '#8ac34a', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 13
  const SN = { ...SNOW, x: 520, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'snow', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Dokter John Snow sudah membuktikannya, empat tahun sebelumnya.',
    say: 'Dokter Jon Sno sudah membuktikannya, empat tahun sebelumnya.',
    shots: (sc) => [{ t: 0, ...at(F(SN, 'bust')), zoom: 1.35 }, { t: sc.wt('empat') - 0.1, x: 600, y: F(SN, 'bust')[1] - 40, zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('membuktikannya'), te = sc.wt('empat');
      LD().street(ctx, { t: lt, ground: 1250, pump: [860, 1760, 0.95], pumpOpts: { handle: false } });
      const m = act(lt, [[0, { expr: 'determined', armR: 1.4, armL: 0.3 }], [tb - 0.1, { expr: 'smug', armR: 2.35, squash: 1.06, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...SN, t: lt, ...m });
      // the famous removed pump handle, raised like a trophy
      const a = m.armR, hx = SN.x + SN.s * (48 + Math.sin(a) * 128), hy = SN.y + SN.s * (-225 + Math.cos(a) * 128);
      root.D.line(ctx, hx - 30, hy + 50, hx + 70, hy - 150, root.D.INK, 22); root.D.line(ctx, hx - 30, hy + 50, hx + 70, hy - 150, '#4a5a60', 12);
      const q = pop(lt, sc.wt('john') - 0.05);
      if (q > 0) root.D.label(ctx, 'JOHN SNOW', 520, F(SN, 'face')[1] - 260, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q) });
      const q2 = pop(lt, te - 0.1);
      if (q2 > 0) root.D.label(ctx, '1854', 870, 1280, { size: 100, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 14
  S.scenes.push({
    id: 'result', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Tapi karena kotoran tak lagi masuk ke air minum, wabah kolera di London pun mereda.',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.0 }, { t: sc.wt('mereda') - 0.1, x: 540, y: 1050, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tw = sc.wt('wabah'), tm = sc.wt('mereda');
      LD().sewer(ctx, { t: lt, cy: 1150, lamp: true });
      // germs get swept down the tunnel, wailing
      const q = seg(lt, tw - 0.3, tm + 0.6);
      for (let k = 0; k < 3; k++) {
        const qq = clamp(q * 1.2 - k * 0.12), sc2 = lerp(1.2, 0.15, ease.inCubic(qq));
        if (qq >= 1) continue;
        LD().germ(ctx, { x: 540 + (k - 1) * 220 * sc2 + Math.sin(lt * 7 + k) * 20 * sc2, y: lerp(1330, 1140, ease.inCubic(qq)), s: sc2, t: lt + k, expr: qq > 0 ? 'cry' : 'smug', seed: k, shake: qq > 0 ? 0.3 : 0 });
      }
      const q2 = pop(lt, tm - 0.1);
      if (q2 > 0) root.D.label(ctx, 'KOLERA MEREDA', 540, 640, { size: 84, color: '#ffffff', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 15
  const B15 = { ...BAZ, x: 500, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'punch', trans: { type: 'pull', dur: 0.3 },
    text: 'Mereka membangun selokan untuk melawan *bau*… dan tanpa sengaja mengalahkan *kolera*.',
    say: 'Mereka membangun selokan untuk melawan bau, dan tanpa sengaja mengalahkan kolera.',
    shots: (sc) => [{ t: 0, ...at(F(B15, 'bust')), zoom: 1.35 }, { t: sc.wt('kolera') - 0.12, x: 560, y: F(B15, 'bust')[1] + 40, zoom: 1.1, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bau'), tk = sc.wt('kolera'), tt = sc.wt('tanpa');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const m = act(lt, [[0, { expr: 'determined', armR: 1.3, look: 0.3 }], [tb - 0.1, { expr: 'smug', armR: 2.3, look: 0.3, _d: 0.14 }], [tt, { expr: 'shock', armR: 0.4, look: 0.8, eyeScale: 1.5, headScale: 1.15, _d: 0.12 }], [tk - 0.12, { expr: 'laugh', armR: 2.8, armL: 2.8, squash: 1.08, look: 0.6 }]]);
      baz(ctx, { ...B15, t: lt, ...m, shadow: false });
      if (lt > tt - 0.1) {
        const q = pop(lt, tt - 0.1, 0.3);
        LD().germ(ctx, { x: 830, y: 1740, s: 0.75 * q, t: lt, expr: 'dizzy', squash: 0.8, seed: 3 });
        if (lt > tk - 0.12) T().dizzy(ctx, 830, 1640, { t: lt, r: 70 });
      }
      if (lt > tb - 0.1 && lt < tt) LD().stink(ctx, 800, 1500, { t: lt, n: 3, h: 300, alpha: 0.7 });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'bau', type: 'slideUp', gain: 0.6 },
    { scene: 'river', word: 'kotoran', type: 'boing', gain: 0.5 },
    { scene: 'stink', word: 'parah', type: 'slideDown', gain: 0.5 },
    { scene: 'stink', word: 'great', type: 'pop' },
    { scene: 'parliament', word: 'tepi', type: 'boing', gain: 0.5 },
    { scene: 'curtains', word: 'dibasahi', type: 'pour', dur: 1.0, gain: 0.5 },
    { scene: 'flee', word: 'pindah', type: 'screech', dur: 0.4, gain: 0.3 },
    { scene: 'law', word: 'delapan', type: 'pop' },
    { scene: 'law', word: 'disahkan', type: 'thump' },
    { scene: 'bazalgette', word: 'raksasa', type: 'boom', gain: 0.5 },
    { scene: 'away', at: 0.1, type: 'whoosh', gain: 0.4 },
    { scene: 'miasma', word: 'busuklah', type: 'pop', gain: 0.6 },
    { scene: 'twist', word: 'salah', type: 'thump' },
    { scene: 'water', word: 'tercemar', type: 'slideUp', gain: 0.5 },
    { scene: 'snow', word: 'membuktikannya', type: 'chime', gain: 0.5 },
    { scene: 'result', word: 'wabah', type: 'slideDown', dur: 1.0, gain: 0.5 },
    { scene: 'punch', word: 'kolera', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', river: 'light', stink: 'action', parliament: 'tense', curtains: 'light', flee: 'action', law: 'light', bazalgette: 'light', away: 'light', miasma: 'calm', twist: 'tense', water: 'tense', snow: 'light', result: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
