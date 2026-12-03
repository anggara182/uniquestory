/* =========================================================================
 * stories/newton-id.js — "Si Jenius yang Bangkrut karena Saham" (character-driven)
 * Facts (South Sea Bubble, London 1720): Isaac Newton (gravity, laws of motion,
 * calculus) was Master of the Royal Mint, rich and famous. South Sea Company
 * shares went from roughly £128 in January to around £1,000 by summer; nobles
 * and servants alike bought in. Newton bought early and sold in spring at a
 * good profit, then — watching friends get richer — bought back near the peak.
 * The bubble burst in autumn; he reportedly lost around £20,000 (hedged
 * "konon"). The quote "I can calculate the motions of the heavenly bodies, but
 * not the madness of people" is attributed to him but uncertain → "konon".
 * Music: house track (STYLE.music.curious). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const B = () => root.D.bubble, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  const lbl = (ctx, txt, x, y, q, o = {}) => { if (q > 0) root.D.label(ctx, txt, x, y, { size: 72, color: '#ffd23f', ...o, scale: q, alpha: clamp(q) }); };

  const NEWTON = { robe: '#5a2a3a', trim: '#c9a227', hat: 'periwig', seed: 201 };
  const FRIEND1 = { robe: '#2f5a3a', trim: '#c9a227', hat: 'tricorne2', seed: 202 };
  const FRIEND2 = { robe: '#6a3a22', trim: '#e8c547', hat: 'periwig', wide: true, seed: 203 };
  const NOBLE = { robe: '#2f3f7a', trim: '#e8c547', hat: 'periwig', wide: true, seed: 204 };
  const MAID = { robe: '#7a8aa0', trim: '#f4f0e6', hat: 'mobcap', seed: 205 };
  const CLERK = { robe: '#4a3a2a', trim: '#c9a227', hat: 'tricorne2', seed: 206 };
  const CROWD = [
    { robe: '#2f3f7a', trim: '#e8c547', hat: 'periwig' }, { robe: '#7a8aa0', trim: '#f4f0e6', hat: 'mobcap' }, { robe: '#4a3a2a', trim: '#c9a227', hat: 'tricorne2' },
    { robe: '#6a5a3a', trim: '#2a1a10', hat: 'worker' }, { robe: '#8a4a6a', trim: '#f2e6c8', hat: 'bonnet' }, { robe: '#3a5a4a', trim: '#e8c547', hat: 'tricorne2' },
    { robe: '#6a3a22', trim: '#e8c547', hat: 'periwig', wide: true },
  ];

  const S = {
    ...root.STYLE.base(),
    id: 'newton-id', lang: 'id', title: 'Si Jenius yang Bangkrut karena Saham',
    packs: ['light', 'toon', 'bubble'], voMode: 'continuous', vo: root.VO && root.VO['newton-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '60,40,40', shade: '#e4d4c8' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  /** a jittery crowd waving certificates (frenzy) */
  const crowd = (ctx, lt, spots, e = 1, expr) => {
    [...spots].sort((a, b) => a[1] - b[1]).forEach(([x, y, s, i]) => {
      const d = T().dance(lt, i, e * 0.7, ['jig', 'flail'][i % 2]);
      const o = { ...CROWD[i % CROWD.length], seed: 220 + i, x, y, s, t: lt, expr: expr || ['laugh', 'shock', 'smile', 'scream'][i % 4], jaw: 1.3, ...d, armR: 2.6 + Math.sin(lt * 9 + i) * 0.3 };
      char(ctx, o);
      const hx = x + s * (48 + Math.sin(o.armR) * 128), hy = y - (o.jump || 0) + s * (-225 + Math.cos(o.armR) * 128);
      B().cert(ctx, hx + 20 * s, hy - 40 * s, 0.38 * s, { rot: Math.sin(lt * 8 + i) * 0.25 });
    });
  };
  /** certificate held in a character's right hand */
  const inHand = (o, arm) => { const s = o.s || 1, a = arm ?? o.armR ?? 0.12, f = o.flip ? -1 : 1; return [o.x + f * s * (48 + Math.sin(a) * 128), o.y - (o.jump || 0) + s * (-225 + Math.cos(a) * 128)]; };

  // ====================================================================== 1
  const N1 = { ...NEWTON, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'hook',
    text: 'Isaac Newton, orang paling jenius di zamannya, bangkrut gara-gara *saham*.',
    say: 'Aisak Nyuton, orang paling jenius di zamannya, bangkrut gara-gara saham.',
    shots: (sc) => [{ t: 0, ...at(F(N1, 'bust')), zoom: 1.35 }, { t: sc.wt('saham') - 0.1, ...at(F(N1, 'face')), zoom: 1.7, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jenius'), tb = sc.wt('bangkrut'), ts = sc.wt('saham');
      B().study(ctx, { t: lt, floor: 1300 });
      const m = act(lt, [
        [0, { expr: 'smug', armR: 2.6, point: 1, armL: 0.2, headScale: 1, eyeScale: 1, jaw: 1, tilt: -0.08 }],
        [tb - 0.1, { expr: 'worried', armR: 0.7, armL: 0.7, point: 0, tilt: 0.1, _d: 0.2 }],
        [ts - 0.1, { expr: 'shock', headScale: 1.35, eyeScale: 1.6, jaw: 1.8, squash: 1.1, armL: 2.7, armR: 2.7, _d: 0.12 }],
      ]);
      char(ctx, { ...N1, t: lt, ...m, sweat: lt > tb ? 1 : 0 });
      if (lt > tj - 0.1 && lt < tb - 0.1) lbl(ctx, 'JENIUS ✦', 540, 1060, pop(lt, tj - 0.1));
      if (lt > ts) T().emanata(ctx, 720, 1090, '!?', { q: seg(lt, ts, ts + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 2
  const N2 = { ...NEWTON, x: 540, y: 1800, s: 1.25 };
  S.scenes.push({
    id: 'who', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dia menemukan gravitasi, hukum gerak, bahkan kalkulus.',
    shots: () => [{ t: 0, x: 540, y: 1300, zoom: 1.08, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('gravitasi'), th = sc.wt('hukum'), tk = sc.wt('kalkulus');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#8fb8e8', c2: '#7aa6dc', spin: 0.12 });
      const headTop = N2.y - N2.s * 420;
      const bonked = lt > tg;
      char(ctx, { ...N2, t: lt, expr: bonked && lt < th ? 'dizzy' : 'smile', headScale: bonked && lt < tg + 0.25 ? 0.92 : 1, squash: bonked && lt < tg + 0.2 ? 0.9 : 1, armL: 0.3, armR: lt > tk ? 2.5 : 0.3, point: 1, shadow: false });
      // the apple falls on his head, then bounces off and lands beside him
      const fall = seg(lt, tg - 0.45, tg), bnc = seg(lt, tg, tg + 0.7);
      let ax = 560, ay = lerp(300, headTop, fall * fall);
      if (bnc > 0) { ax = lerp(560, 840, bnc); ay = lerp(headTop, 1660, bnc) - Math.sin(bnc * Math.PI) * 260; }
      if (fall > 0) B().apple(ctx, { x: ax, y: ay, s: 0.55, t: lt, expr: bnc > 0.95 ? 'laugh' : bnc > 0 ? 'dizzy' : 'shock', squash: bnc > 0 && bnc < 0.1 ? 0.8 : 1 });
      if (bonked && lt < tg + 0.4) T().burst(ctx, 560, headTop - 10, 90, { text: 'TOK!', size: 40, scale: pop(lt, tg, 0.15) });
      if (bonked && lt < th) T().dizzy(ctx, 540, headTop + 40, { t: lt, r: 110 });
      const card = (txt, x, y, q, col) => { if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.beginPath(); ctx.roundRect(-150, -62, 300, 124, 18); root.D.fs(ctx, '#ffffff', root.D.INK, 6); root.D.label(ctx, txt, 0, 4, { size: 52, color: col, stroke: false }); ctx.restore(); };
      card('F = m·a', 270, 900, pop(lt, th - 0.05), '#2f6fd6');
      card('∫ f(x) dx', 810, 900, pop(lt, tk - 0.05), '#c8243c');
      card('GRAVITASI', 540, 760, pop(lt, tg + 0.1), '#2f8a3a');
    },
  });

  // ====================================================================== 3
  const N3 = { ...NEWTON, x: 400, y: 1770, s: 1.05 };
  S.scenes.push({
    id: 'rich', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Tahun 1720, dia kaya raya, dan memimpin percetakan uang kerajaan.',
    shots: (sc) => [{ t: 0, x: 560, y: 1460, zoom: 1.2 }, { t: sc.wt('percetakan') - 0.1, x: 600, y: 1400, zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kaya'), tp = sc.wt('percetakan');
      B().mint(ctx, { t: lt, floor: 1300 });
      const spin = lt * 3;
      B().press(ctx, 790, 1700, 0.9, { spin });
      // freshly struck coins hop off the press
      for (let k = 0; k < 4; k++) { const q = (lt * 0.9 + k / 4) % 1; const x = 790 + lerp(0, 160, q), y = 1640 - Math.sin(q * Math.PI) * 180; root.D.ell(ctx, x, y, 22, 8 + 10 * Math.abs(Math.sin(q * 9))); root.D.fs(ctx, '#f2c94c', root.D.INK, 3); }
      B().coins(ctx, 960, 1790, 1.1, { n: 14 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, armL: 0.3, squash: 1 }], [tk - 0.1, { expr: 'laugh', laugh: true, armL: -0.4, armR: -0.4, squash: 1.06, _d: 0.14 }], [tp - 0.1, { expr: 'smug', laugh: false, armR: 2.2, point: 1, armL: 0.2 }]]);
      char(ctx, { ...N3, t: lt, ...m });
      B().bag(ctx, 200, 1800, 0.9);
      lbl(ctx, '1720', 560, 1010, pop(lt, 0.05), { size: 96 });
      lbl(ctx, 'KEPALA PERCETAKAN UANG', 600, 1110, pop(lt, tp - 0.05), { size: 50, color: '#ffffff' });
    },
  });

  // ====================================================================== 4
  const SPOTS4 = [[150, 1640, 0.78, 0], [330, 1720, 0.84, 1], [540, 1660, 0.8, 2], [740, 1730, 0.86, 3], [930, 1650, 0.78, 4], [440, 1860, 0.95, 5], [680, 1880, 0.95, 6]];
  S.scenes.push({
    id: 'frenzy', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Saat itu, seluruh Inggris tergila-gila saham South Sea Company.',
    say: 'Saat itu, seluruh Inggris tergila-gila saham Saut Si Kompeni.',
    shots: (sc) => [{ t: 0, x: 540, y: 1380, zoom: 1.0 }, { t: sc.wt('tergila') - 0.1, x: 540, y: 1420, zoom: 1.12, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('tergila'), ts = sc.wt('south');
      B().alley(ctx, { t: lt, floor: 1300 });
      crowd(ctx, lt, SPOTS4, lt > tg - 0.1 ? 1.2 : 0.5);
      if (lt > tg) T().speedLines(ctx, 540, 1350, { t: lt, alpha: 0.2, rIn: 560 });
      lbl(ctx, 'SOUTH SEA COMPANY', 540, 1000, pop(lt, ts - 0.05), { size: 64 });
    },
  });

  // ====================================================================== 5
  S.scenes.push({
    id: 'price', trans: { type: 'cut' },
    text: 'Harganya meroket, dari sekitar 128 pound, jadi seribu.',
    say: 'Harganya meroket, dari sekitar 128 paun, jadi seribu.',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('meroket'), ts = sc.wt('seribu');
      B().alley(ctx, { t: lt, floor: 1300, price: '£ ' + Math.round(B().price(seg(lt, tm - 0.2, ts + 0.1) * 6 / 11)) });
      ctx.fillStyle = 'rgba(20,16,12,.45)'; ctx.fillRect(-400, -400, 1880, 2700);
      const q = seg(lt, tm - 0.2, ts + 0.1) * 6 / 11;
      B().chart(ctx, 540, 980, 1.12, { p: Math.max(0.01, q), rocket: true, mark: lt > ts ? 6 : undefined, markText: lt > ts ? '£1.000!' : null, markDx: 150, markDy: 30 });
      lbl(ctx, '£128', 250, 1110, pop(lt, sc.wt('128') - 0.05), { size: 60, color: '#ffffff' });
    },
  });

  // ====================================================================== 6
  const NB = { ...NOBLE, x: 250, y: 1760, s: 1.0 }, MD = { ...MAID, x: 830, y: 1760, s: 0.95, flip: true }, CL = { ...CLERK, x: 540, y: 1640, s: 0.85 };
  S.scenes.push({
    id: 'everyone', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Bangsawan sampai pelayan, semua ikut membeli.',
    shots: (sc) => [{ t: 0, x: 540, y: F(NB, 'bust')[1] - 20, zoom: 1.12 }, { t: sc.wt('membeli') - 0.1, x: 540, y: F(NB, 'bust')[1], zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tn = sc.wt('bangsawan'), tp = sc.wt('pelayan'), tb = sc.wt('membeli');
      B().alley(ctx, { t: lt, floor: 1300 });
      char(ctx, { ...CL, t: lt, expr: lt > tb ? 'laugh' : 'smile', armL: 1.4, armR: 1.4 });
      ctx.beginPath(); ctx.rect(330, 1500, 420, 60); root.D.fs(ctx, '#b07a4a', root.D.INK, 5); // counter
      const qn = ease.outBack(seg(lt, tn - 0.3, tn + 0.1)), qm = ease.outBack(seg(lt, tp - 0.3, tp + 0.1));
      const rush = lt > tb - 0.1 ? 1 : 0;
      if (qn > 0) { const o = { ...NB, x: lerp(-300, NB.x, qn), t: lt, expr: rush ? 'scream' : 'smile', jaw: 1.3, armR: 2.4 + Math.sin(lt * 10) * 0.3 * rush, lean: 0.12 * rush, jump: rush * Math.abs(Math.sin(lt * 9)) * 30 }; char(ctx, o); const [hx, hy] = inHand(o); B().bag(ctx, hx, hy + 60, 0.5); }
      if (qm > 0) { const o = { ...MD, x: lerp(1380, MD.x, qm), t: lt, expr: rush ? 'laugh' : 'smile', armR: 2.4 + Math.sin(lt * 10 + 1) * 0.3 * rush, lean: -0.12 * rush, jump: rush * Math.abs(Math.sin(lt * 9 + 1)) * 30 }; char(ctx, o); const [hx, hy] = inHand(o); B().coins(ctx, hx, hy + 30, 0.5, { n: 6 }); }
      if (rush) T().emanata(ctx, 540, 1100, '!!', { q: seg(lt, tb, tb + 0.2), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 7
  const N7 = { ...NEWTON, x: 540, y: 1770, s: 1.1 };
  S.scenes.push({
    id: 'buy', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Newton juga beli, lalu menjual dengan untung besar.',
    say: 'Nyuton juga beli, lalu menjual dengan untung besar.',
    shots: (sc) => [{ t: 0, ...at(F(N7, 'bust')), zoom: 1.3 }, { t: sc.wt('untung') - 0.1, ...at(F(N7, 'bust')), zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('beli'), tj = sc.wt('menjual'), tu = sc.wt('untung');
      B().alley(ctx, { t: lt, floor: 1300 });
      const m = act(lt, [[0, { expr: 'smirk', armR: 0.3 }], [tb - 0.1, { expr: 'smile', armR: 2.3, _d: 0.14 }], [tj - 0.1, { expr: 'smirk', armR: 1.6 }], [tu - 0.1, { expr: 'laugh', armR: 2.6, armL: 2.4, squash: 1.08, jump: 40, _d: 0.12 }], [tu + 0.35, { jump: 0, squash: 1 }]]);
      const o = { ...N7, t: lt, ...m }; char(ctx, o);
      const [hx, hy] = inHand(o);
      if (lt < tu - 0.1) { if (lt > tb - 0.1) B().cert(ctx, hx + 60, hy - 40, 0.55, { rot: -0.15 }); }
      else { B().bag(ctx, hx + 20, hy + 70, 0.6); for (let k = 0; k < 6; k++) { const q = (lt * 1.2 + k / 6) % 1; root.D.ell(ctx, 300 + k * 90, lerp(700, 1500, q), 22, 8 + 8 * Math.abs(Math.sin(q * 10))); root.D.fs(ctx, '#f2c94c', root.D.INK, 3); } }
      lbl(ctx, '+ UNTUNG', 540, 1010, pop(lt, tu - 0.05), { size: 80, color: '#3fae4a' });
    },
  });

  // ====================================================================== 8
  const N8 = { ...NEWTON, x: 470, y: 1780, s: 1.1 };
  S.scenes.push({
    id: 'smart', trans: { type: 'cut' },
    text: 'Keputusan yang cerdas.',
    shots: () => [{ t: 0, x: 560, y: F(N8, 'bust')[1] - 20, zoom: 1.15, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      char(ctx, { ...N8, t: lt, expr: 'smug', armR: 2.9, point: 1, tilt: -0.1, headScale: 1.12, shadow: false });
      B().apple(ctx, { x: 820, y: 1790, s: 0.7, t: lt, expr: 'smug', look: -1, armL: 2.6, armR: 0.4 });
      lbl(ctx, 'CERDAS ✔', 560, 1010, pop(lt, sc.wt('cerdas') - 0.1), { size: 84, color: '#2f8a3a' });
    },
  });

  // ====================================================================== 9
  const N9 = { ...NEWTON, x: 540, y: 1840, s: 1.1 };
  S.scenes.push({
    id: 'friends', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tapi teman-temannya makin kaya, dan makin kaya.',
    shots: (sc) => [{ t: 0, x: 540, y: 1420, zoom: 1.0 }, { t: sc.wt('makin', 1) - 0.1, ...at(F(N9, 'face')), zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const t1 = sc.wt('makin'), t2 = sc.wt('makin', 1);
      B().alley(ctx, { t: lt, floor: 1300 });
      const grow = Math.min(1, seg(lt, 0, t1 + 0.2) * 0.5 + seg(lt, t2 - 0.2, t2 + 0.5) * 0.5);
      for (const [o, cx, sd] of [[{ ...FRIEND1, x: 230, y: 1700, s: 0.9 }, 120, 1], [{ ...FRIEND2, x: 850, y: 1700, s: 0.9, flip: true }, 960, -1]]) {
        B().coins(ctx, cx, 1720, 0.9 + grow * 0.9, { n: 6 + Math.round(grow * 22) });
        char(ctx, { ...o, t: lt, expr: 'laugh', laugh: true, armL: 2.4, armR: 2.4, jump: Math.abs(Math.sin(lt * 7 + sd)) * 20 });
      }
      const m = act(lt, [[0, { expr: 'smile', look: -1, flush: 0, eyeScale: 1 }], [t1 - 0.1, { expr: 'worried', look: 1 }], [t2 - 0.1, { expr: 'angry', look: 0, flush: 1, eyeScale: 1.3, headScale: 1.15, _d: 0.14 }]]);
      char(ctx, { ...N9, t: lt, ...m, sweat: 1, armL: 0.2, armR: 0.2 });
      if (lt > t2) T().vein(ctx, 600, F(N9, 'face')[1] - 90, { t: lt, s: 1.2 });
    },
  });

  // ====================================================================== 10
  const N10 = { ...NEWTON, x: 470, y: 1730, s: 1.05 };
  S.scenes.push({
    id: 'rebuy', trans: { type: 'cut' },
    text: 'Newton tak tahan, dan membeli lagi, hampir di puncak.',
    say: 'Nyuton tak tahan, dan membeli lagi, hampir di puncak.',
    shots: (sc) => [{ t: 0, ...at(F(N10, 'bust')), zoom: 1.25 }, { t: sc.wt('puncak') - 0.12, x: 560, y: 1200, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tahan'), tb = sc.wt('membeli'), tp = sc.wt('puncak');
      B().alley(ctx, { t: lt, floor: 1300 });
      B().chart(ctx, 600, 950, 0.7, { p: 5.6 / 11, mark: lt > tp - 0.1 ? 5.6 : undefined, markText: lt > tp - 0.1 ? 'PUNCAK?' : null, markDx: 160, markDy: 20 });
      const m = act(lt, [[0, { expr: 'angry', shake: 0.6, armR: 0.3, armL: 0.3 }], [tb - 0.1, { expr: 'determined', shake: 0, armR: 2.5, armL: 2.2, lean: 0.12, _d: 0.12 }], [tp - 0.1, { expr: 'laugh', lean: 0, armR: 2.7, armL: 2.7 }]]);
      const o = { ...N10, t: lt, ...m }; char(ctx, o);
      if (lt > tb - 0.1) { const [hx, hy] = inHand(o); for (let k = 0; k < 3; k++) B().cert(ctx, hx + 40 + k * 30, hy - 50 - k * 14, 0.45, { rot: -0.3 + k * 0.25 }); }
      if (lt < tb) T().emanata(ctx, 620, 1210, '!!', { q: seg(lt, tt, tt + 0.2), t: lt, s: 0.55 });
    },
  });

  // ====================================================================== 11
  const N11 = { ...NEWTON, x: 540, y: 1600, s: 0.95 };
  S.scenes.push({
    id: 'bubble', trans: { type: 'pull', dur: 0.3 },
    text: 'Ternyata, itu cuma gelembung. Dan gelembung itu *pecah*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1240, zoom: 0.95 }, { t: sc.wt('pecah') - 0.1, x: 540, y: 1300, zoom: 1.1, shake: 0.7 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('gelembung'), tp = sc.wt('pecah');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#d8c8f0', c2: '#c8b4e8', spin: 0.1 });
      const popped = lt > tp - 0.05, pq = seg(lt, tp - 0.05, tp + 0.5);
      const float = popped ? 0 : 120 + Math.sin(lt * 2.5) * 30, fallJ = popped ? Math.max(0, 120 * (1 - pq * 3)) : float;
      const o = { ...N11, y: 1760, t: lt, jump: fallJ, expr: popped ? 'shock' : 'smug', eyeScale: popped ? 1.5 : 1, headScale: popped ? 1.2 : 1, squash: popped && pq > 0.3 && pq < 0.5 ? 0.82 : 1, armR: popped ? 2.7 : 2.2, armL: popped ? 2.7 : 0.3, shadow: true };
      char(ctx, o);
      if (!popped) { const [hx, hy] = inHand(o); B().cert(ctx, hx + 40, hy - 50, 0.45, { rot: -0.2 }); }
      B().bubble(ctx, 540, 1760 - 330 - float, 360 * ease.outBack(seg(lt, tg - 0.3, tg + 0.1)) || 1, { t: lt, pop: pq });
      if (popped && pq < 0.9) T().burst(ctx, 540, 1150, 150, { text: 'POP!', size: 70, scale: pop(lt, tp - 0.05, 0.15) });
    },
  });

  // ====================================================================== 12
  const N12 = { ...NEWTON, x: 540, y: 1800, s: 1.1 };
  S.scenes.push({
    id: 'loss', trans: { type: 'cut' },
    text: 'Harga anjlok, dan Newton konon rugi sekitar dua puluh ribu pound.',
    say: 'Harga anjlok, dan Nyuton konon rugi sekitar dua puluh ribu paun.',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 0.95 }, { t: sc.wt('rugi') - 0.1, ...at(F(N12, 'bust')), zoom: 1.2, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('anjlok'), tr = sc.wt('rugi'), td = sc.wt('dua');
      B().alley(ctx, { t: lt, floor: 1300, price: '£ ↓↓↓' });
      ctx.fillStyle = 'rgba(30,10,10,.35)'; ctx.fillRect(-400, -400, 1880, 2700);
      B().chart(ctx, 540, 820, 0.85, { p: lerp(6 / 11, 1, ease.inOut(seg(lt, 0, ta + 0.6))), mark: lt > ta + 0.6 ? 10 : undefined });
      const wig = seg(lt, ta, ta + 1.2), lost = lt > ta;
      const m = act(lt, [[0, { expr: 'worried', jaw: 1 }], [ta - 0.05, { expr: 'scream', jaw: 2, eyeScale: 1.5, headScale: 1.25, armL: 2.8, armR: 2.8, _d: 0.12 }]]);
      char(ctx, { ...N12, hat: lost ? undefined : 'periwig', t: lt, ...m, shake: lost ? 0.6 : 0, sweat: 1 });
      if (wig > 0 && wig < 1) { const [fx, fy] = F(N12, 'face'); B().wigFly(ctx, fx - wig * 380, fy - 120 - Math.sin(wig * Math.PI) * 420 + wig * 200, 1.1, -wig * 5); }
      lbl(ctx, '≈ −£20.000', 540, 1120, pop(lt, td - 0.05), { size: 84, color: '#ff4a4a' });
    },
  });

  // ====================================================================== 13
  const N13 = { ...NEWTON, x: 420, y: 1780, s: 1.05 };
  S.scenes.push({
    id: 'quote', trans: { type: 'pull', dur: 0.3 },
    text: 'Konon dia berkata: aku bisa menghitung gerak benda-benda langit,',
    shots: (sc) => [{ t: 0, x: 520, y: 1180, zoom: 1.1, creep: 0.04 }],
    light: { dx: -1, len: 0.6, alpha: 0.28, tint: '30,30,70', shade: '#b8c0dc' },
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('benda');
      B().study(ctx, { t: lt, floor: 1300, night: true, beam: 0 });
      ctx.fillStyle = 'rgba(20,24,60,.3)'; ctx.fillRect(-400, -400, 1880, 2700);
      // orbits above his head: the "heavenly bodies" he could calculate
      const cx = 600, cy = 860, q = ease.outCubic(seg(lt, 0.2, 1.0));
      if (q > 0) {
        ctx.save(); ctx.globalAlpha = q;
        root.D.ell(ctx, cx, cy, 34, 34); root.D.fs(ctx, '#ffd23f', root.D.INK, 4);
        [[120, 0.9, '#7fb0ff'], [200, 0.55, '#e8845a'], [280, 0.35, '#c8a8ff']].forEach(([r, w, c], k) => {
          ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.38, 0, 0, Math.PI * 2); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
          const a = lt * w + k * 2; root.D.ell(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.38, 16, 16); root.D.fs(ctx, c, root.D.INK, 3);
        });
        ctx.restore();
      }
      char(ctx, { ...N13, t: lt, expr: lt > tb ? 'calm' : 'worried', armR: 2.3, point: 1, look: 0.5, tilt: -0.1 });
    },
  });

  // ====================================================================== 14
  const N14 = { ...NEWTON, x: 540, y: 1860, s: 1.1 };
  const SPOTS14 = [[120, 1620, 0.72, 0], [300, 1590, 0.7, 1], [780, 1590, 0.7, 2], [960, 1620, 0.72, 3], [210, 1760, 0.82, 4], [870, 1760, 0.82, 5]];
  S.scenes.push({
    id: 'punch', trans: { type: 'cut' },
    text: 'tapi tidak bisa menghitung kegilaan *manusia*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1360, zoom: 0.98 }, { t: sc.wt('manusia') - 0.12, ...at(F(N14, 'bust')), zoom: 1.3, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('manusia');
      B().alley(ctx, { t: lt, floor: 1300 });
      crowd(ctx, lt, SPOTS14, 1.4);
      T().speedLines(ctx, 540, 1400, { t: lt, alpha: 0.18, rIn: 520 });
      const m = act(lt, [[0, { expr: 'worried', armL: 0.3, armR: 0.3, headScale: 1 }], [tm - 0.12, { expr: 'dizzy', armL: 2.6, armR: 2.6, headScale: 1.2, squash: 0.94, _d: 0.14 }]]);
      char(ctx, { ...N14, t: lt, ...m, sweat: 1 });
      if (lt > tm - 0.1) T().dizzy(ctx, 540, F(N14, 'face')[1] - 90, { t: lt, r: 120 });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'jenius', type: 'chime', gain: 0.5 },
    { scene: 'hook', word: 'saham', type: 'slideDown', gain: 0.6 },
    { scene: 'who', word: 'gravitasi', type: 'boing', gain: 0.6 },
    { scene: 'who', word: 'hukum', type: 'pop' },
    { scene: 'who', word: 'kalkulus', type: 'pop' },
    { scene: 'rich', word: 'kaya', type: 'pops', dur: 0.8, gain: 0.5 },
    { scene: 'frenzy', at: 0.1, type: 'chatter', sceneDur: true, gain: 0.45 },
    { scene: 'price', word: 'meroket', type: 'slideUp', dur: 1.0, gain: 0.6 },
    { scene: 'price', word: 'seribu', type: 'pop' },
    { scene: 'everyone', word: 'membeli', type: 'scamper', dur: 1.0, gain: 0.5 },
    { scene: 'buy', word: 'untung', type: 'chime', gain: 0.6 },
    { scene: 'smart', word: 'cerdas', type: 'pop' },
    { scene: 'friends', word: 'makin', n: 1, type: 'pops', dur: 0.7, gain: 0.5 },
    { scene: 'rebuy', word: 'membeli', type: 'thump' },
    { scene: 'bubble', word: 'pecah', type: 'pop', gain: 1.0 },
    { scene: 'bubble', word: 'pecah', type: 'thump', offset: 0.3, gain: 0.7 },
    { scene: 'loss', word: 'anjlok', type: 'slideDown', dur: 0.9, gain: 0.6 },
    { scene: 'quote', at: 0.2, type: 'chime', gain: 0.35 },
    { scene: 'punch', word: 'manusia', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', who: 'light', rich: 'light', frenzy: 'action', price: 'action', everyone: 'action', buy: 'light', smart: 'light', friends: 'tense', rebuy: 'action', bubble: 'tense', loss: 'tense', quote: 'calm', punch: 'action' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
