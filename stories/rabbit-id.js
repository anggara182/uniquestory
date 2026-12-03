/* =========================================================================
 * stories/rabbit-id.js — "Napoleon Diserang Kelinci" (character-driven)
 * Source: the memoirs of General Paul Thiébault (anecdote, told as such).
 * July 1807, after the Treaties of Tilsit, Napoleon wanted a celebratory rabbit
 * hunt; his chief of staff Louis-Alexandre Berthier organised it and had
 * rabbits gathered in cages (hundreds; some retellings say up to ~3,000).
 * When released, the rabbits charged the emperor instead of fleeing, swarmed
 * his legs and climbed him; whips and sticks failed; Napoleon retreated to his
 * carriage, the rabbits outflanked the party and even jumped into the carriage;
 * he drove off. Berthier had bought TAME rabbits from farmers — they took the
 * humans for feeders.
 * Music: house track (STYLE.music.bright). Framing: ENG.focus + --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const N = () => root.D.napoleon, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const NAPO = { robe: '#6f7680', trim: '#2a2e36', hat: 'bicorne', seed: 101 };
  const BERT = { robe: '#1f3a7a', trim: '#e8c547', hat: 'bicorneFA', seed: 102 };
  const HUNT = (seed) => ({ robe: '#1f3a7a', trim: '#f4f0e6', hat: 'shako', seed });
  const FARMER = { robe: '#8a6a3a', trim: '#3a2a1a', hat: 'worker', beard: true, seed: 105 };
  const THIE = { robe: '#2a3a6a', trim: '#e8c547', hat: 'bicorneFA', mustache: true, seed: 104 };
  const WAIST = { armR: -0.35 }; // hand-in-waistcoat

  const S = {
    ...root.STYLE.base(),
    id: 'rabbit-id', lang: 'id', title: 'Napoleon Diserang Kelinci',
    packs: ['light', 'toon', 'napoleon'], voMode: 'continuous', vo: root.VO && root.VO['rabbit-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.22,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.22, tint: '30,60,30', shade: '#d8e4cc' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const HZ = 1080;
  const meadow = (ctx, lt, o = {}) => N().meadow(ctx, { t: lt, horizon: HZ, ...o });

  // ====================================================================== 1
  const N1 = { ...NAPO, x: 520, y: 1700, s: 1.1 };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1807, Napoleon pernah kalah perang… melawan *kelinci*.',
    say: 'Tahun 1807, Napoleon pernah kalah perang, melawan kelinci.',
    shots: (sc) => [{ t: 0, ...at(F(N1, 'bust')), zoom: 1.45 }, { t: sc.wt('kelinci') - 0.1, ...at(F(N1, 'body')), zoom: 1.2, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kelinci'), tt = tk + 0.3;
      meadow(ctx, lt, { tent: [880, 1180, 0.7] });
      const m = act(lt, [[0, { ...WAIST, armL: 0.1, expr: 'determined', squash: 1.04, look: 0.3, headScale: 1 }],
        [tt, { expr: 'shock', jump: 60, eyeScale: 1.6, headScale: 1.25, armR: 2.6, armL: 2.4, squash: 1.1, look: 1, _d: 0.12 }], [tt + 0.35, { jump: 0, squash: 0.94 }]]);
      char(ctx, { ...N1, t: lt, ...m });
      const q = pop(lt, tk - 0.1);
      if (q > 0) N().rabbit(ctx, { x: 720, y: 1710, s: 0.75 * q, t: lt, seed: 0, flip: true, expr: lt > tt ? 'hungry' : 'cute', look: -0.6 });
      if (lt > tt) T().emanata(ctx, 380, 1180, '!?', { q: seg(lt, tt, tt + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 2
  const TH = { ...THIE, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'memoir', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Setidaknya, begitulah kata memoar seorang jenderal Prancis.',
    shots: () => [{ t: 0, ...at(F(TH, 'bust')), zoom: 1.3, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      ctx.fillStyle = '#4a3a2e'; ctx.fillRect(-400, -400, 1880, 2700);
      const g = ctx.createRadialGradient(540, 1200, 50, 540, 1200, 800); g.addColorStop(0, 'rgba(255,200,120,.35)'); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1880, 2700);
      const wr = Math.sin(lt * 14) * 0.15;
      char(ctx, { ...TH, t: lt, expr: 'smirk', armR: 1.2 + wr, armL: 0.6, look: 0.6, tilt: 0.05 });
      // open memoir book on the desk
      ctx.save(); ctx.translate(560, 1740); ctx.scale(0.85, 0.85);
      root.D.poly(ctx, [[-260, 0], [0, 30], [260, 0], [250, -170], [0, -140], [-250, -170]]); root.D.fs(ctx, '#f4ead2', root.D.INK, 6);
      root.D.line(ctx, 0, -140, 0, 30, root.D.INK, 4);
      for (let k = 0; k < 4; k++) { root.D.line(ctx, -220, -130 + k * 30, -40, -112 + k * 30, 'rgba(40,30,20,.4)', 5); root.D.line(ctx, 40, -112 + k * 30, 220, -130 + k * 30, 'rgba(40,30,20,.4)', 5); }
      ctx.restore();
      const q = pop(lt, sc.wt('memoar') - 0.05);
      if (q > 0) root.D.label(ctx, 'MEMOAR · JEND. THIÉBAULT', 540, F(TH, 'face')[1] - 250, { size: 50, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 3
  const N3 = { ...NAPO, x: 760, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'tilsit', trans: { type: 'pull', dur: 0.3 },
    text: 'Setelah menandatangani perjanjian damai di Tilsit, Napoleon ingin merayakannya… dengan berburu kelinci.',
    say: 'Setelah menandatangani perjanjian damai di Tilsit, Napoleon ingin merayakannya, dengan berburu kelinci.',
    shots: (sc) => [{ t: 0, x: 400, y: 1000, zoom: 1.05 }, { t: sc.wt('merayakannya') - 0.1, ...at(F(N3, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('merayakannya'), tb = sc.wt('berburu');
      meadow(ctx, lt, { tent: [300, 1150, 0.9] });
      N().treaty(ctx, 400, 1000, 0.9, { open: seg(lt, 0, 0.5), rot: -0.04 });
      const hunt = lt > tb - 0.1;
      const m = act(lt, [[0, { expr: 'smile', ...WAIST, armL: 0.2 }], [tm - 0.1, { expr: 'laugh', laugh: true, armR: 2.6, armL: 2.6, _d: 0.14 }], [tb - 0.1, { expr: 'smug', laugh: false, armR: 1.5, armL: 1.3, squash: 1.06, headScale: 1.1 }]]);
      char(ctx, { ...N3, t: lt, ...m });
      if (hunt) N().musket(ctx, N3.x - 40, N3.y - 270, 1.0, -0.35);
    },
  });

  // ====================================================================== 4
  const B4 = { ...BERT, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'berthier', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Kepala stafnya, Berthier, yang mengatur semuanya.',
    say: 'Kepala stafnya, Bertie, yang mengatur semuanya.',
    shots: (sc) => [{ t: 0, ...at(F(B4, 'bust')), zoom: 1.3 }, { t: sc.wt('mengatur') - 0.1, ...at(F(B4, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('berthier');
      meadow(ctx, lt, { tent: [200, 1150, 0.8] });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, armL: 0.2 }], [tb - 0.1, { expr: 'determined', armR: 2.75, squash: 1.08, jump: 30, _d: 0.12 }], [tb + 0.3, { jump: 0, squash: 1 }]]);
      char(ctx, { ...B4, t: lt, ...m, sweat: 1 });
      const q = pop(lt, tb - 0.05);
      if (q > 0) root.D.label(ctx, 'BERTHIER', 540, F(B4, 'face')[1] - 250, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 5
  const B5 = { ...BERT, x: 180, y: 1760, s: 0.95 };
  S.scenes.push({
    id: 'cages', trans: { type: 'cut' },
    text: 'Ratusan kelinci dikumpulkan dalam kandang. Konon, sampai ribuan.',
    shots: (sc) => [{ t: 0, x: 600, y: 1420, zoom: 1.1 }, { t: sc.wt('ribuan') - 0.1, x: 560, y: 1330, zoom: 0.9, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('ratusan'), tk = sc.wt('ribuan');
      meadow(ctx, lt);
      const more = lt > tk - 0.1;
      const cages = [[440, 1500, 0.75], [780, 1500, 0.75], [610, 1680, 0.85], ...(more ? [[270, 1330, 0.55], [610, 1320, 0.55], [950, 1330, 0.55], [960, 1700, 0.8]] : [])];
      cages.sort((a, b) => a[1] - b[1]).forEach(([x, y, s], i) => N().cage(ctx, x, y, s * (i < 3 || !more ? 1 : pop(lt, tk - 0.1 + i * 0.05)), { t: lt + i }));
      char(ctx, { ...B5, t: lt, expr: 'smile', armR: 1.9, point: 1, look: 1, sweat: more ? 1 : 0 });
      const q1 = pop(lt, tr - 0.05), q2 = pop(lt, tk - 0.05);
      if (q1 > 0 && !more) root.D.label(ctx, 'RATUSAN', 610, 1110, { size: 90, color: '#ffffff', scale: q1, alpha: clamp(q1) });
      if (q2 > 0) root.D.label(ctx, 'RIBUAN?!', 610, 1110, { size: 110, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 6
  const N6 = { ...NAPO, x: 540, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'open', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Begitu kandang dibuka, semua sudah siap menembak.',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 0.95 }, { t: sc.wt('siap') - 0.1, ...at(F(N6, 'bust')), zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dibuka');
      meadow(ctx, lt);
      for (const [x, y, s] of [[300, 1240, 0.5], [540, 1220, 0.5], [780, 1240, 0.5]]) N().cage(ctx, x, y, s, { t: lt, open: seg(lt, td - 0.1, td + 0.3) });
      for (const [x, sd, s] of [[160, 1, 0.9], [920, -1, 0.9]]) {
        char(ctx, { ...HUNT(110 + sd), x, y: 1720, s, t: lt, expr: 'determined', armR: 1.5, armL: 1.3, flip: sd < 0 });
        N().musket(ctx, x + sd * 40, 1720 - 270 * s, 0.9, sd > 0 ? -0.25 : Math.PI + 0.25);
      }
      char(ctx, { ...N6, t: lt, expr: lt > sc.wt('siap') ? 'smug' : 'determined', armR: 1.5, armL: 1.3, flip: false, look: 0 });
      N().musket(ctx, N6.x - 30, N6.y - 270 * N6.s, 1.0, -0.4);
    },
  });

  // ====================================================================== 7
  const N7 = { ...NAPO, x: 540, y: 1720, s: 1.05 };
  S.scenes.push({
    id: 'charge', trans: { type: 'cut' },
    text: 'Tapi kelinci-kelinci itu tidak lari menjauh. Mereka justru *menyerbu* Napoleon.',
    shots: (sc) => [{ t: 0, x: 540, y: 1430, zoom: 0.9 }, { t: sc.wt('menyerbu') - 0.1, ...at(F(N7, 'body')), zoom: 1.25, shake: 0.6 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menyerbu');
      meadow(ctx, lt);
      const q = ease.inOutCubic(seg(lt, tm - 0.8, tm + 0.6));
      N().swarm(ctx, { n: 40, x0: -100, x1: 1180, y0: 1150, y1: 1300, s0: 0.32, s1: 0.45, t: lt, toward: [540, 1760], q, spread: 700, seed: 3 });
      const m = act(lt, [[0, { expr: 'smug', armR: 1.5, armL: 1.3 }], [tm - 0.1, { expr: 'scream', jaw: 2, eyeScale: 1.5, headScale: 1.25, armR: 2.8, armL: 2.8, jump: 40, squash: 1.1, _d: 0.12 }]]);
      char(ctx, { ...N7, t: lt, ...m, shake: lt > tm ? 0.6 : 0 });
      N().swarm(ctx, { n: 14, x0: 0, x1: 1080, y0: 1820, y1: 1900, s0: 0.6, s1: 0.7, t: lt, toward: [540, 1780], q, spread: 600, seed: 7 });
      if (lt > tm) T().speedLines(ctx, 540, 1400, { t: lt, alpha: 0.22, rIn: 480 });
    },
  });

  // ====================================================================== 8
  const N8 = { ...NAPO, x: 540, y: 1780, s: 1.15 };
  S.scenes.push({
    id: 'climb', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Ratusan kelinci mengerumuni kakinya, bahkan memanjat tubuhnya.',
    shots: (sc) => [{ t: 0, ...at(F(N8, 'body')), zoom: 1.2 }, { t: sc.wt('memanjat') - 0.1, ...at(F(N8, 'bust')), zoom: 1.45, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('memanjat');
      meadow(ctx, lt);
      N().swarm(ctx, { n: 26, x0: 120, x1: 960, y0: 1660, y1: 1880, s0: 0.5, s1: 0.62, t: lt, toward: [540, 1780], q: 0.7, spread: 650, seed: 11 });
      const flail = Math.sin(lt * 16);
      char(ctx, { ...N8, t: lt, expr: 'scream', jaw: 1.8, eyeScale: 1.4, headScale: 1.2, armR: 2.5 + flail * 0.3, armL: 2.5 - flail * 0.3, shake: 0.7, sweat: 1 });
      // rabbits clinging to the coat, climbing higher after "memanjat"
      const climb = seg(lt, tm - 0.2, tm + 0.8);
      for (const [dx, dy0, dy1, sd] of [[-50, -90, -230, 0], [60, -60, -200, 1], [-20, -40, -330, 2], [70, -120, -380, 3]]) {
        if (sd > 1 && climb <= 0) continue;
        N().bunny(ctx, N8.x + dx * N8.s, N8.y + lerp(dy0, dy1, ease.outCubic(climb)) * N8.s + 40, 0.42, lt * 1.5 + sd, sd + 2, dx < 0, 0.4);
      }
      N().swarm(ctx, { n: 10, x0: 200, x1: 880, y0: 1840, y1: 1920, s0: 0.62, s1: 0.7, t: lt, seed: 19 });
    },
  });

  // ====================================================================== 9
  const H9 = { ...HUNT(112), x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'sticks', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Para pemburu mencoba mengusir mereka dengan cambuk dan tongkat.',
    shots: (sc) => [{ t: 0, ...at(F(H9, 'bust')), zoom: 1.2 }, { t: sc.wt('tongkat') - 0.1, ...at(F(H9, 'body')), zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tongkat');
      meadow(ctx, lt);
      const sw = Math.sin(lt * 11);
      const a = 2.2 + sw * 0.9;
      char(ctx, { ...H9, t: lt, expr: 'panic', eyeScale: 1.3, armR: a, armL: 0.6, lean: sw * 0.12, sweat: 1, walk: true });
      const hx = H9.x + H9.s * (48 + Math.sin(a) * 128), hy = H9.y + H9.s * (-225 + Math.cos(a) * 128);
      root.D.line(ctx, hx, hy, hx + Math.sin(a + 0.4) * 230, hy + Math.cos(a + 0.4) * 230, root.D.INK, 14); root.D.line(ctx, hx, hy, hx + Math.sin(a + 0.4) * 230, hy + Math.cos(a + 0.4) * 230, '#8a5a32', 7);
      // happy rabbits hopping around, one sits on his shako
      for (const [x, y, s, sd] of [[240, 1800, 0.7, 0], [840, 1790, 0.7, 1], [330, 1900, 0.8, 2], [760, 1910, 0.8, 3]]) N().rabbit(ctx, { x, y, s, t: lt + sd, seed: sd + 1, hop: 0.8, expr: 'happy', flip: x > 540 });
      if (lt > tt - 0.2) N().rabbit(ctx, { x: H9.x - 40 + sw * 10, y: F(H9, 'face')[1] - 190, s: 0.45 * pop(lt, tt - 0.2), t: lt, seed: 4, expr: 'happy' });
    },
  });

  // ====================================================================== 10
  const N10 = { ...NAPO, x: 420, y: 1740, s: 1.0 };
  S.scenes.push({
    id: 'retreat', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Napoleon pun mundur ke keretanya.',
    shots: () => [{ t: 0, x: 560, y: F(N10, 'body')[1] - 40, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt) {
      meadow(ctx, lt, { scroll: lt * 300 });
      N().carriage(ctx, { x: 1060, y: 1640, s: 0.62, t: lt, horses: true, gallop: 0.2, spin: 0 });
      N().swarm(ctx, { n: 18, x0: -200, x1: 300, y0: 1660, y1: 1880, s0: 0.5, s1: 0.65, t: lt, drift: lt * 120, flip: false, seed: 23 });
      char(ctx, { ...N10, t: lt * 1.8, walk: true, lean: 0.15, expr: 'scream', jaw: 1.4, eyeScale: 1.3, armR: 2.4, armL: 2.0, jump: Math.abs(Math.sin(lt * 10)) * 30, sweat: 1, look: -1 });
      T().motion(ctx, N10.x - 120, 1520, { t: lt, len: 220, h: 340, dir: -1, n: 6 });
    },
  });

  // ====================================================================== 11
  const C11 = { x: 600, y: 1780, s: 1.1 };
  S.scenes.push({
    id: 'flank', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Tapi kelinci-kelinci itu mengepung dari samping, bahkan melompat masuk ke kereta.',
    shots: (sc) => [{ t: 0, x: 560, y: 1430, zoom: 0.9 }, { t: sc.wt('melompat') - 0.1, x: C11.x - 65 * C11.s, y: C11.y - 275 * C11.s, zoom: 1.5, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('melompat'), tk = sc.wt('mengepung');
      meadow(ctx, lt);
      const q = ease.inOutCubic(seg(lt, tk - 0.4, tk + 0.8));
      N().swarm(ctx, { n: 30, x0: -300, x1: 1380, y0: 1500, y1: 1700, s0: 0.42, s1: 0.55, t: lt, toward: [560, 1640], q, spread: 1000, seed: 29 });
      const inside = lt > tl - 0.05;
      N().carriage(ctx, { ...C11, t: lt, horses: false, bounce: 0.6,
        rider: (c) => {
          char(c, { ...NAPO, x: -65, y: -105, s: 0.55, t: lt, expr: inside ? 'scream' : 'panic', jaw: 1.6, eyeScale: 1.4, armR: 2.6, armL: 2.6, shake: 0.6, shadow: false });
          if (inside) for (let k = 0; k < 3; k++) N().bunny(c, -120 + k * 55, -205 + Math.abs(Math.sin(lt * 8 + k)) * 10, 0.32, lt + k, k + 3, false, 0.5);
        } });
      // bunnies arcing up into the window
      for (let k = 0; k < 5; k++) {
        const t0 = tl - 0.3 + k * 0.16, qq = seg(lt, t0, t0 + 0.5);
        if (qq <= 0 || qq >= 1) continue;
        const sx = k % 2 ? 1000 : 120, x = lerp(sx, C11.x - 65 * C11.s, qq), y = lerp(1800, C11.y - 275 * C11.s, qq) - Math.sin(qq * Math.PI) * 300;
        N().bunny(ctx, x, y, 0.45, lt, k + 6, sx > 600, 0);
      }
      N().swarm(ctx, { n: 12, x0: 100, x1: 1000, y0: 1840, y1: 1920, s0: 0.6, s1: 0.7, t: lt, toward: [600, 1860], q, spread: 900, seed: 31 });
    },
  });

  // ====================================================================== 12
  const C12 = { x: 380, y: 1640, s: 0.85 };
  S.scenes.push({
    id: 'flee', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Sang kaisar akhirnya kabur.',
    shots: () => [{ t: 0, x: 560, y: 1330, zoom: 0.95, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      meadow(ctx, lt, { scroll: lt * 1600 });
      N().carriage(ctx, { ...C12, t: lt, gallop: 1.2, bounce: 0.9, dust: true,
        rider: (c) => char(c, { ...NAPO, x: -65, y: -105, s: 0.55, t: lt, expr: 'cry', armR: 2.4, armL: 0.3, shadow: false }) });
      T().motion(ctx, 60, 1450, { t: lt, len: 260, h: 420, dir: -1, n: 7 });
      for (let k = 0; k < 4; k++) N().rabbit(ctx, { x: 80 + k * 70 - 200 + ((lt * 140) % 60), y: 1800 + (k % 2) * 60, s: 0.55, t: lt + k, seed: k, hop: 1, expr: k % 2 ? 'happy' : 'eager' });
    },
  });

  // ====================================================================== 13
  const B13 = { ...BERT, x: 540, y: 1780, s: 1.15 };
  S.scenes.push({
    id: 'twist', trans: { type: 'pull', dur: 0.3 },
    text: 'Ternyata, Berthier tidak membeli kelinci liar.',
    say: 'Ternyata, Bertie tidak membeli kelinci liar.',
    shots: (sc) => [{ t: 0, ...at(F(B13, 'bust')), zoom: 1.3 }, { t: sc.wt('liar') - 0.1, ...at(F(B13, 'face')), zoom: 1.7 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('liar');
      meadow(ctx, lt, { sky: ['#e6a070', '#f2c49a', '#f7e2bc'], sun: false });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, armL: 0.3, look: 0 }], [tl - 0.1, { expr: 'worried', look: -1, headScale: 1.15, eyeScale: 1.2, tilt: 0.1, _d: 0.2 }]]);
      char(ctx, { ...B13, t: lt, ...m, sweat: 1 });
      if (lt > tl) T().spray(ctx, F(B13, 'face')[0], F(B13, 'face')[1] - 40, { t: lt, s: 1.1 });
    },
  });

  // ====================================================================== 14
  const B14 = { ...BERT, x: 330, y: 1760, s: 1.0 }, F14 = { ...FARMER, x: 790, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'tame', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dia membeli kelinci jinak dari para petani.',
    shots: (sc) => [{ t: 0, x: 560, y: F(B14, 'bust')[1], zoom: 1.15 }, { t: sc.wt('jinak') - 0.1, x: 560, y: F(B14, 'bust')[1] - 20, zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jinak');
      meadow(ctx, lt, { tent: false });
      ctx.fillStyle = 'rgba(255,220,170,.25)'; ctx.fillRect(-400, -400, 1880, 2700); // warm flashback tint
      char(ctx, { ...F14, t: lt, expr: 'smile', armR: 1.6, look: 1 });
      char(ctx, { ...B14, t: lt, expr: lt > tj ? 'laugh' : 'smile', armR: 1.6, look: 1 });
      const q = pop(lt, tj - 0.1);
      N().rabbit(ctx, { x: 540, y: 1560, s: 0.7, t: lt, seed: 0, expr: lt > tj ? 'love' : 'cute', squash: 1 + 0.08 * Math.sin(lt * 6), jump: q * 20 });
      if (q > 0) root.D.label(ctx, 'JINAK ♥', 560, 1150, { size: 86, color: '#e8344c', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 15
  const R15 = { x: 470, y: 1500, s: 1.8 };
  S.scenes.push({
    id: 'food', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Kelinci-kelinci itu mengira, manusia datang membawa makanan.',
    shots: () => [{ t: 0, x: 580, y: 1120, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('makanan'), tn = sc.wt('manusia');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#b8e08a', c2: '#a0d070', spin: 0.12 });
      N().rabbit(ctx, { ...R15, t: lt, seed: 0, expr: lt > tm - 0.1 ? 'hungry' : 'cute', look: 0.6, squash: lt > tm ? 1 + 0.05 * Math.sin(lt * 18) : 1 });
      // thought bubble: Napoleon holding a carrot
      const q = pop(lt, tn - 0.1, 0.35);
      if (q > 0) {
        ctx.save(); ctx.translate(700, 760); ctx.scale(q, q);
        for (const [x, y, r] of [[-210, 330, 22], [-170, 250, 34]]) { root.D.ell(ctx, x, y, r, r); root.D.fs(ctx, '#ffffff', root.D.INK, 5); }
        for (const [x, y, r] of [[-110, -40, 130], [100, -60, 150], [0, 70, 150], [-130, 90, 110], [140, 90, 120]]) { root.D.ell(ctx, x, y, r, r * 0.85); root.D.fs(ctx, '#ffffff', root.D.INK, 6); }
        for (const [x, y, r] of [[-110, -40, 124], [100, -60, 144], [0, 70, 144], [-130, 90, 104], [140, 90, 114]]) { root.D.ell(ctx, x, y, r, r * 0.85); ctx.fillStyle = '#ffffff'; ctx.fill(); }
        char(ctx, { ...NAPO, x: -40, y: 190, s: 0.55, t: lt, expr: 'smile', armR: 1.8, shadow: false });
        if (lt > tm - 0.1) { const cx = 40, cy = -10; root.D.line(ctx, cx, cy, cx + 90, cy - 50, '#1c1a20', 26); root.D.line(ctx, cx, cy, cx + 90, cy - 50, '#f08a2a', 16); root.D.ell(ctx, cx + 98, cy - 58, 14, 22, 0.6); root.D.fs(ctx, '#5aa040', root.D.INK, 4); }
        ctx.restore();
      }
    },
  });

  // ====================================================================== 16
  const N16 = { ...NAPO, hat: undefined, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Jenderal yang menaklukkan separuh Eropa… dikalahkan oleh kelinci *peliharaan*.',
    say: 'Jenderal yang menaklukkan separuh Eropa, dikalahkan oleh kelinci peliharaan.',
    shots: (sc) => [{ t: 0, x: 540, y: F(N16, 'face')[1] + 40, zoom: 1.2 }, { t: sc.wt('peliharaan') - 0.12, x: 540, y: F(N16, 'face')[1] - 40, zoom: 1.5, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('peliharaan');
      meadow(ctx, lt, { sky: ['#e6a070', '#f2c49a', '#f7e2bc'], sun: false });
      ctx.fillStyle = 'rgba(255,120,60,.1)'; ctx.fillRect(-400, -400, 1880, 2700);
      char(ctx, { ...N16, t: lt, expr: 'sleepy', squash: 0.9, tilt: 0.12, armL: 0.05, armR: 0.05, sweat: 1 });
      ctx.save(); ctx.translate(300, 1830); ctx.rotate(-0.25); ctx.scale(0.75, 0.75); root.D.hat(ctx, 'bicorne', lt); ctx.restore(); // fallen hat
      const [hx, hy] = F(N16, 'face');
      const e = act(lt, [[0, { jump: 0, squash: 1 }], [tp - 0.12, { jump: 30, squash: 1.12, _d: 0.12 }], [tp + 0.2, { jump: 0, squash: 0.95 }]]);
      N().rabbit(ctx, { x: hx - 30, y: N16.y - (328 + 74) * N16.s * 0.9, s: 0.62, t: lt, seed: 0, expr: lt > tp - 0.1 ? 'wink' : 'happy', chew: lt < tp - 0.1, ...e });
      for (const [x, sd] of [[180, 1], [880, 2]]) N().rabbit(ctx, { x, y: 1790, s: 0.6, t: lt + sd, seed: sd, expr: 'happy', flip: x > 540 });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'kelinci', type: 'boing', gain: 0.6 },
    { scene: 'memoir', at: 0.05, type: 'brush', dur: 0.5, gain: 0.5 },
    { scene: 'tilsit', word: 'berburu', type: 'pop' },
    { scene: 'berthier', word: 'berthier', type: 'pop' },
    { scene: 'cages', word: 'ribuan', type: 'pops', dur: 0.6, gain: 0.5 },
    { scene: 'open', word: 'dibuka', type: 'creak', gain: 0.5 },
    { scene: 'charge', word: 'tidak', type: 'scamper', dur: 2.6, gain: 0.7 },
    { scene: 'charge', word: 'menyerbu', type: 'slideUp', gain: 0.6 },
    { scene: 'climb', at: 0, type: 'scamper', sceneDur: true, gain: 0.6 },
    { scene: 'sticks', word: 'cambuk', type: 'whoosh', gain: 0.4 },
    { scene: 'sticks', word: 'tongkat', type: 'boing', gain: 0.5 },
    { scene: 'retreat', at: 0, type: 'scamper', sceneDur: true, gain: 0.6 },
    { scene: 'flank', word: 'melompat', type: 'pops', dur: 0.8, gain: 0.5 },
    { scene: 'flee', at: 0, type: 'gallop', sceneDur: true, gain: 0.5 },
    { scene: 'twist', word: 'liar', type: 'slideDown', gain: 0.5 },
    { scene: 'tame', word: 'jinak', type: 'chime', gain: 0.5 },
    { scene: 'food', word: 'makanan', type: 'pop' },
    { scene: 'punch', word: 'peliharaan', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', memoir: 'calm', tilsit: 'light', berthier: 'light', cages: 'light', open: 'tense', charge: 'action', climb: 'action', sticks: 'action', retreat: 'action', flank: 'action', flee: 'action', twist: 'calm', tame: 'light', food: 'light', punch: 'calm' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
