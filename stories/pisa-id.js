/* =========================================================================
 * stories/pisa-id.js — "Menara Miring yang Diselamatkan Perang" (character-driven)
 * Facts: construction began 1173; by ~1178, at the third storey, the tower
 * started to lean (soft clay/sand soil, ~3 m foundation). Work then stopped
 * for almost a century while Pisa fought its neighbours (Genoa, Lucca,
 * Florence). Engineers believe the long pause let the soil consolidate —
 * had building continued straight away, the tower would very likely have
 * fallen. When work resumed (~1272) upper storeys were built taller on the
 * low side, so the tower is slightly curved. The bell chamber was finished in
 * 1372; the lean kept growing. Closed in 1990 (~5.5°); 1993–2001 soil was
 * extracted under the high side, straightening it by ~45 cm (now ~4°), and
 * it was deliberately not made vertical.
 * Music: house track (STYLE.music.curious). Framing: ENG.focus + towerC, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const PI = () => root.D.pisa, T = () => root.D.toon, M = () => root.D.medieval;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  // tower geometry mirrored from packs/pisa.js (shots are built before packs load)
  const TH = (n = 8) => { let h = 14; for (let k = 0; k < n; k++) h += (k === 0 ? 170 : k === 7 ? 95 : 105) + 12; return h; };
  const towerC = (x, base, s, n = 8, lean = 0) => { const H = TH(n) * s; return [x + Math.sin(lean) * H * 0.5, base - Math.cos(lean) * H * 0.5]; };
  const DEG = Math.PI / 180;

  const BUILDER = { robe: '#8a5a3a', trim: '#e8c547', hat: 'beret', beard: true, seed: 101 };
  const BUILDER2 = { robe: '#5a6a8a', trim: '#e8c547', hat: 'hood', beard: true, seed: 102 };
  const WORKER = { robe: '#a8784a', trim: '#5a3d22', hat: 'worker', seed: 103 };
  const SOLDIER = (seed) => ({ robe: '#7a2a2a', trim: '#c9a227', hat: 'helmet', armor: true, seed });
  const ENGINEER = { robe: '#f07a2a', trim: '#ffe14a', hat: 'hardhat', glasses: true, mustache: true, seed: 106 };
  const TOUR1 = { robe: '#3fb8c8', trim: '#ffffff', hat: 'tourist', seed: 107 };
  const TOUR2 = { robe: '#e86aa0', trim: '#ffffff', hat: 'tourist', seed: 108 };
  const HOLD = { armL: 2.65, armR: 2.2, lean: -0.12 }; // "holding up the tower" pose (tower to the right)

  const S = {
    ...root.STYLE.base(),
    id: 'pisa-id', lang: 'id', title: 'Menara Miring yang Diselamatkan Perang',
    packs: ['light', 'toon', 'medieval', 'pisa'], voMode: 'continuous', vo: root.VO && root.VO['pisa-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.22, tint: '50,60,40', shade: '#e2dccb' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1500; // piazza ground line
  const piazza = (ctx, lt, o = {}) => PI().piazza(ctx, { t: lt, ground: GY - 160, ...o });
  const banana = (ctx, x, y, s, rot = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-120, -20); ctx.quadraticCurveTo(0, 110, 120, -20); ctx.quadraticCurveTo(0, 50, -120, -20); ctx.closePath(); root.D.fs(ctx, '#ffd84a', root.D.INK, 7);
    root.D.line(ctx, 118, -22, 136, -40, root.D.INK, 12); root.D.ell(ctx, -122, -20, 8, 8); ctx.fillStyle = root.D.INK; ctx.fill();
    ctx.restore();
  };
  const year = (ctx, lt, t0, txt, x = 540, y = 520) => { const q = pop(lt, t0 - 0.05); if (q > 0) root.D.label(ctx, txt, x, y, { size: 96, color: '#ffffff', scale: q, alpha: clamp(q) }); };

  // ====================================================================== 1
  const T1 = [640, GY, 0.9];
  const TO1 = { ...TOUR1, x: 390, y: GY + 120, s: 0.85 }, SO1 = { ...SOLDIER(104), x: 820, y: GY + 150, s: 0.95 };
  S.scenes.push({
    id: 'hook',
    text: 'Menara Pisa seharusnya sudah roboh berabad-abad lalu… dan yang menyelamatkannya justru *perang*.',
    say: 'Menara Pisa seharusnya sudah roboh berabad-abad lalu, dan yang menyelamatkannya justru perang.',
    shots: (sc) => [{ t: 0, ...at(towerC(...T1, 8, 4 * DEG)), zoom: 0.95 }, { t: sc.wt('roboh') - 0.1, ...at(towerC(...T1, 8, 9 * DEG)), zoom: 1.05, shake: 0.4 }, { t: sc.wt('perang') - 0.1, ...at(F(SO1, 'bust')), zoom: 1.4 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('roboh'), tp = sc.wt('perang');
      piazza(ctx, lt);
      const tw = act(lt, [[0, { lean: 4 * DEG }], [tr - 0.05, { lean: 11 * DEG, _d: 0.3 }], [tr + 0.9, { lean: 4 * DEG, _d: 0.4 }]]);
      const scared = lt > tr - 0.05 && lt < tr + 0.9;
      PI().tower(ctx, T1[0], T1[1], { s: T1[2], lean: tw.lean, t: lt, face: { expr: scared ? 'scared' : 'neutral' }, shake: scared ? 0.6 : 0, bells: true });
      char(ctx, { ...TO1, t: lt, ...HOLD, expr: scared ? 'scream' : 'smile', jaw: 1.5, eyeScale: scared ? 1.5 : 1, shake: scared ? 0.6 : 0 });
      const q = pop(lt, tp - 0.12);
      if (q > 0) { PI().banner(ctx, SO1.x + 130, SO1.y - 20, 0.9 * q, lt); char(ctx, { ...SO1, s: SO1.s * q, t: lt, expr: 'smug', armR: 2.75, flip: true }); }
    },
  });

  // ====================================================================== 2
  const B2 = { ...BUILDER, x: 380, y: 1720, s: 1.05 };
  S.scenes.push({
    id: 'start', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1173, pembangunannya dimulai dengan megah.',
    shots: (sc) => [{ t: 0, x: 560, y: 1400, zoom: 1.0 }, { t: sc.wt('megah') - 0.1, ...at(F(B2, 'bust')), zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('megah');
      piazza(ctx, lt, { path: false });
      PI().tower(ctx, 700, GY + 20, { s: 0.95, floors: 1, t: lt, scaffold: true });
      for (const [k, x0] of [[0, 900], [1, 1100]]) { const x = x0 - ((lt * 120 + k * 200) % 700); char(ctx, { ...WORKER, seed: 103 + k, x, y: 1640, s: 0.7, t: lt + k, walk: true, flip: true, expr: 'smile', armL: 2.6, armR: 2.6 }); root.D.ell(ctx, x, 1640 - 0.7 * 420, 50, 34); root.D.fs(ctx, '#ece4d0', root.D.INK, 4); }
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 1.4, point: 1 }], [tm - 0.1, { expr: 'laugh', armL: 2.7, armR: 2.7, squash: 1.08, jump: 30, _d: 0.14 }], [tm + 0.35, { jump: 0, squash: 1 }]]);
      char(ctx, { ...B2, t: lt, ...m, look: 0.6 });
      year(ctx, lt, sc.wt('1173'), '1173', 560, 820);
    },
  });

  // ====================================================================== 3
  const B3 = { ...BUILDER, x: 300, y: 1760, s: 1.0 };
  S.scenes.push({
    id: 'lean', trans: { type: 'cut' },
    text: 'Lima tahun kemudian, baru sampai lantai tiga, menaranya mulai *miring*.',
    shots: (sc) => [{ t: 0, x: 600, y: 1300, zoom: 1.1 }, { t: sc.wt('miring') - 0.1, x: 520, y: 1360, zoom: 1.0, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('miring'), tl = sc.wt('tiga');
      piazza(ctx, lt, { path: false });
      const fl = lt < tl - 0.3 ? 2 : 3;
      const tw = act(lt, [[0, { lean: 0 }], [tm - 0.1, { lean: 7 * DEG, _d: 0.35 }]]);
      PI().tower(ctx, 700, GY + 20, { s: 1.05, floors: fl, t: lt, scaffold: true, lean: tw.lean, face: lt > tm - 0.1 ? { expr: 'scared' } : null, shake: lt > tm - 0.1 && lt < tm + 0.6 ? 0.8 : 0 });
      const m = act(lt, [[0, { expr: 'smile', armR: 1.2, headScale: 1, eyeScale: 1 }], [tm - 0.05, { expr: 'shock', armL: 2.7, armR: 2.7, headScale: 1.35, eyeScale: 1.7, jaw: 1.8, jump: 60, squash: 1.12, _d: 0.12 }], [tm + 0.4, { jump: 0, squash: 0.94 }]]);
      char(ctx, { ...B3, t: lt, ...m, look: 1 });
      year(ctx, lt, 0.1, '1178', 560, 760);
      if (lt > tm) T().emanata(ctx, 300, 1200, '!!', { q: seg(lt, tm, tm + 0.25), t: lt, s: 0.8 });
    },
  });

  // ====================================================================== 4
  S.scenes.push({
    id: 'why', trans: { type: 'pull', dur: 0.3 },
    text: 'Tanahnya lembek, dan fondasinya cuma sedalam tiga meter.',
    shots: (sc) => [{ t: 0, x: 520, y: 960, zoom: 1.05 }, { t: sc.wt('fondasinya') - 0.1, x: 600, y: 980, zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('lembek'), tt = sc.wt('tiga');
      root.D.sky(ctx, ['#5ea9e6', '#bfe2f6', '#f7ecd2'], -500, -500, 2080, 1600);
      const sq = Math.max(0, Math.sin((lt - tl) * 9)) * (lt > tl - 0.1 && lt < tl + 1 ? 1 : 0);
      PI().soil(ctx, -400, 1000, 1880, 1300, { dip: 0.8 + sq * 0.3, dipX: 660, t: lt });
      PI().tower(ctx, 560, 1000, { s: 0.85, floors: 3, lean: 7 * DEG, t: lt, cut: true, face: { expr: 'worried' } });
      // builder pokes the mud: it wobbles
      char(ctx, { ...BUILDER, x: 250, y: 1000, s: 0.75, t: lt, expr: lt > tl ? 'shock' : 'worried', armR: 1.9, point: 1, look: 1, squash: 1 - sq * 0.08, eyeScale: lt > tl ? 1.4 : 1 });
      const q = pop(lt, tt - 0.1);
      if (q > 0) { root.D.line(ctx, 760, 1000, 760, 1080, '#d8333a', 8); root.D.label(ctx, '3 m', 830, 1040, { size: 60, color: '#d8333a', scale: q, alpha: clamp(q) }); }
      if (lt > tl) root.D.label(ctx, 'LEMBEK!', 430, 600, { size: 64, color: '#ffffff', scale: pop(lt, tl), alpha: 1 });
    },
  });

  // ====================================================================== 5
  const S5 = [{ ...SOLDIER(110), x: 360, y: 1760, s: 0.95 }, { ...SOLDIER(111), x: 660, y: 1740, s: 0.9 }];
  S.scenes.push({
    id: 'war', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Lalu Pisa terseret perang dengan kota-kota tetangganya.',
    shots: (sc) => [{ t: 0, x: 540, y: 1480, zoom: 1.05 }, { t: sc.wt('tetangganya') - 0.1, x: 540, y: 1430, zoom: 0.95, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('perang'), tn = sc.wt('tetangganya');
      root.D.sky(ctx, ['#8a5a4a', '#d89a6a', '#f2d2a0'], -500, -500, 2080, 1800);
      ctx.fillStyle = '#8a7a50'; ctx.fillRect(-500, 1250, 2080, 1200);
      PI().catapult(ctx, 880, 1350, 0.7, { arm: seg(lt, tp, tp + 0.4) });
      const rock = seg(lt, tp + 0.2, tp + 1.1); if (rock > 0 && rock < 1) { root.D.ell(ctx, lerp(760, 120, rock), 1150 - Math.sin(rock * Math.PI) * 500, 20, 20); root.D.fs(ctx, '#8a8a8a', root.D.INK, 4); }
      PI().banner(ctx, 160, 1680, 0.9, lt);
      S5.forEach((o, i) => char(ctx, { ...o, t: lt + i, walk: true, expr: lt > tp ? 'determined' : 'neutral', armR: 2.2 + Math.sin(lt * 9 + i) * 0.2, armL: 0.4 }));
      char(ctx, { ...BUILDER, x: 880, y: 1820, s: 0.85, t: lt, expr: 'cry', armL: 2.3, armR: 2.3, flip: true });
      const q = pop(lt, tn - 0.1);
      if (q > 0) root.D.label(ctx, 'GENOA · LUCCA · FIRENZE', 540, 1080, { size: 58, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 6
  S.scenes.push({
    id: 'pause', trans: { type: 'pull', dur: 0.3 },
    text: 'Pembangunan berhenti… hampir seratus tahun.',
    say: 'Pembangunan berhenti, hampir seratus tahun.',
    shots: () => [{ t: 0, x: 600, y: 1250, zoom: 1.05, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('hampir'), cyc = Math.max(0, lt - th) * 3, night = (Math.sin(cyc * Math.PI * 2 - Math.PI / 2) + 1) / 2;
      piazza(ctx, lt, { path: false, sun: night < 0.5, sky: night > 0.5 ? ['#1b2346', '#3a3f6a', '#6a5a7a'] : undefined });
      if (night > 0.02) { ctx.fillStyle = `rgba(20,25,70,${night * 0.45})`; ctx.fillRect(-500, -500, 2080, 3000); }
      PI().tower(ctx, 700, GY + 20, { s: 1.05, floors: 3, lean: 7 * DEG, t: lt, face: { expr: 'sleepy' } });
      const [cx, cy] = towerC(700, GY + 20, 1.05, 3, 7 * DEG);
      for (let k = 0; k < 6; k++) { const gq = clamp((lt - th) * 0.8 - k * 0.1); if (gq > 0) { root.D.ell(ctx, cx + 80 - k * 40, cy - 230 + Math.sin(k) * 8, 22 * gq, 14 * gq); root.D.fs(ctx, '#6aa84a', root.D.INK, 3); } }
      root.D.zzz(ctx, cx + 120, cy - 120, lt);
      const yr = lt < th ? 1178 : Math.min(1272, 1178 + Math.floor((lt - th) * 55));
      M().calendar(ctx, 270, 1000, 0.75, { head: 'TAHUN', text: yr, size: 110 });
    },
  });

  // ====================================================================== 7
  const T7 = [540, 1720, 1.15];
  S.scenes.push({
    id: 'twist', trans: { type: 'push', dur: 0.3, focus: [540, 1100] },
    text: 'Ternyata, jeda panjang itulah yang menyelamatkannya.',
    shots: (sc) => [{ t: 0, ...at(towerC(...T7, 3, 7 * DEG)), zoom: 1.1 }, { t: sc.wt('menyelamatkannya') - 0.1, ...at(towerC(...T7, 3, 7 * DEG)), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menyelamatkannya');
      T().sunburst(ctx, 540, 1350, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      PI().tower(ctx, T7[0], T7[1], { s: T7[2], floors: 3, lean: 7 * DEG, t: lt, face: { expr: lt > tm - 0.1 ? 'relief' : 'neutral' }, shadow: false });
      if (lt > tm - 0.1) { const q = pop(lt, tm - 0.1); ctx.save(); ctx.globalAlpha = clamp(q); ctx.beginPath(); ctx.ellipse(towerC(...T7, 3, 7 * DEG)[0] + 60, 1110, 150 * q, 34 * q, 0, 0, Math.PI * 2); ctx.lineWidth = 16; ctx.strokeStyle = '#fff7b0'; ctx.stroke(); ctx.restore(); }
    },
  });

  // ====================================================================== 8
  S.scenes.push({
    id: 'settle', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Selama ditinggal, tanah di bawahnya pelan-pelan memadat.',
    shots: (sc) => [{ t: 0, x: 560, y: 1000, zoom: 1.0 }, { t: sc.wt('memadat') - 0.1, x: 560, y: 1150, zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('memadat');
      root.D.sky(ctx, ['#5ea9e6', '#bfe2f6', '#f7ecd2'], -500, -500, 2080, 1500);
      const comp = ease.inOut(seg(lt, 0.2, tm + 0.6));
      PI().soil(ctx, -400, 950, 1880, 1350, { dip: 0.8, dipX: 660, compact: comp, t: lt, clayText: comp > 0.6 ? 'MEMADAT ✔' : 'TANAH LIAT LEMBEK' });
      PI().tower(ctx, 560, 950, { s: 0.75, floors: 3, lean: 7 * DEG, t: lt, cut: true, face: { expr: comp > 0.7 ? 'relief' : 'sleepy' } });
      for (let k = 0; k < 3; k++) { const ax = 300 + k * 240, ay = 1350 + ((lt * 120 + k * 50) % 160); root.D.line(ctx, ax, ay - 70, ax, ay, '#ffffff', 10); root.D.poly(ctx, [[ax - 22, ay - 10], [ax + 22, ay - 10], [ax, ay + 22]]); ctx.fillStyle = '#ffffff'; ctx.fill(); }
    },
  });

  // ====================================================================== 9
  const T9 = [520, GY + 20, 0.9];
  S.scenes.push({
    id: 'collapse', trans: { type: 'pull', dur: 0.3 },
    text: 'Kalau langsung diteruskan, menara itu kemungkinan besar sudah *ambruk*.',
    shots: (sc) => [{ t: 0, ...at(towerC(...T9, 8, 7 * DEG)), zoom: 0.9 }, { t: sc.wt('ambruk') - 0.1, x: 760, y: 1250, zoom: 0.95, shake: 0.9 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('diteruskan'), ta = sc.wt('ambruk');
      piazza(ctx, lt, { path: false, buildings: false });
      ctx.fillStyle = 'rgba(150,110,60,.28)'; ctx.fillRect(-500, -500, 2080, 3000); // "imagined" sepia tint
      const fl = Math.min(8, 3 + Math.floor(seg(lt, td - 0.2, ta - 0.5) * 6));
      const fall = ease.inCubic(seg(lt, ta - 0.45, ta + 0.1));
      PI().tower(ctx, T9[0], T9[1], { s: T9[2], floors: fl, lean: lerp(7 * DEG, 85 * DEG, fall), t: lt, face: { expr: fall > 0 ? 'scared' : 'worried' }, shadow: fall < 0.1 });
      if (lt > ta) { T().dust(ctx, 900, GY, (lt - ta) / 0.9, { s: 2.2 }); T().burst(ctx, 820, 1120, 120, { scale: pop(lt, ta, 0.2), text: 'BRAKK!', size: 52 }); }
      root.D.label(ctx, 'BAYANGKAN…', 540, 640, { size: 64, color: '#ffffff', alpha: 0.9 });
      char(ctx, { ...BUILDER, x: 230, y: 1700, s: 0.85, t: lt, expr: fall > 0 ? 'scream' : 'worried', jaw: 1.8, eyeScale: fall > 0 ? 1.5 : 1, armL: fall > 0 ? 2.8 : 0.3, armR: fall > 0 ? 2.8 : 0.3, shake: fall > 0 ? 0.8 : 0 });
    },
  });

  // ====================================================================== 10
  const B10 = { ...BUILDER2, x: 280, y: 1760, s: 1.0 };
  S.scenes.push({
    id: 'resume', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Saat dilanjutkan, lantai atas dibuat lebih tinggi di sisi yang miring.',
    shots: (sc) => [{ t: 0, x: 600, y: 1250, zoom: 1.0 }, { t: sc.wt('tinggi') - 0.1, x: 600, y: 1170, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('dilanjutkan'), tt = sc.wt('tinggi');
      piazza(ctx, lt, { path: false });
      const fl = 3 + Math.floor(seg(lt, tl, sc.dur || 4) * 4.99), ban = seg(lt, tt - 0.3, tt + 1);
      PI().tower(ctx, 700, GY + 20, { s: 0.9, floors: Math.min(7, fl), lean: 7 * DEG, banana: ban, t: lt, scaffold: true, face: { expr: 'neutral', look: -1 } });
      char(ctx, { ...B10, t: lt, expr: lt > tt ? 'smirk' : 'determined', armR: 2.3, point: 1, look: 1, tilt: lt > tt ? Math.sin(lt * 10) * 0.08 : 0 });
      year(ctx, lt, 0.05, '± 1272', 360, 760);
    },
  });

  // ====================================================================== 11
  const T11 = [620, GY + 20, 0.85];
  S.scenes.push({
    id: 'banana', trans: { type: 'cut' },
    text: 'Hasilnya? Menaranya agak melengkung, seperti *pisang*.',
    shots: (sc) => [{ t: 0, ...at(towerC(...T11, 7, 6 * DEG)), zoom: 0.95 }, { t: sc.wt('pisang') - 0.1, x: 560, y: towerC(...T11, 7, 6 * DEG)[1], zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pisang');
      piazza(ctx, lt, { path: false });
      PI().tower(ctx, T11[0], T11[1], { s: T11[2], floors: 7, lean: 6 * DEG, banana: 1.6, t: lt, face: { expr: lt > tp ? 'smug' : 'neutral' } });
      const q = pop(lt, tp - 0.1, 0.3);
      if (q > 0) { banana(ctx, 330, 960, 1.0 * q, -0.6 + Math.sin(lt * 4) * 0.08); root.D.label(ctx, '= ?', 330, 1110, { size: 70, color: '#ffffff', scale: q }); }
      char(ctx, { ...BUILDER2, x: 230, y: 1700, s: 0.8, t: lt, expr: lt > tp ? 'smile' : 'worried', armL: lt > tp ? 1.6 : 0.3, armR: lt > tp ? 1.6 : 0.3, tilt: lt > tp ? 0.15 : 0 });
    },
  });

  // ====================================================================== 12
  const T12 = [600, GY + 20, 0.85];
  S.scenes.push({
    id: 'bell', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Ruang lonceng selesai tahun 1372… tapi miringnya terus bertambah.',
    say: 'Ruang lonceng selesai tahun 1372, tapi miringnya terus bertambah.',
    shots: (sc) => [{ t: 0, x: 620, y: towerC(...T12, 8, 6 * DEG)[1] - 60, zoom: 1.05 }, { t: sc.wt('bertambah') - 0.15, ...at(towerC(...T12, 8, 8 * DEG)), zoom: 0.95, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const ty = sc.wt('1372'), tb = sc.wt('bertambah');
      piazza(ctx, lt, { path: false });
      const tw = act(lt, [[0, { lean: 6 * DEG }], [tb - 0.15, { lean: 9 * DEG, _d: 0.6 }]]);
      PI().tower(ctx, T12[0], T12[1], { s: T12[2], floors: 8, banana: 1.6, lean: tw.lean, t: lt, bells: true, ring: lt > ty - 0.1 && lt < tb ? 1 : 0, face: { expr: lt > tb - 0.1 ? 'worried' : 'relief' } });
      year(ctx, lt, ty, '1372', 300, 520);
      if (lt > ty && lt < tb) root.D.label(ctx, 'DING!', 840, 460, { size: 70, color: '#ffd23f', scale: pop(lt, ty) });
      if (lt > tb) { const [cx, cy] = towerC(...T12, 8, 9 * DEG); T().spray(ctx, cx - 40, cy + 80, { t: lt, s: 1.1 }); }
    },
  });

  // ====================================================================== 13
  const T13 = [640, GY + 20, 0.85];
  S.scenes.push({
    id: 'close', trans: { type: 'pull', dur: 0.3 },
    text: 'Tahun 1990, menara ditutup: miringnya sudah lima setengah derajat.',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.0 }, { t: sc.wt('derajat') - 0.1, x: 560, y: 1100, zoom: 0.92 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('ditutup'), tl = sc.wt('lima');
      piazza(ctx, lt);
      PI().tower(ctx, T13[0], T13[1], { s: T13[2], floors: 8, banana: 1.6, lean: 5.5 * DEG, t: lt, face: { expr: 'worried' } });
      for (const [o, x, f] of [[TOUR1, 200, false], [TOUR2, 900, true]]) char(ctx, { ...o, x, y: 1800, s: 0.9, t: lt, expr: lt > td ? 'cry' : 'smile', armL: lt > td ? 2.3 : 0.4, armR: lt > td ? 2.3 : 0.4, flip: f });
      if (lt > td - 0.1) { const q = ease.outBack(seg(lt, td - 0.1, td + 0.2)); PI().tape(ctx, -100, 1620 - 40 * q, 1180, 1580 - 40 * q); }
      year(ctx, lt, 0.05, '1990', 540, 620);
      if (lt > tl - 0.1) { ctx.save(); const q = pop(lt, tl - 0.1); ctx.translate(300, 1180); ctx.scale(q, q); PI().protractor(ctx, 0, 0, 160, 5.5, { exaggerate: 2 }); ctx.restore(); }
    },
  });

  // ====================================================================== 14
  const E14 = { ...ENGINEER, x: 150, y: 1150, s: 0.75 };
  S.scenes.push({
    id: 'fix', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Insinyur menyedot tanah dari sisi yang tinggi, dan menegakkannya empat puluh lima sentimeter.',
    shots: (sc) => [{ t: 0, x: 420, y: 1000, zoom: 1.05 }, { t: sc.wt('empat') - 0.1, x: 580, y: 950, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('menyedot'), te = sc.wt('empat');
      root.D.sky(ctx, ['#5ea9e6', '#bfe2f6', '#f7ecd2'], -500, -500, 2080, 1700);
      const q = ease.inOut(seg(lt, ts, te + 0.6)), lean = lerp(5.5, 4, q) * DEG;
      PI().soil(ctx, -400, 1150, 1880, 1200, { dip: 0.8, dipX: 760, compact: 1, t: lt, label: false, tubes: [{ x: 470, q: lt > ts ? 1 : 0 }, { x: 400, q: lt > ts ? 1 : 0 }] });
      PI().tower(ctx, 620, 1150, { s: 0.55, floors: 8, banana: 1.6, lean, t: lt, cut: true, face: { expr: q > 0.5 ? 'relief' : 'worried' } });
      PI().drill(ctx, 330, 1150, 0.55, { t: lt, on: lt > ts });
      char(ctx, { ...E14, t: lt, expr: 'smug', armR: 1.9, point: 1, look: 1 });
      const k = pop(lt, te - 0.1);
      if (k > 0) root.D.label(ctx, '↺ 45 cm', 820, 520, { size: 84, color: '#ffffff', scale: k, alpha: clamp(k) });
    },
  });

  // ====================================================================== 15
  const E15 = { ...ENGINEER, x: 360, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'stop', trans: { type: 'cut' },
    text: 'Tapi mereka sengaja berhenti, tidak sampai tegak.',
    shots: (sc) => [{ t: 0, ...at(F(E15, 'bust')), zoom: 1.3 }, { t: sc.wt('tegak') - 0.1, x: 540, y: 1280, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('berhenti'), tt = sc.wt('tegak');
      piazza(ctx, lt);
      PI().tower(ctx, 760, GY + 20, { s: 0.8, floors: 8, banana: 1.6, lean: 4 * DEG, t: lt, face: { expr: lt > tt - 0.1 ? 'wink' : 'neutral' } });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.4, armL: 0.3 }], [tb - 0.1, { expr: 'smug', armR: 2.9, squash: 1.06, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...E15, t: lt, ...m, look: 0.5 });
      if (lt > tt - 0.1) { const q = pop(lt, tt - 0.1); ctx.save(); ctx.translate(560, 820); ctx.scale(q, q); PI().protractor(ctx, 0, 0, 140, 4, { exaggerate: 2, text: '≈ 4°' }); ctx.restore(); }
    },
  });

  // ====================================================================== 16
  const T16 = [700, GY + 20, 0.85];
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Karena siapa yang mau foto… di menara yang *tegak*?',
    say: 'Karena siapa yang mau foto, di menara yang tegak?',
    shots: (sc) => [{ t: 0, x: 520, y: 1300, zoom: 1.0 }, { t: sc.wt('tegak') - 0.12, x: 540, y: 1340, zoom: 1.08, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tegak');
      piazza(ctx, lt);
      const straight = lt > tt - 0.12;
      PI().tower(ctx, T16[0], T16[1], { s: T16[2], floors: 8, banana: straight ? 0 : 1.6, lean: straight ? 0 : 4 * DEG, t: lt, face: { expr: straight ? 'neutral' : 'smug' } });
      for (const [o, x, s] of [[TOUR1, 230, 0.95], [TOUR2, 450, 0.85]]) {
        const pose = straight ? { expr: 'neutral', armL: 0.1, armR: 0.1, lean: 0, eyeScale: 0.8 } : { ...HOLD, expr: 'laugh', laugh: true };
        char(ctx, { ...o, x, y: 1780, s, t: lt, ...pose });
      }
      if (straight) root.D.label(ctx, 'krik… krik…', 340, 1150, { size: 50, color: '#ffffff', scale: pop(lt, tt, 0.2) });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'roboh', type: 'creak', gain: 0.7 },
    { scene: 'hook', word: 'perang', type: 'pop' },
    { scene: 'start', word: 'megah', type: 'chime', gain: 0.5 },
    { scene: 'lean', word: 'miring', type: 'slideDown', gain: 0.7 },
    { scene: 'why', word: 'lembek', type: 'boing', gain: 0.5 },
    { scene: 'why', word: 'tiga', type: 'pop' },
    { scene: 'war', word: 'perang', type: 'whoosh', gain: 0.5 },
    { scene: 'war', word: 'tetangganya', type: 'thump' },
    { scene: 'pause', word: 'hampir', type: 'tick', gain: 0.6 },
    { scene: 'twist', word: 'menyelamatkannya', type: 'chime', gain: 0.6 },
    { scene: 'collapse', word: 'ambruk', type: 'crumble', gain: 0.8 },
    { scene: 'resume', word: 'tinggi', type: 'pop' },
    { scene: 'banana', word: 'pisang', type: 'boing', gain: 0.6 },
    { scene: 'bell', word: '1372', type: 'gong', gain: 0.4 },
    { scene: 'bell', word: 'bertambah', type: 'creak', gain: 0.6 },
    { scene: 'close', word: 'ditutup', type: 'thump' },
    { scene: 'fix', word: 'menyedot', type: 'hum', dur: 1.5, gain: 0.4 },
    { scene: 'fix', word: 'empat', type: 'pop' },
    { scene: 'stop', word: 'berhenti', type: 'click' },
    { scene: 'punch', word: 'tegak', type: 'boing', gain: 0.6 },
  ];
  S.music.mood = { hook: 'light', start: 'light', lean: 'tense', why: 'calm', war: 'action', pause: 'calm', twist: 'light', settle: 'calm', collapse: 'tense', resume: 'light', banana: 'light', bell: 'light', close: 'tense', fix: 'light', stop: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
