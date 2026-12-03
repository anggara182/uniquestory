/* =========================================================================
 * stories/beard-id.js — "Pajak Janggut dari Tsar Rusia" (character-driven)
 * Facts: Tsar Peter I toured Western Europe incognito in 1697–98 (the Grand
 * Embassy). Back in Moscow (1698) he personally shaved his boyars' beards at a
 * reception; in Orthodox tradition a beard was a mark of piety. A 1705 decree
 * let men keep beards only by paying a yearly tax, graded by status (rich
 * merchants up to about 100 rubles a year; peasants paid a small fee each time
 * they entered a town). Payers carried a copper beard token as proof; one
 * version reads roughly "the beard is a superfluous burden". (Abolished 1772.)
 * Music: house track (STYLE.music.curious). Framing: ENG.focus, --guides QA.
 * The beards are co-stars: D.tsar.beard with eyes, trembling, running away.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const T = () => root.D.tsar, X = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const beard = (ctx, ch, o) => T().beardOn(ctx, ch, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const PETER = { robe: '#2f5a3a', trim: '#b8262e', hat: 'peter', mustache: true, seed: 201 };
  const PETER_W = { robe: '#7a6a4a', trim: '#3a2a1a', hat: 'worker', mustache: true, seed: 201 };
  const BOYAR1 = { robe: '#8a2a3a', trim: '#e8c547', hat: 'boyar', wide: true, seed: 202 };
  const BOYAR2 = { robe: '#2a4a7a', trim: '#e8c547', hat: 'boyar', wide: true, seed: 203 };
  const BOYAR3 = { robe: '#5a2a6a', trim: '#e8c547', hat: 'boyar', seed: 204 };
  const MERCH = { robe: '#6a3a7a', trim: '#e8c547', hat: 'ushanka', wide: true, seed: 205 };
  const PEASANT = { robe: '#8a7a5a', trim: '#5a3d22', hat: 'ushanka', seed: 206 };
  const CLERK = { robe: '#3a3a4a', trim: '#c9a227', hat: 'peter', glasses: true, seed: 207 };
  const GUARD = { robe: '#b8262e', trim: '#e8c547', hat: 'ushanka', mustache: true, seed: 208 };
  const DUTCH = { robe: '#4a6a8a', trim: '#2a2a30', hat: 'worker', seed: 209 };
  const BEARD = { b1: { color: '#6a4a2e', len: 1.1 }, b2: { color: '#a6a6a6', len: 1.3 }, b3: { color: '#a8522e', len: 0.9 }, m: { color: '#a8522e', len: 1.5, w: 1.15 }, p: { color: '#d8b86a', len: 0.9 } };

  const S = {
    ...root.STYLE.base(),
    id: 'beard-id', lang: 'id', title: 'Pajak Janggut dari Tsar Rusia',
    packs: ['light', 'toon', 'tsar'], voMode: 'continuous', vo: root.VO && root.VO['beard-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.22, tint: '50,60,90', shade: '#d4dcea' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const moscow = (ctx, lt, o) => T().moscow(ctx, { t: lt, ground: 1250, ...o });
  const hall = (ctx, lt) => T().hall(ctx, { t: lt, floor: 1300 });
  /** framing target for a bearded face: face + a bit of beard */
  const FB = (o, len = 1) => { const [x, y] = F(o, 'face'); return [x, y + (40 + len * 50) * (o.s || 1)]; };

  // ====================================================================== 1
  const B1 = { ...BOYAR1, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'hook',
    text: 'Di Rusia, dulu memelihara janggut harus bayar *pajak*.',
    shots: (sc) => [{ t: 0, ...at(F(B1, 'bust')), zoom: 1.35 }, { t: sc.wt('pajak') - 0.1, ...at(FB(B1, 1.1)), zoom: 1.75, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pajak');
      moscow(ctx, lt);
      const m = act(lt, [[0, { expr: 'smile', armR: 1.9, armL: 0.2, jump: 0, squash: 1, headScale: 1 }], [tp - 0.1, { expr: 'shock', armR: 2.7, armL: 2.7, jump: 60, squash: 1.1, headScale: 1.2, eyeScale: 1.5, _d: 0.12 }], [tp + 0.35, { jump: 0, squash: 0.94 }], [tp + 0.5, { squash: 1 }]]);
      const ch = { ...B1, t: lt, ...m, armR: lt < tp - 0.1 ? 1.9 + Math.sin(lt * 4) * 0.2 : m.armR }; // proudly stroking, then shock
      char(ctx, ch);
      beard(ctx, ch, { ...BEARD.b1, expr: lt > tp - 0.1 ? 'shock' : 'proud', tremble: lt > tp ? 1 : 0 });
      const q = pop(lt, tp - 0.05);
      if (q > 0) root.D.label(ctx, 'PAJAK!', 540, F(B1, 'face')[1] - 330, { size: 96, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 2
  const P2 = { ...PETER, x: 540, y: 1760, s: 1.2 };
  S.scenes.push({
    id: 'tsar', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Semua gara-gara Tsar Pyotr Agung.',
    say: 'Semua gara-gara Tsar Piotr Agung.',
    shots: (sc) => [{ t: 0, ...at(F(P2, 'body')), zoom: 1.2 }, { t: sc.wt('agung') - 0.12, ...at(F(P2, 'bust')), zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pyotr');
      X().sunburst(ctx, 540, 1250, { t: lt, c1: '#3f6a52', c2: '#355a46', spin: 0.12 });
      const q = ease.outBack(seg(lt, 0, Math.max(0.3, tp - 0.05)));
      const m = act(lt, [[0, { expr: 'smirk', armR: 0.3, lean: -0.08 }], [tp - 0.05, { expr: 'smug', armR: 2.6, lean: 0, squash: 1.06, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...P2, x: lerp(1400, P2.x, q), t: lt, walk: q < 0.98, ...m, shadow: false });
      const lq = pop(lt, tp);
      if (lq > 0) root.D.label(ctx, 'TSAR PYOTR AGUNG', 540, F(P2, 'face')[1] - 260, { size: 66, color: '#ffd23f', scale: lq, alpha: clamp(lq) });
    },
  });

  // ====================================================================== 3
  const P3 = { ...PETER_W, x: 520, y: 1740, s: 1.15 };
  S.scenes.push({
    id: 'trip', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tahun 1697, dia keliling Eropa Barat sambil menyamar,',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 1.0 }, { t: sc.wt('menyamar') - 0.1, ...at(F(P3, 'bust')), zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menyamar');
      T().shipyard(ctx, { t: lt });
      const hit = Math.abs(Math.sin(lt * 6));
      char(ctx, { ...DUTCH, x: 880, y: 1690, s: 0.9, t: lt, expr: lt > tm ? 'shock' : 'smile', eyeScale: lt > tm ? 1.4 : 1, look: -1, flip: true });
      char(ctx, { ...P3, t: lt, expr: lt > tm ? 'smirk' : 'determined', armR: 1.6 + hit * 1.0, armL: 0.4, look: 0.6 });
      // hammer in the right hand
      const a = 1.6 + hit * 1.0, hx = P3.x + P3.s * (48 + Math.sin(a) * 128), hy = P3.y + P3.s * (-225 + Math.cos(a) * 128);
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(-a + Math.PI / 2); root.D.line(ctx, 0, 0, 0, -110, root.D.INK, 14); root.D.line(ctx, 0, 0, 0, -110, '#8a5a34', 7); ctx.beginPath(); ctx.rect(-34, -134, 68, 30); root.D.fs(ctx, '#5a5a62', root.D.INK, 4); ctx.restore();
      const q = pop(lt, 0.1);
      if (q > 0) root.D.label(ctx, '1697 · EROPA BARAT', 540, 640, { size: 64, color: '#ffffff', scale: q, alpha: clamp(q) });
      if (lt > tm) X().emanata(ctx, 880, 1690 - 470, '?', { q: seg(lt, tm, tm + 0.25), t: lt, s: 0.7 });
    },
  });

  // ====================================================================== 4
  const P4 = { ...PETER, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'modern', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'dan pulang dengan satu obsesi: Rusia harus terlihat *modern*.',
    shots: (sc) => [{ t: 0, ...at(F(P4, 'bust')), zoom: 1.3 }, { t: sc.wt('modern') - 0.1, ...at(F(P4, 'face')), zoom: 1.6, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('modern');
      X().sunburst(ctx, 540, 1200, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const m = act(lt, [[0, { expr: 'determined', armR: 0.4, armL: 0.4 }], [sc.wt('obsesi') - 0.1, { armR: 2.9, expr: 'determined', squash: 1.06, _d: 0.14 }], [tm - 0.1, { expr: 'laugh', armL: 2.9, armR: 2.9, jump: 40, headScale: 1.15, _d: 0.12 }], [tm + 0.35, { jump: 0 }]]);
      char(ctx, { ...P4, t: lt, ...m, shadow: false });
      if (lt > tm - 0.05) X().burst(ctx, 540, F(P4, 'face')[1] - 300, 150, { scale: pop(lt, tm - 0.05, 0.2), text: 'MODERN!', size: 50, color: '#ffffff', textColor: '#2f5a3a' });
    },
  });

  // ====================================================================== 5
  const ROW = [[{ ...BOYAR2, x: 270, y: 1700, s: 0.85 }, BEARD.b2], [{ ...BOYAR1, x: 540, y: 1740, s: 0.92 }, BEARD.b1], [{ ...BOYAR3, x: 810, y: 1700, s: 0.85 }, BEARD.b3]];
  S.scenes.push({
    id: 'pious', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Masalahnya, bagi bangsawan Rusia, janggut itu tanda kesalehan.',
    shots: (sc) => [{ t: 0, x: 540, y: 1420, zoom: 1.0 }, { t: sc.wt('kesalehan') - 0.1, ...at(FB(ROW[1][0], 1.1)), zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kesalehan'), glow = ease.inOut(seg(lt, tk - 0.3, tk + 0.4));
      hall(ctx, lt);
      for (const [o, b] of ROW) {
        const [hx, hy, hs] = T().head({ ...o, t: lt });
        if (glow > 0) { const g = ctx.createRadialGradient(hx, hy + 140 * hs, 10, hx, hy + 140 * hs, 260 * hs); g.addColorStop(0, `rgba(255,230,140,${0.7 * glow})`); g.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = g; ctx.fillRect(hx - 300, hy - 200, 600, 700); }
        const ch = { ...o, t: lt, expr: 'calm', armR: 1.7 + Math.sin(lt * 3 + o.seed) * 0.2, armL: 0.2 };
        char(ctx, ch); beard(ctx, ch, { ...b, expr: 'proud' });
      }
      const q = pop(lt, tk - 0.05);
      if (q > 0) root.D.label(ctx, 'SUCI ✦', 540, F(ROW[1][0], 'face')[1] - 250, { size: 84, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 6
  const P6 = { ...PETER, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'razor', trans: { type: 'cut' },
    text: 'Tapi di sebuah pesta, Pyotr mengambil pisau cukur,',
    say: 'Tapi di sebuah pesta, Piotr mengambil pisau cukur,',
    shots: (sc) => [{ t: 0, x: 540, y: 1420, zoom: 1.0 }, { t: sc.wt('pisau') - 0.1, ...at(F(P6, 'bust')), zoom: 1.35, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pisau');
      hall(ctx, lt);
      for (const [o, b, sd] of [[{ ...BOYAR2, x: 170, y: 1720, s: 0.85 }, BEARD.b2, 1], [{ ...BOYAR3, x: 910, y: 1720, s: 0.85, flip: true }, BEARD.b3, -1]]) {
        const scared = lt > tp;
        const ch = { ...o, t: lt, expr: scared ? 'scream' : 'smile', jaw: 1.3, lean: scared ? -0.15 * sd : 0, armL: scared ? 2.6 : 0.2, armR: scared ? 2.6 : 0.2, look: sd };
        char(ctx, ch); beard(ctx, ch, { ...b, expr: scared ? 'scared' : 'calm', tremble: scared ? 1 : 0 });
      }
      const m = act(lt, [[0, { expr: 'smile', armR: 0.2 }], [tp - 0.15, { expr: 'smug', armR: 2.5, squash: 1.06, headScale: 1.12, _d: 0.14 }]]);
      char(ctx, { ...P6, t: lt, ...m });
      const a = m.armR || 0.2, hx = P6.x + P6.s * (48 + Math.sin(a) * 128), hy = P6.y + P6.s * (-225 + Math.cos(a) * 128);
      if (lt > tp - 0.2) T().razor(ctx, hx, hy, 1.0, { open: seg(lt, tp - 0.1, tp + 0.25), gleam: true, t: lt, rot: -0.9 });
    },
  });

  // ====================================================================== 7
  const B7 = { ...BOYAR1, x: 540, y: 1740, s: 1.05 };
  S.scenes.push({
    id: 'shaved', trans: { type: 'cut' },
    text: 'dan mencukur sendiri janggut para bangsawannya.',
    shots: (sc) => [{ t: 0, ...at(FB(B7, 1.1)), zoom: 1.45 }, { t: sc.wt('bangsawannya') - 0.1, x: 540, y: F(B7, 'bust')[1], zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tc = sc.wt('mencukur'), tb = sc.wt('bangsawannya');
      hall(ctx, lt);
      const cut = lt > tc;
      // other beards flee across the floor on "bangsawannya"
      for (let k = 0; k < 3; k++) {
        const q = seg(lt, tb - 0.1 + k * 0.12, tb + 1.2 + k * 0.12);
        if (q > 0 && q < 1) T().beard(ctx, { x: lerp(-200, 1300, q), y: 1480 + k * 110, s: 0.55, t: lt + k, len: 0.9, color: ['#a6a6a6', '#a8522e', '#3a2a1e'][k], expr: 'scared', legs: true });
      }
      const m = act(lt, [[0, { expr: 'worried', jump: 0 }], [tc, { expr: 'shock', headScale: 1.3, eyeScale: 1.6, jump: 50, flush: 1, _d: 0.12 }], [tc + 0.35, { jump: 0 }]]);
      const ch = { ...B7, t: lt, ...m, armL: 0.3, armR: cut ? 2.4 : 0.3 };
      char(ctx, ch);
      if (!cut) beard(ctx, ch, { ...BEARD.b1, expr: 'scared', tremble: 1 });
      else {
        const [hx, hy, hs] = T().head(ch); T().stubble(ctx, hx, hy, hs);
        const q = seg(lt, tc, tc + 1.4); // the cut-off beard runs away
        if (q < 1) T().beard(ctx, { x: hx + q * 900, y: hy + 40 + Math.sin(q * 12) * 10, s: hs, t: lt, ...BEARD.b1, expr: 'scared', legs: true, rot: 0.15 });
      }
      if (cut && lt - tc < 0.45) { X().speedLines(ctx, 540, F(B7, 'face')[1], { t: lt, alpha: 0.3, rIn: 260 }); X().burst(ctx, 760, F(B7, 'face')[1] - 120, 90, { text: 'SRET!', size: 40, scale: pop(lt, tc, 0.15) }); }
    },
  });

  // ====================================================================== 8
  S.scenes.push({
    id: 'decree', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Tahun 1705, keluar aturan baru:',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('aturan');
      ctx.fillStyle = '#3a2c22'; ctx.fillRect(-400, -400, 1880, 2700);
      T().ukaz(ctx, 540, 960, 1.1, { open: seg(lt, 0, 0.5), title: 'UKAZ 1705', lines: lt > ta - 0.1 ? ['PAJAK', 'JANGGUT'] : [] });
    },
  });

  // ====================================================================== 9
  const C9 = { ...CLERK, x: 360, y: 1560, s: 0.95 }, B9 = { ...BOYAR2, x: 780, y: 1800, s: 1.0, flip: true };
  S.scenes.push({
    id: 'tax', trans: { type: 'cut' },
    text: 'mau tetap berjanggut? Bayar pajak tiap tahun.',
    shots: (sc) => [{ t: 0, x: 600, y: 1360, zoom: 1.05 }, { t: sc.wt('bayar') - 0.1, x: 580, y: 1400, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bayar');
      hall(ctx, lt);
      char(ctx, { ...C9, t: lt, expr: lt > tb ? 'smug' : 'smirk', armR: lt > tb ? 1.4 : 2.3, point: 1, look: 1 });
      T().desk(ctx, 430, 1600, 0.85, { t: lt, coins: 3 + Math.floor(seg(lt, tb, tb + 0.8) * 5) });
      const m = act(lt, [[0, { expr: 'worried', armR: 2.0, armL: 0.3 }], [tb - 0.1, { expr: 'cry', armL: 1.5, _d: 0.14 }]]);
      const ch = { ...B9, t: lt, ...m };
      char(ctx, ch); beard(ctx, ch, { ...BEARD.b2, expr: lt > tb ? 'cry' : 'scared', tremble: 0.4 });
      for (let k = 0; k < 4; k++) { const t0 = tb + k * 0.15, q = seg(lt, t0, t0 + 0.45); if (q > 0 && q < 1) { const x = lerp(640, 520, q), y = 1480 - Math.sin(q * Math.PI) * 140; root.D.ell(ctx, x, y, 22, 22); root.D.fs(ctx, '#e3b23c', root.D.INK, 4); } }
      const q = pop(lt, 0.05);
      if (q > 0) root.D.label(ctx, 'PAJAK JANGGUT', 580, 960, { size: 72, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 10
  const M10 = { ...MERCH, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'rich', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Pedagang kaya bisa kena sampai seratus rubel setahun.',
    shots: (sc) => [{ t: 0, ...at(F(M10, 'bust')), zoom: 1.3 }, { t: sc.wt('seratus') - 0.1, ...at(FB(M10, 1.5)), zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('seratus');
      moscow(ctx, lt);
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3 }], [ts - 0.1, { expr: 'cry', armL: 2.5, armR: 2.5, squash: 0.92, headScale: 1.15, _d: 0.14 }]]);
      const ch = { ...M10, t: lt, ...m };
      char(ctx, ch); beard(ctx, ch, { ...BEARD.m, expr: lt > ts ? 'smug' : 'proud' }); // the beard is pleased, the owner is not
      const q = pop(lt, ts - 0.05);
      if (q > 0) root.D.label(ctx, '± 100 RUBEL / TAHUN', 540, F(M10, 'face')[1] - 270, { size: 64, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 11
  const P11 = { ...PEASANT, x: 380, y: 1780, s: 0.95 }, G11 = { ...GUARD, x: 760, y: 1760, s: 0.95, flip: true };
  S.scenes.push({
    id: 'peasant', trans: { type: 'pull', dur: 0.3 },
    text: 'Petani cukup bayar sedikit, setiap masuk kota.',
    shots: (sc) => [{ t: 0, x: 560, y: 1300, zoom: 1.0 }, { t: sc.wt('kota') - 0.1, x: 560, y: 1380, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('sedikit'), tk = sc.wt('kota');
      moscow(ctx, lt, { izbas: false });
      T().gate(ctx, 560, 1700, 0.9, { open: seg(lt, tk - 0.1, tk + 0.4), t: lt });
      char(ctx, { ...G11, t: lt, expr: lt > tb ? 'smirk' : 'neutral', armR: 1.5, look: -1 });
      const ch = { ...P11, t: lt, expr: lt > tk ? 'smile' : 'worried', armR: lt > tb - 0.1 && lt < tb + 0.6 ? 1.6 : 0.3, look: 1 };
      char(ctx, ch); beard(ctx, ch, { ...BEARD.p, expr: lt > tk ? 'calm' : 'squint' });
      const q = seg(lt, tb, tb + 0.5);
      if (q > 0 && q < 1) { const x = lerp(480, 680, q), y = 1490 - Math.sin(q * Math.PI) * 120; root.D.ell(ctx, x, y, 18, 18); root.D.fs(ctx, '#c27a3a', root.D.INK, 4); }
      const lq = pop(lt, tk - 0.05);
      if (lq > 0) root.D.label(ctx, 'SETIAP MASUK KOTA', 560, 860, { size: 64, color: '#ffffff', scale: lq, alpha: clamp(lq) });
    },
  });

  // ====================================================================== 12
  const MH = { ...MERCH, x: 390, y: 1760, s: 1.05 };
  /** coin held up in the merchant's raised right hand */
  const coinAt = (a) => [MH.x + MH.s * (48 + Math.sin(a) * 128) + 150, MH.y + MH.s * (-225 + Math.cos(a) * 128) - 120];
  const SHOT_T = { x: 580, y: 1320, zoom: 1.1 };
  const M12 = MH;
  S.scenes.push({
    id: 'token', trans: { type: 'push', dur: 0.3, focus: [540, 1100] },
    text: 'Yang sudah bayar dapat koin tembaga, sebagai bukti.',
    shots: (sc) => [{ t: 0, ...SHOT_T, zoom: 1.0 }, { t: sc.wt('bukti') - 0.1, ...SHOT_T, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('koin'), tb = sc.wt('bukti');
      X().sunburst(ctx, 540, 900, { t: lt, c1: '#e8a36a', c2: '#d8915a', spin: 0.15 });
      const ch = { ...M12, t: lt, expr: lt > tb ? 'laugh' : 'smile', armR: 2.2, armL: 0.3, look: 1, shadow: false };
      char(ctx, ch); beard(ctx, ch, { ...BEARD.m, expr: 'proud' });
      const q = pop(lt, tk - 0.1, 0.3), [cx, cy] = coinAt(2.2);
      if (q > 0) T().token(ctx, cx, cy, 1.15 * q, { side: 0, text: ['. . .', '. . .', '. . .'], spin: lt < tb ? Math.max(0, 1 - seg(lt, tk, tk + 0.8)) * 2 : 0 });
      if (lt > tb) X().emanata(ctx, cx + 120, cy - 170, '✦', { q: seg(lt, tb, tb + 0.2), t: lt, s: 0.6, color: '#ffd23f' });
    },
  });

  // ====================================================================== 13
  const M13 = MH;
  S.scenes.push({
    id: 'twist', trans: { type: 'cut' },
    text: 'Ternyata, salah satu koin itu ada tulisannya.',
    shots: () => [{ t: 0, ...SHOT_T, zoom: 1.2, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tulisannya');
      X().sunburst(ctx, 540, 900, { t: lt, c1: '#e8a36a', c2: '#d8915a', spin: 0.15 });
      const ch = { ...M13, t: lt, expr: 'frown', armR: 2.2, armL: 0.3, look: 1, lean: 0.06, shadow: false };
      char(ctx, ch); beard(ctx, ch, { ...BEARD.m, expr: 'squint' });
      const flip = seg(lt, tt - 0.4, tt + 0.1), [cx, cy] = coinAt(2.2);
      T().token(ctx, cx, cy, 1.15, { side: 0, spin: flip, text: ['. . .', '. . .', '. . .'] });
      if (lt > tt) X().emanata(ctx, cx + 120, cy - 170, '?', { q: seg(lt, tt, tt + 0.25), t: lt, s: 0.7 });
    },
  });

  // ====================================================================== 14
  const M14 = MH;
  S.scenes.push({
    id: 'punch', trans: { type: 'cut' },
    text: 'Kamu bayar mahal demi janggutmu, lalu koinnya bilang: janggut adalah beban yang *tidak perlu*.',
    shots: (sc) => [{ t: 0, ...SHOT_T, zoom: 1.15 }, { t: sc.wt('janggut', 1) - 0.1, x: (coinAt(2.2)[0] + MH.x) / 2, y: coinAt(2.2)[1] + 60, zoom: 1.4 }, { t: sc.wt('tidak') - 0.1, ...SHOT_T, zoom: 1.05, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('janggut', 1), tt = sc.wt('tidak');
      X().sunburst(ctx, 540, 900, { t: lt, c1: '#e8a36a', c2: '#d8915a', spin: 0.15 });
      const m = act(lt, [[0, { expr: 'sneer', armR: 2.5 }], [tj - 0.1, { expr: 'shock', eyeScale: 1.5, headScale: 1.15, _d: 0.12 }], [tt - 0.1, { expr: 'scream', jaw: 1.8, headScale: 1.25, squash: 1.08, _d: 0.12 }]]);
      const ch = { ...M14, t: lt, ...m, armR: 2.2, armL: 0.3, look: 1, shadow: false };
      char(ctx, ch);
      const off = lt > tt ? { x: 0, y: ease.inCubic(seg(lt, tt, tt + 0.6)) * 500, rot: seg(lt, tt, tt + 0.6) * 0.5 } : { x: 0, y: 0, rot: 0 };
      beard(ctx, ch, { ...BEARD.m, expr: lt > tt ? 'cry' : lt > tj ? 'shock' : 'squint', tremble: lt > tj && lt < tt ? 0.8 : 0, off }); // the insulted beard drops off
      const [cx, cy] = coinAt(2.2);
      T().token(ctx, cx, cy, 1.25, { side: 1, text: lt > tj - 0.1 ? ['JANGGUT', '= BEBAN', 'TAK', 'PERLU'] : ['. . .', '. . .', '. . .'] });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'pajak', type: 'clink' },
    { scene: 'hook', word: 'pajak', type: 'boing', offset: 0.15, gain: 0.5 },
    { scene: 'tsar', word: 'pyotr', type: 'pop' },
    { scene: 'trip', at: 0.2, type: 'thump', gain: 0.4 },
    { scene: 'trip', word: 'menyamar', type: 'slideUp', gain: 0.5 },
    { scene: 'modern', word: 'modern', type: 'chime', gain: 0.6 },
    { scene: 'pious', word: 'kesalehan', type: 'chime', gain: 0.5 },
    { scene: 'razor', word: 'pisau', type: 'zip' },
    { scene: 'shaved', word: 'mencukur', type: 'whoosh', gain: 0.7 },
    { scene: 'shaved', word: 'mencukur', type: 'scamper', offset: 0.2, dur: 1.2, gain: 0.6 },
    { scene: 'shaved', word: 'bangsawannya', type: 'scamper', dur: 1.2, gain: 0.6 },
    { scene: 'decree', word: 'aturan', type: 'thump' },
    { scene: 'tax', word: 'bayar', type: 'pops', dur: 0.6, gain: 0.5 },
    { scene: 'rich', word: 'seratus', type: 'clink' },
    { scene: 'peasant', word: 'sedikit', type: 'clink', gain: 0.7 },
    { scene: 'token', word: 'koin', type: 'clink' },
    { scene: 'twist', word: 'tulisannya', type: 'slideUp', gain: 0.5 },
    { scene: 'punch', word: 'tidak', type: 'slideDown', gain: 0.6 },
  ];
  S.music.mood = { hook: 'light', tsar: 'light', trip: 'light', modern: 'action', pious: 'calm', razor: 'tense', shaved: 'action', decree: 'tense', tax: 'light', rich: 'light', peasant: 'light', token: 'light', twist: 'tense', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
