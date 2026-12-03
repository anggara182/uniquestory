/* =========================================================================
 * stories/dexter-id.js — "Orang Paling Bodoh yang Selalu Untung" (character-driven)
 * Facts: Timothy Dexter (1747–1806), Newburyport, Massachusetts — poorly
 * educated and eccentric; got rich buying nearly worthless Continental paper
 * money that the new federal government later redeemed. Rival merchants gave
 * him deliberately bad advice. By his own (boastful) accounts: coal shipped to
 * Newcastle arrived during a miners' strike and sold; bed-warming pans sold in
 * the West Indies as molasses ladles. He styled himself "Lord" Timothy Dexter.
 * His 1802 book "A Pickle for the Knowing Ones" had almost no punctuation; the
 * second edition added a page of punctuation marks for readers to "pepper and
 * salt it as they please". Trade tales are told with "konon" / "menurut
 * ceritanya sendiri". Music: house `bright`. Framing: ENG.focus + --guides.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const X = () => root.D.dexter, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  const tag = (ctx, txt, x, y, q, o = {}) => { if (q > 0) root.D.label(ctx, txt, x, y, { size: o.size || 76, color: o.color || '#ffd23f', scale: q, alpha: clamp(q) }); };

  const DEX = { robe: '#7a4a8a', trim: '#f2c94c', hat: 'tricorne', seed: 101 };
  const LORD = { ...DEX, robe: '#8a2a6a', hat: 'plume', wide: true };
  const M1 = { robe: '#2f3a5a', trim: '#c9c4b8', hat: 'wigtri', seed: 102 };
  const M2 = { robe: '#4a3a2e', trim: '#c9c4b8', hat: 'wigtri', wide: true, mustache: true, seed: 103 };
  const MINER = (seed) => ({ robe: '#3a3a42', trim: '#26262c', hat: 'worker', seed });
  const BUYER = { robe: '#e8e2d0', trim: '#7a4a2a', hat: 'planter', mustache: true, seed: 120 };

  const S = {
    ...root.STYLE.base(),
    id: 'dexter-id', lang: 'id', title: 'Orang Paling Bodoh yang Selalu Untung',
    packs: ['light', 'toon', 'dexter'], voMode: 'continuous', vo: root.VO && root.VO['dexter-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '50,40,70', shade: '#dcd4e4' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const port = (ctx, lt, o = {}) => X().harbour(ctx, { t: lt, ground: GY, ...o });
  /** merchant pair at the frame sides: laugh before t0, shock after */
  const rivals = (ctx, lt, t0, o = {}) => {
    const shocked = t0 !== null && lt > t0;
    const y = o.y ?? 1740, s = o.s ?? 0.9, xl = o.xl ?? 210, xr = o.xr ?? 870;
    char(ctx, { ...M1, x: xl, y, s, t: lt, expr: shocked ? 'shock' : 'laugh', laugh: !shocked, eyeScale: shocked ? 1.6 : 1, jaw: shocked ? 1.8 : 1, armR: shocked ? 2.7 : 1.6, armL: shocked ? 2.7 : 0.2, point: shocked ? 0 : 1, look: 1, jump: shocked ? 20 : 0 });
    char(ctx, { ...M2, x: xr, y, s, t: lt + 0.3, expr: shocked ? 'shock' : 'laugh', laugh: !shocked, eyeScale: shocked ? 1.6 : 1, jaw: shocked ? 1.8 : 1, armR: shocked ? 2.7 : 1.6, armL: shocked ? 2.7 : 0.3, point: shocked ? 0 : 1, look: -1, flip: true, jump: shocked ? 20 : 0 });
  };
  const coinRain = (ctx, lt, t0, cx, cy, n = 14) => {
    for (let k = 0; k < n; k++) {
      const q = (lt - t0) * 1.3 - k * 0.05; if (q <= 0 || q > 1.4) continue;
      const x = cx + (root.ENG.rnd(k * 3.3) - 0.5) * 700, y = cy - 500 + q * q * 900;
      root.D.ell(ctx, x, y, 26, 26 * Math.abs(Math.cos(lt * 8 + k))); root.D.fs(ctx, '#f2c94c', root.D.INK, 4);
    }
  };

  // ====================================================================== 1
  const D1 = { ...DEX, x: 540, y: 1720, s: 1.05 };
  S.scenes.push({
    id: 'hook',
    text: 'Ini orang paling bodoh di Amerika… tapi dia selalu *untung*.',
    say: 'Ini orang paling bodoh di Amerika, tapi dia selalu untung.',
    shots: (sc) => [{ t: 0, ...at(F(D1, 'bust')), zoom: 1.2 }, { t: sc.wt('untung') - 0.12, x: 540, y: F(D1, 'body')[1] - 20, zoom: 1.0, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bodoh'), tu = sc.wt('untung');
      port(ctx, lt);
      rivals(ctx, lt, tu - 0.05);
      const m = act(lt, [[0, { expr: 'smile', tilt: 0, armR: 0.3, armL: 0.3, look: 0 }], [tb - 0.1, { expr: 'laugh', tilt: -0.2, look: 0.8, headScale: 1.15, _d: 0.14 }], [tu - 0.12, { expr: 'laugh', laugh: true, armL: 2.6, armR: 2.6, jump: 40, headScale: 1.1, tilt: 0 }]]);
      char(ctx, { ...D1, t: lt, ...m });
      if (lt > tb && lt < tu - 0.12) T().emanata(ctx, 700, 1180, '?', { q: seg(lt, tb, tb + 0.25), t: lt, s: 0.6 });
      if (lt > tu - 0.1) coinRain(ctx, lt, tu - 0.1, 540, 1300);
    },
  });

  // ====================================================================== 2
  const D2 = { ...DEX, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'who', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Namanya Timothy Dexter.',
    say: 'Namanya Timoti Dekster.',
    shots: () => [{ t: 0, ...at(F(D2, 'bust')), zoom: 1.4, creep: 0.06 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('timothy');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#c9a0e0', c2: '#b88ad4', spin: 0.12 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, tilt: 0 }], [td - 0.05, { expr: 'laugh', armR: 2.9, tilt: -0.1, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...D2, t: lt, ...m, shadow: false });
      tag(ctx, 'TIMOTHY DEXTER', 540, F(D2, 'face')[1] - 250, pop(lt, td - 0.05), { size: 64, color: '#ffffff' });
      if (lt > td) T().emanata(ctx, 770, 1240, '✦', { q: seg(lt, td, td + 0.2), t: lt, s: 0.5, color: '#ffd23f' });
    },
  });

  // ====================================================================== 3
  const D3 = { ...DEX, x: 430, y: 1740, s: 1.05 };
  S.scenes.push({
    id: 'money', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dia memborong uang kertas perang yang hampir tak bernilai.',
    shots: (sc) => [{ t: 0, x: 540, y: F(D3, 'bust')[1] - 30, zoom: 1.2 }, { t: sc.wt('hampir') - 0.1, x: 540, y: F(D3, 'body')[1] - 40, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('memborong'), th = sc.wt('hampir');
      port(ctx, lt, { housesLeft: true });
      for (let k = 0; k < 7; k++) { // bundle tower grows next to him
        const q = pop(lt, tb + k * 0.12, 0.2);
        if (q > 0) X().money(ctx, 700, 1700 - k * 70, 0.85 * q, { rot: (k % 2 - 0.5) * 0.12 });
      }
      char(ctx, { ...D3, t: lt, expr: 'laugh', armR: 1.2, armL: 0.3, look: 0.8, tilt: -0.08 });
      if (lt > th) rivals(ctx, lt, null, { xl: 150, xr: 950, s: 0.75, y: 1660 });
      tag(ctx, '≈ TAK BERNILAI', 540, 1030, pop(lt, th - 0.05), { size: 70, color: '#ffffff' });
    },
  });

  // ====================================================================== 4
  const D4 = { ...DEX, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'rich', trans: { type: 'cut' },
    text: 'Lalu pemerintah baru menebusnya, dan Dexter mendadak kaya.',
    say: 'Lalu pemerintah baru menebusnya, dan Dekster mendadak kaya.',
    shots: (sc) => [{ t: 0, x: 540, y: F(D4, 'bust')[1] - 40, zoom: 1.15 }, { t: sc.wt('kaya') - 0.1, ...at(F(D4, 'bust')), zoom: 1.35, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menebusnya'), tk = sc.wt('kaya');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const gold = seg(lt, tm - 0.1, tm + 0.6);
      for (let k = 0; k < 4; k++) X().money(ctx, k % 2 ? 860 : 220, 1260 + Math.floor(k / 2) * 230, 0.8, { gold, rot: (k % 2 - 0.5) * 0.2 });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3 }], [tk - 0.1, { expr: 'laugh', laugh: true, armL: 2.7, armR: 2.7, jump: 50, squash: 1.1, _d: 0.12 }], [tk + 0.35, { jump: 0, squash: 0.96 }]]);
      char(ctx, { ...D4, t: lt, ...m, shadow: false });
      if (lt > tk - 0.1) { coinRain(ctx, lt, tk - 0.1, 540, 1200, 18); tag(ctx, 'KAYA!', 540, F(D4, 'face')[1] - 260, pop(lt, tk - 0.05), { size: 100 }); }
    },
  });

  // ====================================================================== 5
  const L5 = { ...M1, x: 350, y: 1760, s: 1.0 }, R5 = { ...M2, x: 740, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'mock', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Para pedagang iri, dan sengaja memberinya saran terburuk.',
    shots: (sc) => [{ t: 0, x: 545, y: F(L5, 'bust')[1], zoom: 1.3 }, { t: sc.wt('terburuk') - 0.1, x: 545, y: F(L5, 'face')[1] + 60, zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const ti = sc.wt('iri'), tt = sc.wt('terburuk');
      port(ctx, lt, { scroll: 400 });
      const turn = lt > tt - 0.1;
      const a = act(lt, [[0, { expr: 'frown', lean: 0 }], [ti - 0.1, { expr: 'sneer', lean: 0.12, _d: 0.14 }], [tt - 0.1, { expr: 'smug', lean: 0, headScale: 1.15, look: 0 }]]);
      char(ctx, { ...L5, t: lt, ...a, look: turn ? 0.2 : 1, armR: turn ? 2.4 : 2.2, point: turn ? 1 : 0, flush: lt > ti && !turn ? 0.4 : 0 });
      char(ctx, { ...R5, t: lt, ...a, lean: -(a.lean || 0), look: turn ? 0.2 : 1, armR: turn ? 1.6 : 2.3, flush: lt > ti && !turn ? 0.4 : 0 });
      if (lt > ti - 0.1 && !turn) T().vein(ctx, 545, F(L5, 'face')[1] - 160, { t: lt, s: 1 });
      tag(ctx, 'SARAN TERBURUK', 545, F(L5, 'face')[1] - 250, pop(lt, tt - 0.05), { size: 64, color: '#ffffff' });
    },
  });

  // ====================================================================== 6
  const D6 = { ...DEX, x: 600, y: 1760, s: 1.0 };
  S.scenes.push({
    id: 'coal', trans: { type: 'pull', dur: 0.3 },
    text: 'Kirim batu bara ke Newcastle, kota tambang batu bara Inggris.',
    say: 'Kirim batu bara ke Nyukasel, kota tambang batu bara Inggris.',
    shots: (sc) => [{ t: 0, x: 480, y: 1250, zoom: 1.0 }, { t: sc.wt('kota') - 0.1, ...at(F(D6, 'bust')), zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const tn = sc.wt('newcastle'), tk = sc.wt('kota');
      port(ctx, lt, { housesLeft: true });
      const sail = seg(lt, tn - 0.2, tk + 1.2);
      X().ship(ctx, lerp(300, -60, sail), 1150, 0.6, { t: lt, cargo: true });
      char(ctx, { ...D6, t: lt, expr: 'laugh', armR: 2.5 + Math.sin(lt * 10) * 0.25, armL: 0.3, look: -0.8 });
      char(ctx, { ...M1, x: 880, y: 1700, s: 0.85, t: lt, expr: 'laugh', laugh: true, armR: 1.3, look: -1, flip: true });
      tag(ctx, '→ NEWCASTLE', 480, 640, pop(lt, tn - 0.05), { size: 70, color: '#ffffff' });
      if (lt > tk) T().emanata(ctx, 880, 1240, '?!', { q: seg(lt, tk, tk + 0.25), t: lt, s: 0.55 });
    },
  });

  // ====================================================================== 7
  const MN = { ...MINER(111), x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'strike', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Menurut ceritanya sendiri, kapalnya tiba saat para penambang mogok. Laku keras.',
    shots: (sc) => [{ t: 0, ...at(F(MN, 'bust')), zoom: 1.15 }, { t: sc.wt('laku') - 0.1, ...at(F(MN, 'bust')), zoom: 1.35, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mogok'), tl = sc.wt('laku');
      X().coaltown(ctx, { t: lt, ground: GY });
      const sq = pop(lt, tm - 0.1);
      if (sq > 0) { X().sign(ctx, 300, 1300, 1.1 * sq, 'MOGOK', { rot: -0.1 + Math.sin(lt * 5) * 0.06 }); X().sign(ctx, 780, 1320, 1.1 * sq, 'MOGOK', { rot: 0.1 - Math.sin(lt * 5) * 0.06 }); }
      for (const sx of [380, 700]) X().sack(ctx, sx, 1700, 0.8);
      const m = act(lt, [[0, { expr: 'worried', armL: 0.3, armR: 0.3, shake: 0.3 }], [tl - 0.1, { expr: 'laugh', laugh: true, armL: 2.6, armR: 2.6, jump: 40, shake: 0, _d: 0.12 }]]);
      char(ctx, { ...MN, t: lt, ...m });
      tag(ctx, 'LAKU KERAS!', 540, F(MN, 'face')[1] - 260, pop(lt, tl - 0.05), { size: 84 });
      if (lt > tl) coinRain(ctx, lt, tl, 540, 1250, 10);
    },
  });

  // ====================================================================== 8
  const D8 = { ...DEX, x: 430, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'pans', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Lalu, jual penghangat ranjang ke Karibia yang panas.',
    shots: (sc) => [{ t: 0, x: 560, y: F(D8, 'bust')[1] - 20, zoom: 1.2 }, { t: sc.wt('panas') - 0.1, x: 560, y: F(D8, 'bust')[1] - 20, zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('penghangat'), tk = sc.wt('karibia');
      port(ctx, lt, { scroll: 800 });
      char(ctx, { ...M2, x: 820, y: 1740, s: 1.0, t: lt, expr: 'laugh', laugh: true, armL: -0.4, armR: -0.4, tilt: -0.15, flip: true, look: -1 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.4 }], [tp - 0.1, { expr: 'laugh', armR: 2.2, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...D8, t: lt, ...m, look: 0.6 });
      if (lt > tp - 0.1) { // pan raised in the right hand
        const a = m.armR, hx = D8.x + D8.s * (48 + Math.sin(a) * 128), hy = D8.y + D8.s * (-225 + Math.cos(a) * 128);
        X().pan(ctx, hx, hy - 60, 0.9 * pop(lt, tp - 0.1), -0.25);
      }
      tag(ctx, 'KE KARIBIA ☀', 560, 980, pop(lt, tk - 0.05), { size: 70, color: '#ffffff' });
    },
  });

  // ====================================================================== 9
  const B9 = { ...BUYER, x: 400, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'ladle', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Ternyata laku juga. Konon, jadi sendok sirup tebu.',
    shots: (sc) => [{ t: 0, x: 560, y: 1480, zoom: 1.2 }, { t: sc.wt('sendok') - 0.1, x: 560, y: F(B9, 'bust')[1] - 20, zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('laku'), ts = sc.wt('sendok');
      X().plantation(ctx, { t: lt, ground: GY });
      X().vat(ctx, 720, 1760, 1.0, { t: lt });
      const scoop = lt > ts - 0.1 ? (Math.sin((lt - ts) * 5) * 0.5 + 0.5) : 0;
      const m = act(lt, [[0, { expr: 'smile', armR: 1.2 }], [tl - 0.1, { expr: 'laugh', armR: 1.6, _d: 0.14 }], [ts - 0.1, { expr: 'laugh', laugh: true, headScale: 1.1 }]]);
      char(ctx, { ...B9, t: lt, ...m, armR: 1.4 + scoop * 0.6, look: 0.6 });
      const a = 1.4 + scoop * 0.6, hx = B9.x + B9.s * (48 + Math.sin(a) * 128), hy = B9.y + B9.s * (-225 + Math.cos(a) * 128);
      X().pan(ctx, hx + 180, hy - 40 + scoop * 40, 0.75, -1.9 + scoop * 0.3, { molasses: lt > ts - 0.1 });
      tag(ctx, 'SENDOK SIRUP!', 560, F(B9, 'face')[1] - 260, pop(lt, ts - 0.05), { size: 76 });
    },
  });

  // ====================================================================== 10
  const D10 = { ...LORD, x: 540, y: 1780, s: 1.1 };
  S.scenes.push({
    id: 'lord', trans: { type: 'pull', dur: 0.3 },
    text: 'Dexter pun menjuluki dirinya sendiri: Lord.',
    say: 'Dekster pun menjuluki dirinya sendiri, Lord.',
    shots: (sc) => [{ t: 0, x: 540, y: F(D10, 'body')[1] - 40, zoom: 1.05 }, { t: sc.wt('lord') - 0.1, ...at(F(D10, 'bust')), zoom: 1.4, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('lord');
      X().mansion(ctx, { t: lt, ground: 1300 });
      if (lt > tl - 0.1) T().speedLines(ctx, 540, F(D10, 'bust')[1], { t: lt, alpha: 0.2, rIn: 420, color: '#ffd23f' });
      rivals(ctx, lt, null, { xl: 160, xr: 920, s: 0.85, y: 1760 });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3, squash: 1 }], [tl - 0.1, { expr: 'smug', armL: -0.5, armR: 2.8, squash: 1.1, headScale: 1.15, _d: 0.14 }]]);
      char(ctx, { ...D10, t: lt, ...m });
      tag(ctx, 'LORD DEXTER', 540, F(D10, 'face')[1] - 300, pop(lt, tl - 0.05), { size: 88 });
    },
  });

  // ====================================================================== 11
  const D11 = { ...LORD, x: 300, y: 1700, s: 0.95 };
  S.scenes.push({
    id: 'book', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Dia bahkan menulis buku, hampir tanpa tanda baca.',
    shots: (sc) => [{ t: 0, x: 540, y: 1180, zoom: 1.0 }, { t: sc.wt('tanpa') - 0.1, x: 560, y: 1100, zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('buku'), tt = sc.wt('tanpa');
      ctx.fillStyle = '#4a3a30'; ctx.fillRect(-400, -400, 1880, 2700);
      X().book(ctx, 620, 1000, 0.95 * pop(lt, tb - 0.2, 0.35), { mode: 'plain', rot: 0.03 });
      char(ctx, { ...D11, t: lt, expr: 'laugh', armR: 1.9 + Math.sin(lt * 9) * 0.15, look: 1, tilt: -0.08 });
      tag(ctx, 'TANPA TITIK & KOMA', 600, 600, pop(lt, tt - 0.05), { size: 60, color: '#ffffff' });
    },
  });

  // ====================================================================== 12
  const R12 = { robe: '#3f6a8a', trim: '#e8c547', hat: 'tricorne', seed: 131, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'complain', trans: { type: 'cut' },
    text: 'Pembaca protes.',
    shots: () => [{ t: 0, ...at(F(R12, 'bust')), zoom: 1.3, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('protes');
      ctx.fillStyle = '#5a4a40'; ctx.fillRect(-400, -400, 1880, 2700);
      T().speedLines(ctx, 540, F(R12, 'bust')[1], { t: lt, alpha: 0.18, rIn: 380 });
      for (const [x, sd, k] of [[250, 132, 1], [830, 133, -1]]) char(ctx, { robe: k > 0 ? '#6a4a3a' : '#4a5a3a', trim: '#e8c547', hat: 'wigtri', seed: sd, x, y: 1700, s: 0.85, t: lt, expr: 'dizzy', armL: 2.2, armR: 2.2, flip: k < 0, shake: 0.4 });
      const m = act(lt, [[0, { expr: 'worried', armL: 1.4, armR: 1.4 }], [tp - 0.1, { expr: 'scream', jaw: 2, eyeScale: 1.5, headScale: 1.25, armL: 2.8, armR: 2.8, _d: 0.12 }]]);
      char(ctx, { ...R12, t: lt, ...m, shake: lt > tp ? 0.7 : 0 });
      if (lt > tp) T().emanata(ctx, 540, F(R12, 'face')[1] - 260, '?!', { q: seg(lt, tp, tp + 0.2), t: lt, s: 0.8 });
    },
  });

  // ====================================================================== 13
  S.scenes.push({
    id: 'fix', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Jadi di edisi kedua, dia menambah satu halaman penuh tanda baca.',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.0 }, { t: sc.wt('halaman') - 0.1, x: 540, y: 1000, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const te = sc.wt('edisi'), th = sc.wt('halaman');
      ctx.fillStyle = '#4a3a30'; ctx.fillRect(-400, -400, 1880, 2700);
      const flip = lt > th - 0.1;
      X().book(ctx, 540, 1000, 1.0, { mode: flip ? 'punct' : 'plain', rot: -0.02 });
      tag(ctx, 'EDISI KEDUA', 540, 560, pop(lt, te - 0.05), { size: 70, color: '#ffffff' });
      const pk = ease.outBack(seg(lt, th - 0.2, th + 0.2));
      if (pk > 0) char(ctx, { ...LORD, x: lerp(1300, 810, pk), y: 1520, s: 0.85, t: lt, expr: 'smug', armR: 2.4, point: 1, look: -1, flip: true });
    },
  });

  // ====================================================================== 14
  const D14 = { ...LORD, x: 540, y: 1780, s: 1.1 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Tanda bacanya? Silakan taburi sendiri, sesuka *hati*.',
    shots: (sc) => [{ t: 0, x: 540, y: F(D14, 'bust')[1] - 40, zoom: 1.15 }, { t: sc.wt('hati') - 0.12, ...at(F(D14, 'bust')), zoom: 1.4, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('taburi'), th = sc.wt('hati');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#c9a0e0', c2: '#b88ad4', spin: 0.15 });
      const shake = lt > tt - 0.1 ? Math.sin(lt * 18) * 0.25 : 0;
      const m = act(lt, [[0, { expr: 'smile', armR: 0.4 }], [tt - 0.1, { expr: 'laugh', armR: 2.3, _d: 0.14 }], [th - 0.12, { expr: 'smug', armR: 2.3, headScale: 1.15, squash: 1.06 }]]);
      char(ctx, { ...D14, t: lt, ...m, armR: m.armR + shake * 0.3, shadow: false });
      if (lt > tt - 0.1) {
        const a = m.armR + shake * 0.3, hx = D14.x + D14.s * (48 + Math.sin(a) * 128), hy = D14.y + D14.s * (-225 + Math.cos(a) * 128);
        X().shaker(ctx, hx + 20, hy - 70, 0.7, Math.PI * 0.85 + shake);
        const P = '.,;:!?';
        for (let k = 0; k < 14; k++) { // punctuation falling like salt
          const q = ((lt - tt) * 1.2 + k / 14) % 1; if (lt - tt < k * 0.05) continue;
          root.D.label(ctx, P[k % P.length], hx + 30 + (root.ENG.rnd(k * 1.7) - 0.5) * 160, hy - 30 + q * 520, { size: 54, color: '#1c1a20', alpha: 1 - q * 0.6 });
        }
      }
      if (lt > th) T().burst(ctx, 820, F(D14, 'face')[1] - 120, 56, { scale: pop(lt, th, 0.2), text: '♥', size: 44, inner: false, color: '#ffffff', textColor: '#d8333a' });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'bodoh', type: 'boing', gain: 0.5 },
    { scene: 'hook', word: 'untung', type: 'chime', gain: 0.6 },
    { scene: 'who', word: 'timothy', type: 'pop' },
    { scene: 'money', word: 'memborong', type: 'pops', dur: 0.9, gain: 0.5 },
    { scene: 'rich', word: 'kaya', type: 'chime', gain: 0.6 },
    { scene: 'mock', word: 'terburuk', type: 'pop' },
    { scene: 'coal', word: 'newcastle', type: 'whoosh', gain: 0.5 },
    { scene: 'strike', word: 'mogok', type: 'thump' },
    { scene: 'strike', word: 'laku', type: 'chime', gain: 0.6 },
    { scene: 'pans', word: 'penghangat', type: 'clang', gain: 0.35 },
    { scene: 'ladle', word: 'sendok', type: 'pop' },
    { scene: 'lord', word: 'lord', type: 'gong', gain: 0.45 },
    { scene: 'book', word: 'buku', type: 'brush', dur: 0.5, gain: 0.5 },
    { scene: 'complain', word: 'protes', type: 'boing', gain: 0.5 },
    { scene: 'fix', word: 'halaman', type: 'pops', dur: 0.6, gain: 0.5 },
    { scene: 'punch', word: 'taburi', type: 'pops', dur: 1.0, gain: 0.4 },
    { scene: 'punch', word: 'hati', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', who: 'light', money: 'light', rich: 'action', mock: 'tense', coal: 'light', strike: 'action', pans: 'light', ladle: 'light', lord: 'action', book: 'light', complain: 'tense', fix: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
