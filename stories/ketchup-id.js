/* =========================================================================
 * stories/ketchup-id.js — "Saus Tomat Dulu Dijual sebagai Obat" (character-driven)
 * Facts (food historian Andrew F. Smith, "The Tomato in America"): early Western
 * "ketchup" was a thin sauce of mushrooms, walnuts or fish; tomato ketchup came
 * later. In 1834 Ohio physician Dr. John Cook Bennett claimed tomatoes could
 * treat diarrhoea, indigestion and jaundice, and promoted tomato preparations.
 * Entrepreneurs followed: Archibald Miles sold "Dr. Miles' Compound Extract of
 * Tomato" pills, rivals launched their own — a "tomato pill war" of adverts.
 * Many pills contained little or no tomato and were mostly laxatives; after
 * newspaper exposés the craze collapsed by around 1850. Tomato ketchup survived
 * as a condiment.
 * Music: house track (STYLE.music.bright). Framing: ENG.focus / K.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const K = () => root.D.tonic, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const tom = (ctx, o) => K().tomato(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const FT = (o, part) => [o.x, o.y - (o.jump || 0) - (part === 'face' ? 210 : 190) * (o.s || 1)]; // tomato centre (mirrors K.focus; packs load after the story)
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const MILES = { robe: '#5a3a2a', trim: '#c9a227', hat: 'stovepipe', mustache: true, tie: '#a8323e', seed: 102 };
  const BENNETT = { robe: '#2f3a4a', trim: '#1c1a20', hat: 'tophat', beard: true, tie: '#f4f0e6', seed: 101 };
  const RIVAL1 = { robe: '#2f5a3a', trim: '#c9a227', hat: 'bowler', mustache: true, tie: '#e8c547', seed: 103 };
  const RIVAL2 = { robe: '#4a2f5a', trim: '#e8c547', hat: 'tophat', beard: true, tie: '#3f7fc4', seed: 104 };
  const FARMER = { robe: '#6a7a4a', trim: '#3a2a1a', hat: 'straw', seed: 105 };
  const LADY = { robe: '#a65d6a', trim: '#f4f0e6', hat: 'bonnet', seed: 106 };
  const BIZ = [{ robe: '#3a3a4a', hat: 'tophat', mustache: true }, { robe: '#4a3a2a', hat: 'bowler', beard: true }, { robe: '#2a3a4a', hat: 'stovepipe' }, { robe: '#5a4a3a', hat: 'bowler', mustache: true }];

  const S = {
    ...root.STYLE.base(),
    id: 'ketchup-id', lang: 'id', title: 'Saus Tomat Dulu Dijual sebagai Obat',
    packs: ['light', 'toon', 'tonic'], voMode: 'continuous', vo: root.VO && root.VO['ketchup-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '70,40,30', shade: '#e8d4c4' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const town = (ctx, lt, o = {}) => K().square(ctx, { t: lt, ground: GY, ...o });
  const shop = (ctx, lt, o = {}) => K().shop(ctx, { t: lt, floor: 1300, ...o });

  // ====================================================================== 1
  const M1 = { ...MILES, x: 400, y: 1760, s: 1.05 }, T1 = { x: 790, y: 1760, s: 0.85 };
  S.scenes.push({
    id: 'hook',
    text: 'Dulu, saus tomat dijual sebagai *obat*.',
    shots: (sc) => [{ t: 0, ...at(F(M1, 'bust')), zoom: 1.4 }, { t: sc.wt('obat') - 0.12, x: 590, y: 1440, zoom: 1.05, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const to = sc.wt('obat');
      town(ctx, lt);
      const m = act(lt, [[0, { expr: 'smile', armR: 2.2, armL: 0.3 }], [to - 0.12, { expr: 'smug', armR: 2.7, squash: 1.06, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...M1, t: lt, ...m });
      const hx = M1.x + M1.s * (48 + Math.sin(m.armR) * 128), hy = M1.y + M1.s * (-225 + Math.cos(m.armR) * 128);
      K().jar(ctx, hx + 10, hy + 40, 0.55, { kind: 'tomato', text: lt > to - 0.12 ? 'OBAT' : 'SAUS TOMAT', textSize: lt > to - 0.12 ? 40 : 24 });
      const q = ease.outBack(seg(lt, to - 0.1, to + 0.25));
      if (q > 0) { tom(ctx, { ...T1, x: lerp(1300, T1.x, q), t: lt, expr: 'proud', mirror: true, armL: 2.6, armR: 0.4, look: -0.8 }); }
      if (lt > to) T().emanata(ctx, T1.x, 1140, '!', { q: seg(lt, to, to + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 2
  const L2 = { ...LADY, x: 540, y: 1600, s: 1.2 };
  S.scenes.push({
    id: 'old', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Awalnya, saus ketchup di Barat bukan dari tomat, tapi jamur, kenari, bahkan ikan.',
    say: 'Awalnya, saus kecap di Barat, bukan dari tomat, tapi jamur, kenari, bahkan ikan.',
    shots: (sc) => [{ t: 0, x: 540, y: 1360, zoom: 1.15 }, { t: sc.wt('ikan') - 0.1, ...at(F(L2, 'face')), zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jamur'), tk = sc.wt('kenari'), ti = sc.wt('ikan');
      shop(ctx, lt);
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3, squash: 1 }], [ti - 0.1, { expr: 'sneer', armL: 2.75, armR: 1.6, squash: 0.92, headScale: 1.15, tilt: -0.15, _d: 0.12 }]]);
      char(ctx, { ...L2, t: lt, ...m, shake: lt > ti ? 0.4 : 0 });
      ctx.beginPath(); ctx.rect(60, 1460, 960, 260); root.D.fs(ctx, '#7a4a24', root.D.INK, 6); ctx.beginPath(); ctx.rect(40, 1440, 1000, 30); root.D.fs(ctx, '#9a6a3c', root.D.INK, 6);
      const qj = pop(lt, tj - 0.1), qk = pop(lt, tk - 0.1), qi = pop(lt, ti - 0.15);
      if (qj > 0) K().jar(ctx, 220, 1450, 0.75 * qj, { kind: 'mushroom', text: 'JAMUR' });
      if (qk > 0) K().jar(ctx, 860, 1450, 0.75 * qk, { kind: 'walnut', text: 'KENARI' });
      if (qi > 0) { K().jar(ctx, 760, 1360, 0.6 * qi, { kind: 'fish', text: 'IKAN', rot: -0.2 }); }
      if (lt > ti + 0.1) T().smoke(ctx, 760, 1120, { t: lt, s: 0.6, n: 4, color: '170,200,140', alpha: 0.7 });
    },
  });

  // ====================================================================== 3
  const B3 = { ...BENNETT, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'doctor', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Lalu tahun 1834, seorang dokter Ohio, John Cook Bennett, membuat klaim besar:',
    say: 'Lalu tahun 1834, seorang dokter Ohio, Jon Kuk Benet, membuat klaim besar:',
    shots: (sc) => [{ t: 0, ...at(F(B3, 'bust')), zoom: 1.3 }, { t: sc.wt('klaim') - 0.1, ...at(F(B3, 'bust')), zoom: 1.55, shake: 0.2 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('john'), tk = sc.wt('klaim');
      shop(ctx, lt);
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, armL: 0.3 }], [tj - 0.1, { expr: 'smirk', armR: 1.2, armL: 0.3 }], [tk - 0.1, { expr: 'determined', armR: 2.9, point: 1, lean: -0.08, squash: 1.06, headScale: 1.12, _d: 0.14 }]]);
      char(ctx, { ...B3, t: lt, ...m });
      const qy = pop(lt, 0.1);
      if (qy > 0) root.D.label(ctx, '1834 · OHIO', 540, F(B3, 'face')[1] - 300, { size: 64, color: '#ffffff', scale: qy, alpha: clamp(qy) });
      const qn = pop(lt, tj - 0.05);
      if (qn > 0) root.D.label(ctx, 'DR. JOHN COOK BENNETT', 540, F(B3, 'face')[1] - 220, { size: 50, color: '#ffd23f', scale: qn, alpha: clamp(qn) });
    },
  });

  // ====================================================================== 4
  const T4 = { x: 600, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'claim', trans: { type: 'cut' },
    text: 'tomat bisa mengobati diare,',
    shots: () => [{ t: 0, ...at(FT(T4, 'body')), zoom: 1.35, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('diare');
      T().sunburst(ctx, 540, 1300, { t: lt, c1: '#ffe08a', c2: '#ffcf5a' });
      const m = act(lt, [[0, { expr: 'proud', jump: 60, squash: 1.1, armL: 0.4, armR: 0.4 }], [0.25, { jump: 0, squash: 0.95 }], [0.45, { squash: 1 }], [td - 0.1, { expr: 'smug', armR: 2.6, point: 1, armL: 0.3, _d: 0.14 }]]);
      tom(ctx, { ...T4, t: lt, ...m, mirror: true });
      const q = pop(lt, td - 0.05);
      if (q > 0) root.D.label(ctx, 'DIARE ✔', 600, FT(T4, 'face')[1] - 230, { size: 80, color: '#2f8a3a', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 5
  const T5 = { x: 540, y: 1720, s: 1.0 };
  S.scenes.push({
    id: 'claim2', trans: { type: 'cut' },
    text: 'gangguan pencernaan, sampai penyakit kuning.',
    shots: () => [{ t: 0, x: 540, y: 1250, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pencernaan'), tk = sc.wt('kuning');
      T().sunburst(ctx, 540, 1300, { t: lt, c1: '#ffe08a', c2: '#ffcf5a' });
      K().board(ctx, 540, 860, 0.95, { title: 'KHASIAT TOMAT', items: [{ text: 'DIARE', on: 1 }, { text: 'PENCERNAAN', on: seg(lt, tp - 0.1, tp + 0.15) }, { text: 'KUNING', on: seg(lt, tk - 0.1, tk + 0.15) }] });
      const nod = Math.abs(Math.sin(lt * 7)) * 20;
      tom(ctx, { ...T5, t: lt, expr: lt > tk ? 'laugh' : 'proud', mirror: true, armR: 2.4, point: 1, armL: 0.3, jump: lt > tk ? nod : 0 });
    },
  });

  // ====================================================================== 6
  const T6 = { x: 540, y: 1720, s: 0.95 };
  S.scenes.push({
    id: 'rush', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Para pengusaha langsung menyerbu.',
    shots: (sc) => [{ t: 0, ...at(FT(T6, 'body')), zoom: 1.3 }, { t: sc.wt('menyerbu') - 0.1, x: 540, y: FT(T6, 'body')[1] - 40, zoom: 0.95, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menyerbu');
      town(ctx, lt);
      const q = ease.outCubic(seg(lt, tm - 0.3, tm + 0.35));
      const placed = [[-1, 170, 1680, 0.85], [1, 910, 1680, 0.85], [-1, 330, 1840, 0.95], [1, 760, 1840, 0.95]];
      placed.forEach(([sd, x, y, s], i) => {
        const xx = lerp(sd < 0 ? -350 : 1430, x, q);
        if (q > 0) { char(ctx, { ...BIZ[i], seed: 110 + i, trim: '#c9a227', x: xx, y, s, t: lt, walk: q < 1, expr: 'laugh', armR: 2.2, flip: sd > 0, lean: q < 1 ? 0.15 * -sd : 0 }); K().bag(ctx, xx + (sd < 0 ? 110 : -110) * s, y - 300 * s, 0.6 * s); }
      });
      const m = act(lt, [[0, { expr: 'proud', squash: 1, armL: 0.3, armR: 0.3 }], [tm - 0.1, { expr: 'shock', squash: 0.85, armL: 2.6, armR: 2.6, eyeScale: 1.5, _d: 0.12 }]]);
      tom(ctx, { ...T6, t: lt, ...m, mirror: true, shake: lt > tm ? 0.4 : 0 });
      if (q > 0.3 && q < 1) T().dust(ctx, 540, 1840, (q - 0.3) / 0.7, { s: 1.2 });
    },
  });

  // ====================================================================== 7
  const M7 = { ...MILES, x: 520, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'miles', trans: { type: 'pull', dur: 0.3 },
    text: 'Archibald Miles menjual pil ekstrak tomat.',
    say: 'Arcibald Mails menjual pil ekstrak tomat.',
    shots: (sc) => [{ t: 0, ...at(F(M7, 'bust')), zoom: 1.35 }, { t: sc.wt('pil') - 0.1, x: 600, y: F(M7, 'bust')[1], zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pil');
      town(ctx, lt, { scroll: 400 });
      const shake = lt > tp ? Math.sin(lt * 30) * 0.15 : 0;
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, armL: 0.3 }], [tp - 0.1, { expr: 'smug', armR: 1.9, armL: 0.3, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...M7, t: lt, ...m });
      const qb = pop(lt, tp - 0.1, 0.2);
      if (qb > 0) K().pillbox(ctx, M7.x + 250, M7.y - 330 + shake * 40, 0.85 * qb, { text: 'PIL TOMAT', sub: 'DR. MILES', rot: shake });
      const q = pop(lt, 0.05);
      if (q > 0) root.D.label(ctx, 'ARCHIBALD MILES', 560, F(M7, 'face')[1] - 300, { size: 50, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 8
  const M8 = { ...MILES, x: 540, y: 1780, s: 1.0 };
  S.scenes.push({
    id: 'rivals', trans: { type: 'cut' },
    text: 'Saingannya ikut bikin pil tomat sendiri.',
    shots: () => [{ t: 0, x: 540, y: F(M8, 'bust')[1] - 30, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('saingannya'), tp = sc.wt('pil');
      town(ctx, lt, { scroll: 400 });
      char(ctx, { ...M8, t: lt, expr: lt > ts + 0.2 ? 'angry' : 'smug', armR: 1.9, look: Math.sin(lt * 3), fume: lt > tp ? 1 : 0 });
      K().pillbox(ctx, M8.x + 210, M8.y - 300, 0.7, { text: 'PIL TOMAT', sub: 'DR. MILES' });
      for (const [o, sd, txt, col] of [[RIVAL1, -1, 'PIL ASLI!', '#2f8a3a'], [RIVAL2, 1, 'PIL SUPER!', '#7a3a6a']]) {
        const q = ease.outBack(seg(lt, ts - 0.1 + (sd > 0 ? 0.25 : 0), ts + 0.3 + (sd > 0 ? 0.25 : 0)));
        if (q <= 0) continue;
        const x = lerp(sd < 0 ? -300 : 1380, sd < 0 ? 200 : 880, q), y = 1820, s = 0.85;
        char(ctx, { ...o, x, y, s, t: lt, expr: 'smirk', armR: 2.5, flip: sd > 0, look: -sd });
        K().pillbox(ctx, x + (sd < 0 ? 1 : -1) * 150, y - 420, 0.55, { text: txt, color: col });
      }
    },
  });

  // ====================================================================== 9
  S.scenes.push({
    id: 'war', trans: { type: 'cut' },
    text: 'Terjadilah perang pil tomat.',
    shots: () => [{ t: 0, x: 540, y: 1300, zoom: 1.0, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('perang');
      T().sunburst(ctx, 540, 1300, { t: lt, c1: '#ff9a7a', c2: '#ff7a5a', spin: 0.4 });
      // cartoon fight cloud with limbs and hats popping out
      const f = Math.floor(lt * 12);
      for (let k = 0; k < 9; k++) { const a = k * 0.7 + f * 0.3, r = 170 + (k % 3) * 40; root.D.ell(ctx, 540 + Math.cos(a) * r * 0.9, 1400 + Math.sin(a) * r * 0.55, 150, 120); root.D.fs(ctx, '#f4ead2', root.D.INK, 6); }
      for (let k = 0; k < 4; k++) { const a = k * 1.6 + f * 0.9; root.D.line(ctx, 540 + Math.cos(a) * 160, 1400 + Math.sin(a) * 100, 540 + Math.cos(a) * 300, 1400 + Math.sin(a) * 200, root.D.INK, 16); root.D.ell(ctx, 540 + Math.cos(a) * 300, 1400 + Math.sin(a) * 200, 18, 18); root.D.fs(ctx, '#fbf8f0', root.D.INK, 5); }
      for (const [k, col, txt] of [[0, '#2f6a8a', 'MILES'], [1, '#2f8a3a', 'ASLI'], [2, '#7a3a6a', 'SUPER']]) { const a = k * 2.1 + lt * 5; K().pillbox(ctx, 540 + Math.cos(a) * 330, 1360 + Math.sin(a) * 260, 0.5, { text: txt, color: col, rot: a }); }
      const q = pop(lt, tp - 0.1);
      if (q > 0) T().burst(ctx, 540, 900, 210, { scale: q, text: 'PERANG!', size: 70, rot: -0.08 });
    },
  });

  // ====================================================================== 10
  const M10 = { ...MILES, x: 540, y: 1460, s: 0.8 };
  S.scenes.push({
    id: 'ads', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Iklannya makin heboh: obat ajaib untuk segala penyakit.',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.05 }, { t: sc.wt('segala') - 0.1, ...at(F(M10, 'bust')), zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('heboh'), ta = sc.wt('ajaib'), ts = sc.wt('segala');
      town(ctx, lt);
      const posters = [[140, 900, -0.08, 'OBAT AJAIB!', ['TOMAT', 'MURNI!'], th], [940, 900, 0.07, 'SEGALA', ['PENYAKIT', 'SEMBUH!'], ta], [540, 640, 0.03, 'PIL TOMAT', ['NO. 1', 'DI OHIO'], ts]];
      posters.forEach(([x, y, r, t1, ls, t0], i) => { const q = pop(lt, t0 - 0.1, 0.2); if (q > 0) K().poster(ctx, x, y, 0.62 * q, { title: t1, lines: ls, rot: r, tomato: i !== 2 }); });
      K().wagon(ctx, 540, 1700, 0.75, { t: lt, banner: 'OBAT AJAIB!', sub: 'PIL TOMAT' });
      char(ctx, { ...M10, t: lt, expr: 'laugh', laugh: lt > ta, armR: 2.7, armL: 2.4, jump: Math.abs(Math.sin(lt * 6)) * 14, shadow: false });
      for (const [k, x] of [[0, 180], [1, 900]]) char(ctx, { ...(k ? FARMER : LADY), x, y: 1900, s: 0.8, t: lt + k, expr: 'laugh', armL: 2.6, armR: 2.6, jump: Math.abs(Math.sin(lt * 7 + k)) * 24 });
    },
  });

  // ====================================================================== 11
  const T11 = { x: 540, y: 1600, s: 0.95 };
  S.scenes.push({
    id: 'twist', trans: { type: 'push', dur: 0.3, focus: [540, 1100] },
    text: 'Tapi ternyata, banyak pil itu hampir tidak mengandung tomat.',
    shots: (sc) => [{ t: 0, x: 540, y: 1180, zoom: 0.95 }, { t: sc.wt('tomat') - 0.1, ...at(FT(T11, 'face')), zoom: 1.4, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('hampir'), tt = sc.wt('tomat');
      ctx.fillStyle = '#2a2a3a'; ctx.fillRect(-400, -400, 1880, 2700);
      const split = ease.outCubic(seg(lt, 0.1, 0.6));
      K().pillCut(ctx, 540, 880, 1.0, { red: lerp(0.3, 0.015, seg(lt, th - 0.2, th + 0.5)) });
      if (split < 1) { ctx.save(); ctx.globalAlpha = 1 - split; root.D.ell(ctx, 540, 880, 262, 172); root.D.fs(ctx, '#fbf6ea', root.D.INK, 8); ctx.restore(); }
      const q = pop(lt, th);
      if (q > 0) { root.D.line(ctx, 590, 860, 760, 700, '#ffffff', 5); root.D.label(ctx, 'TOMAT?', 790, 670, { size: 54, color: '#ff7a5a', scale: q }); }
      const m = act(lt, [[0, { expr: 'proud', armL: 0.3, armR: 0.3 }], [th - 0.1, { expr: 'worried', armR: 1.5 }], [tt - 0.1, { expr: 'shock', armL: 2.6, armR: 2.6, eyeScale: 1.5, jump: 50, squash: 1.1, _d: 0.12 }], [tt + 0.35, { jump: 0, squash: 0.95 }]]);
      tom(ctx, { ...T11, t: lt, ...m, mirror: true, look: lt < th ? 0 : -0.3 });
      if (lt > tt) T().emanata(ctx, 760, FT(T11, 'face')[1] - 220, '?!', { q: seg(lt, tt, tt + 0.25), t: lt, s: 0.65 });
    },
  });

  // ====================================================================== 12
  const F12 = { ...FARMER, x: 380, y: 1760, s: 1.0 };
  S.scenes.push({
    id: 'lax', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Isinya kebanyakan obat pencahar.',
    shots: () => [{ t: 0, x: 600, y: 1430, zoom: 1.05, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pencahar');
      town(ctx, lt, { scroll: 900 });
      K().outhouse(ctx, 850, 1760, 0.9, { door: seg(lt, tp + 0.35, tp + 0.45) });
      const run = ease.inOutCubic(seg(lt, tp - 0.05, tp + 0.4));
      if (run < 1) {
        const m = act(lt, [[0, { expr: 'smile', armR: 1.4 }], [0.5, { expr: 'worried', armR: 0.3, armL: -0.4, squash: 0.96 }], [tp - 0.15, { expr: 'shock', eyeScale: 1.6, headScale: 1.2, squash: 1.1, _d: 0.1 }]]);
        char(ctx, { ...F12, x: lerp(F12.x, 850, run), t: lt * (run > 0 ? 2 : 1), ...m, walk: run > 0, lean: run > 0 ? 0.25 : 0, shake: lt > 0.5 && run === 0 ? 0.5 : 0, sweat: 1 });
        if (run > 0) T().motion(ctx, lerp(F12.x, 850, run) - 80, 1500, { t: lt, len: 260, h: 360, dir: -1, n: 6 });
        if (lt < 0.5) K().pillbox(ctx, F12.x + 160, F12.y - 330, 0.45, { text: 'PIL TOMAT' });
      } else { T().dust(ctx, 850, 1760, seg(lt, tp + 0.35, tp + 0.9), { s: 1.1 }); }
      if (lt > tp + 0.45) T().burst(ctx, 850, 1240, 90, { scale: pop(lt, tp + 0.45, 0.2), text: 'BRAK!', size: 40 });
    },
  });

  // ====================================================================== 13
  S.scenes.push({
    id: 'expose', trans: { type: 'pull', dur: 0.3 },
    text: 'Setelah dibongkar koran, demam pil tomat runtuh sekitar tahun 1850.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.05 }, { t: sc.wt('runtuh') - 0.1, x: 540, y: 1100, zoom: 0.92, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('runtuh'), tt = sc.wt('tahun');
      ctx.fillStyle = '#3a3044'; ctx.fillRect(-400, -400, 1880, 2700);
      const q = ease.outBack(seg(lt, 0, 0.45));
      K().news(ctx, { x: 540, y: 960, s: 1.12 * q, rot: (1 - q) * 4 - 0.03, masthead: 'KABAR OHIO', headline: 'PIL TOMAT CUMA OBAT PENCAHAR!',
        picture: (c) => { K().pillbox(c, 0, 20, 1.1, { text: 'PIL TOMAT' }); root.D.line(c, -150, -110, 150, 130, '#d8333a', 22); root.D.line(c, 150, -110, -150, 130, '#d8333a', 22); } });
      const fall = ease.inCubic(seg(lt, tr - 0.1, tr + 0.6));
      for (let k = 0; k < 5; k++) if (fall > 0) K().pillbox(ctx, 160 + k * 190, lerp(-150, 2300, fall * (0.8 + (k % 3) * 0.1)), 0.45, { text: 'PIL', rot: fall * 4 + k });
      const qy = pop(lt, tt - 0.05);
      if (qy > 0) root.D.label(ctx, '± 1850', 540, 430, { size: 96, color: '#ffd23f', scale: qy, alpha: clamp(qy) });
    },
  });

  // ====================================================================== 14
  const T14 = { x: 540, y: 1740, s: 1.05 };
  S.scenes.push({
    id: 'survive', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Tapi saus tomatnya bertahan.',
    light: { dx: 1, len: 0.9, alpha: 0.3, tint: '80,30,40', shade: '#e2b7a0' },
    shots: (sc) => [{ t: 0, ...at(FT(T14, 'body')), zoom: 1.3 }, { t: sc.wt('bertahan') - 0.1, ...at(FT(T14, 'body')), zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bertahan');
      town(ctx, lt, { sky: ['#e2875a', '#f2b980', '#f7dfb0'], sunX: 200, sunY: 1000 });
      ctx.fillStyle = 'rgba(255,120,60,.12)'; ctx.fillRect(-400, -400, 1880, 2700);
      const m = act(lt, [[0, { expr: 'embarrassed', armL: 0.2, armR: 0.2, squash: 0.92 }], [tb - 0.1, { expr: 'proud', armL: 2.4, armR: 0.3, squash: 1.08, jump: 40, _d: 0.14 }], [tb + 0.3, { jump: 0, squash: 1 }]]);
      tom(ctx, { ...T14, t: lt, ...m, mirror: false, sweat: lt < tb ? 1 : 0 });
      const q = pop(lt, tb - 0.05);
      if (q > 0) { K().jar(ctx, T14.x + 190, T14.y - 40, 0.55 * q, { kind: 'tomato', text: 'SAUS TOMAT', textSize: 22 }); root.D.label(ctx, 'BERTAHAN ✔', 540, FT(T14, 'face')[1] - 250, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q) }); }
    },
  });

  // ====================================================================== 15
  const T15 = { x: 560, y: 1760, s: 1.0 };
  S.scenes.push({
    id: 'punch', trans: { type: 'cut' },
    text: 'Obat ajaib abad kesembilan belas itu sekarang dicocol pakai kentang *goreng*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1360, zoom: 1.0 }, { t: sc.wt('goreng') - 0.12, ...at(FT(T15, 'face')), zoom: 1.45, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tc = sc.wt('dicocol'), tg = sc.wt('goreng');
      T().sunburst(ctx, 540, 1300, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      K().fries(ctx, 210, 1840, 0.9);
      K().bottle(ctx, 900, 1840, 0.8, { rot: 0.05 });
      const dip = ease.outCubic(seg(lt, tc - 0.1, tc + 0.4));
      const m = act(lt, [[0, { expr: 'proud', armR: 0.4, armL: 0.4 }], [tc - 0.1, { expr: 'smug', armR: 2.3, armL: 0.4, _d: 0.14 }], [tg - 0.12, { expr: 'laugh', armR: 2.6, squash: 1.08, jump: 30, _d: 0.12 }]]);
      tom(ctx, { ...T15, t: lt, ...m });
      // the fry in the tomato's hand, ketchup-dipped tip
      const hx = T15.x + 108 + Math.sin(m.armR) * 100, hy = T15.y - (m.jump || 0) - 190 + Math.cos(m.armR) * 100;
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.5);
      ctx.beginPath(); ctx.rect(-12, -150, 24, 150); root.D.fs(ctx, '#f2c94c', root.D.INK, 4);
      if (dip > 0) { ctx.beginPath(); ctx.rect(-12, -150, 24, 50 * dip); root.D.fs(ctx, '#d8333a', root.D.INK, 4); }
      ctx.restore();
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'obat', type: 'pop' },
    { scene: 'old', word: 'jamur', type: 'pop', gain: 0.6 },
    { scene: 'old', word: 'kenari', type: 'pop', gain: 0.6 },
    { scene: 'old', word: 'ikan', type: 'boing', gain: 0.5 },
    { scene: 'doctor', word: 'klaim', type: 'chime', gain: 0.5 },
    { scene: 'claim', at: 0, type: 'boing', gain: 0.4 },
    { scene: 'claim', word: 'diare', type: 'pop' },
    { scene: 'claim2', word: 'pencernaan', type: 'pop', gain: 0.7 },
    { scene: 'claim2', word: 'kuning', type: 'pop', gain: 0.7 },
    { scene: 'rush', word: 'menyerbu', type: 'steps', dur: 1.0, gain: 0.7 },
    { scene: 'miles', word: 'pil', type: 'pop' },
    { scene: 'rivals', word: 'saingannya', type: 'whoosh', gain: 0.5 },
    { scene: 'war', at: 0, type: 'chatter', dur: 1.2, gain: 0.45 },
    { scene: 'war', word: 'perang', type: 'thump' },
    { scene: 'ads', word: 'heboh', type: 'pops', dur: 0.8, gain: 0.5 },
    { scene: 'twist', word: 'tomat', type: 'slideUp', gain: 0.5 },
    { scene: 'lax', word: 'pencahar', type: 'scamper', dur: 0.5, gain: 0.7 },
    { scene: 'lax', word: 'pencahar', type: 'thump', offset: 0.4, gain: 0.8 },
    { scene: 'expose', word: 'runtuh', type: 'slideDown', gain: 0.5 },
    { scene: 'survive', word: 'bertahan', type: 'chime', gain: 0.5 },
    { scene: 'punch', word: 'goreng', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', old: 'light', doctor: 'light', claim: 'action', claim2: 'action', rush: 'action', miles: 'light', rivals: 'tense', war: 'action', ads: 'action', twist: 'tense', lax: 'light', expose: 'calm', survive: 'calm', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
