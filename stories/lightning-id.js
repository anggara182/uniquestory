/* =========================================================================
 * stories/lightning-id.js — "Pria yang Tujuh Kali Disambar Petir"
 * Facts: Roy Sullivan (1912–1983), ranger at Shenandoah National Park,
 * Virginia, was struck by lightning seven times between 1942 and 1977 and
 * survived all of them (Guinness World Record): 1942 lookout tower (lost a big
 * toenail), 1969 in his truck (eyebrows burned off), 1970 in his yard (shoulder),
 * 1972 and 1973 hair set on fire (1973 after he thought he had outrun a cloud),
 * 1976 ankle, 1977 while fishing. Konon he kept a bucket of water handy and
 * people kept their distance in storms; two burned hats went to Guinness
 * exhibits. Lifetime odds of being struck are often quoted as ~1 in 15,000.
 * Strikes are slapstick; nobody is shown badly hurt.
 * Music: house track (STYLE.music.bright). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const ST = () => root.D.storm, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const ROY = { robe: '#7f8458', trim: '#3e3a26', hat: 'ranger', patch: 'NPS', seed: 201 };
  const PAL1 = { robe: '#6a7a8a', trim: '#2a2a30', hat: 'worker', mustache: true, seed: 202 };
  const PAL2 = { robe: '#8a5a4a', trim: '#3a2a1a', hat: 'ranger', beard: true, seed: 203 };

  const S = {
    ...root.STYLE.base(),
    id: 'lightning-id', lang: 'id', title: 'Pria yang Tujuh Kali Disambar Petir',
    packs: ['light', 'toon', 'storm'], voMode: 'continuous', vo: root.VO && root.VO['lightning-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '40,50,70', shade: '#d4dae4' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  /** a strike at local time ts: bolt for 0.35 s + white flash for 0.1 s; returns k (0..1 since strike, clamped) */
  const strike = (ctx, lt, ts, from, to, seed = 0) => {
    const d = lt - ts;
    if (d >= 0 && d < 0.35) ST().bolt(ctx, from[0], from[1], to[0], to[1], { t: lt, seed, alpha: 1 - d / 0.35 });
    if (d >= 0 && d < 0.4) ST().sparks(ctx, to[0], to[1], lt, { s: 1.2 });
    return clamp(d / 0.6);
  };
  const flashOv = (ctx, lt, ts) => { const d = lt - ts; if (d >= 0 && d < 0.12) ST().flash(ctx, 0.85 * (1 - d / 0.12)); };
  /** screen-space strike counter */
  const tally = (n, tsFn) => (ctx, lt, p, sc) => {
    const ts = tsFn ? tsFn(sc) : -1, nn = typeof n === 'function' ? n(lt, sc) : n;
    ST().tally(ctx, 540, 250, 0.62, nn, { since: ts >= 0 ? lt - ts : 1 });
  };

  // ====================================================================== 1
  const R1 = { ...ROY, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'hook',
    text: 'Ada satu pria yang disambar petir… tujuh kali.',
    say: 'Ada satu pria yang disambar petir, tujuh kali.',
    shots: (sc) => [{ t: 0, ...at(F(R1, 'bust')), zoom: 1.3 }, { t: sc.wt('tujuh') - 0.1, x: 500, y: F(R1, 'bust')[1] - 140, zoom: 0.95 }],
    overlay(ctx, lt, p, sc) { flashOv(ctx, lt, sc.wt('petir')); },
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('petir'), tt = sc.wt('tujuh');
      ST().park(ctx, { t: lt, ground: GY, storm: 1, rain: 0.6 });
      ST().cloud(ctx, { x: 360, y: 760, s: 0.95, t: lt, expr: lt > tp ? 'laugh' : 'sneaky', look: 0.8, charge: seg(lt, tp - 0.6, tp) });
      const zap = lt > tp && lt < tp + 0.09;
      const m = act(lt, [[0, { expr: 'smile', armL: 0.2, armR: 0.2, headScale: 1, eyeScale: 1, squash: 1 }], [tp, { expr: 'shock', armL: 2.9, armR: 2.9, headScale: 1.3, eyeScale: 1.6, squash: 1.14, _d: 0.1 }], [tp + 0.5, { squash: 0.94, expr: 'dizzy' }]]);
      if (zap) ST().xray(ctx, R1); else char(ctx, { ...R1, t: lt, ...m, hat: lt > tp ? 'ranger_burnt' : 'ranger', shake: lt > tp && lt < tp + 0.6 ? 1 : 0 });
      if (lt > tp + 0.09) ST().frizz(ctx, { ...R1, ...m }, { t: lt });
      strike(ctx, lt, tp, [360, 830], [540, F(R1, 'face')[1] - 120]);
      const q = pop(lt, tt - 0.05, 0.3);
      if (q > 0) T().burst(ctx, 760, 1000, 150, { scale: q, text: '7×', size: 120, color: '#ffe14a', textColor: '#1c1a20' });
    },
  });

  // ====================================================================== 2
  const R2 = { ...ROY, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'who', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Namanya Roy Sullivan, penjaga Taman Nasional Shenandoah.',
    say: 'Namanya Roi Salivan, penjaga Taman Nasional Syenando.',
    shots: (sc) => [{ t: 0, ...at(F(R2, 'bust')), zoom: 1.35 }, { t: sc.wt('penjaga') - 0.1, x: 540, y: 1330, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('penjaga');
      ST().park(ctx, { t: lt, ground: GY, station: true, stationX: 600 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3 }], [0.25, { armR: 2.75, expr: 'smirk', squash: 1.05, _d: 0.14 }]]);
      char(ctx, { ...R2, t: lt, ...m });
      const q = pop(lt, 0.2);
      if (q > 0) root.D.label(ctx, 'ROY SULLIVAN', 540, F(R2, 'face')[1] - 250, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q) });
      const q2 = pop(lt, tj);
      if (q2 > 0) root.D.label(ctx, 'SHENANDOAH · VIRGINIA', 540, 800, { size: 52, color: '#ffe14a', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 3
  const R3 = { ...ROY, x: 540, y: 1680, s: 1.1 };
  S.scenes.push({
    id: 'odds', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Peluang tersambar petir seumur hidup kira-kira satu banding lima belas ribu.',
    shots: () => [{ t: 0, x: 540, y: 1130, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('satu');
      T().sunburst(ctx, 540, 1000, { t: lt, c1: '#9fc8f0', c2: '#86b6e6', spin: 0.12 });
      // 15,000 people as a dot field, one of them lit
      for (let i = 0; i < 260; i++) { const x = 120 + (i % 20) * 44, y = 580 + Math.floor(i / 20) * 34; root.D.ell(ctx, x, y, 9, 9); ctx.fillStyle = i === 137 && lt > ts ? '#ffe14a' : 'rgba(30,40,60,.35)'; ctx.fill(); }
      const q = pop(lt, ts - 0.05, 0.3);
      if (q > 0) root.D.label(ctx, '≈ 1 : 15.000', 540, 1050, { size: 100, color: '#1c1a20', scale: q, alpha: clamp(q) });
      char(ctx, { ...R3, t: lt, expr: lt > ts ? 'smug' : 'smile', armL: 1.2, armR: 1.2, tilt: lt > ts ? -0.1 : 0, shadow: false, headScale: 1.05 });
    },
  });

  // ====================================================================== 4
  S.scenes.push({
    id: 's1', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Tahun 1942, petir pertama menyambarnya di menara pengawas. Kuku jempol kakinya copot.',
    shots: (sc) => [{ t: 0, x: 540, y: 820, zoom: 0.9 }, { t: sc.wt('kuku') - 0.1, x: 540, y: 1420, zoom: 1.3 }],
    overlay(ctx, lt, p, sc) { flashOv(ctx, lt, sc.wt('menyambarnya')); tally(lt > sc.wt('menyambarnya') ? 1 : 0, (s) => s.wt('menyambarnya'))(ctx, lt, p, sc); },
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menyambarnya'), tk = sc.wt('kuku');
      ST().park(ctx, { t: lt, ground: GY, storm: 1, rain: 0.5 });
      if (lt < tk - 0.1) {
        ST().tower(ctx, 540, GY + 100, 0.95, { rider: (c) => char(c, { ...ROY, x: 0, y: -620, s: 0.5, t: lt, expr: lt > tm ? 'shock' : 'calm', eyeScale: lt > tm ? 1.5 : 1, shadow: false, armR: lt > tm ? 2.8 : 0.2 }) });
        ST().cloud(ctx, { x: 760, y: 260, s: 0.8, t: lt, expr: lt > tm ? 'laugh' : 'sneaky', look: -1, flip: true });
        strike(ctx, lt, tm, [700, 330], [540, GY + 100 - 0.95 * 960]);
      } else {
        // aftermath on the ground: hopping, toenail flying off
        const R = { ...ROY, x: 540, y: 1740, s: 1.05, hat: 'ranger_burnt' };
        char(ctx, { ...R, t: lt, expr: 'scream', jaw: 1.6, eyeScale: 1.4, jump: Math.abs(Math.sin(lt * 9)) * 50, armL: 2.6, armR: 1.2, tilt: Math.sin(lt * 9) * 0.1 });
        const q = seg(lt, tk, tk + 0.8);
        if (q > 0 && q < 1) { const nx = 600 + q * 260, ny = 1720 - Math.sin(q * Math.PI) * 380; root.D.ell(ctx, nx, ny, 16, 10, q * 12); root.D.fs(ctx, '#f6e6d6', root.D.INK, 4); }
        if (lt > tk) T().burst(ctx, 820, 1460, 70, { scale: pop(lt, tk, 0.2), text: 'TING!', size: 30, rot: 0.2 });
      }
    },
  });

  // ====================================================================== 5
  S.scenes.push({
    id: 's2', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1969, di dalam truknya. Alisnya hangus.',
    shots: (sc) => [{ t: 0, x: 560, y: 1080, zoom: 1.0 }, { t: sc.wt('alisnya') - 0.1, x: 685, y: 1090, zoom: 1.8 }],
    overlay(ctx, lt, p, sc) { flashOv(ctx, lt, sc.wt('truknya')); tally(lt > sc.wt('truknya') ? 2 : 1, (s) => s.wt('truknya'))(ctx, lt, p, sc); },
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('truknya'), ta = sc.wt('alisnya');
      ST().park(ctx, { t: lt, ground: GY, storm: 1, rain: 0.5, scroll: lt * 300 });
      const hit = lt > tt;
      ST().truck(ctx, { x: 520, y: 1400, s: 1.1, t: lt, bounce: 0.4, smoke: hit ? 1 : 0,
        rider: (c) => { const o = { ...ROY, x: 150, y: -110, s: 0.55, t: lt, expr: hit ? 'shock' : 'smile', eyeScale: hit ? 1.6 : 1, headScale: lt > ta - 0.1 ? 1.15 : 1, shadow: false }; char(c, o); if (lt > ta - 0.1) { T().smoke(c, 150, -330, { t: lt, s: 0.4 }); } } });
      ST().cloud(ctx, { x: 560, y: 560, s: 0.85, t: lt, expr: hit ? 'laugh' : 'sneaky' });
      strike(ctx, lt, tt, [560, 640], [600, 1400 - 1.1 * 350]);
      if (lt > ta) T().emanata(ctx, 800, 960, '?', { q: seg(lt, ta, ta + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 6
  const R6 = { ...ROY, x: 600, y: 1740, s: 1.05 };
  S.scenes.push({
    id: 's3', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Setahun kemudian, di halaman rumah. Bahunya terbakar.',
    shots: (sc) => [{ t: 0, x: 580, y: 1320, zoom: 1.0 }, { t: sc.wt('bahunya') - 0.1, ...at(F(R6, 'bust')), zoom: 1.35 }],
    overlay(ctx, lt, p, sc) { flashOv(ctx, lt, sc.wt('bahunya') - 0.15); tally(lt > sc.wt('bahunya') - 0.15 ? 3 : 2, (s) => s.wt('bahunya') - 0.15)(ctx, lt, p, sc); },
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bahunya') - 0.15;
      ST().yard(ctx, { t: lt, ground: GY, storm: lt > 0.3 ? 1 : 0 });
      ST().cloud(ctx, { x: 820, y: 520, s: 0.85, t: lt, expr: lt > tb ? 'laugh' : 'sneaky', look: -0.6, flip: true });
      const hit = lt > tb;
      char(ctx, { ...R6, t: lt, expr: hit ? 'scream' : 'smile', jaw: 1.4, armR: hit ? 2.8 : 2.2, armL: hit ? 2.4 : 0.3, look: 0.5, shake: hit && lt < tb + 0.6 ? 1 : 0 });
      if (hit) T().smoke(ctx, R6.x + 50, R6.y - 240, { t: lt, s: 0.8 });
      strike(ctx, lt, tb, [800, 600], [R6.x + 50, R6.y - 240]);
    },
  });

  // ====================================================================== 7
  const R7 = { ...ROY, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'hair', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Lalu rambutnya terbakar. Dua kali.',
    shots: (sc) => [{ t: 0, ...at(F(R7, 'bust')), zoom: 1.35 }, { t: sc.wt('dua') - 0.1, x: 540, y: F(R7, 'bust')[1] - 40, zoom: 1.15, shake: 0.4 }],
    overlay(ctx, lt, p, sc) { flashOv(ctx, lt, sc.wt('rambutnya')); flashOv(ctx, lt, sc.wt('dua')); tally(lt > sc.wt('rambutnya') ? 4 : 3, (s) => s.wt('rambutnya'))(ctx, lt, p, sc); },
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('rambutnya'), td = sc.wt('dua');
      ST().park(ctx, { t: lt, ground: GY, storm: 1, rain: 0.4 });
      const m = act(lt, [[0, { expr: 'worried', look: 0, headScale: 1.1 }], [tr, { expr: 'shock', eyeScale: 1.5, headScale: 1.25, squash: 1.1, _d: 0.1 }], [td, { expr: 'panic', eyeScale: 1.4, squash: 1.12, _d: 0.1 }]]);
      const o = { ...R7, ...m, t: lt, hat: lt > tr ? 'ranger_burnt' : 'ranger', armL: lt > tr ? 2.7 : 0.2, armR: lt > tr ? 2.7 : 0.2 };
      char(ctx, o);
      if (lt > tr) ST().frizz(ctx, o, { t: lt, amt: lt > td ? 1.3 : 1 });
      strike(ctx, lt, tr, [540, 300], [540, F(R7, 'face')[1] - 150], 1);
      strike(ctx, lt, td, [400, 300], [540, F(R7, 'face')[1] - 150], 2);
      if (lt > td) T().burst(ctx, 820, 900, 90, { scale: pop(lt, td, 0.2), text: '×2', size: 54, color: '#ffe14a', textColor: '#1c1a20' });
    },
  });

  // ====================================================================== 8
  S.scenes.push({
    id: 'outrun', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Yang kedua, dia sempat merasa sudah lolos dari awan itu.',
    shots: (sc) => [{ t: 0, x: 560, y: 1300, zoom: 1.0 }, { t: sc.wt('lolos') - 0.1, x: 717, y: 1150, zoom: 1.5 }],
    overlay: tally(4),
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('lolos');
      ST().park(ctx, { t: lt, ground: GY, storm: 0.3, scroll: lt * 1400 });
      const fall = seg(lt, 0, sc.dur || 3);
      ST().cloud(ctx, { x: lerp(160, -140, fall), y: 520, s: 0.8, t: lt, expr: 'angry', look: 1 });
      T().motion(ctx, 260, 1300, { t: lt, len: 260, h: 300, dir: -1, n: 6 });
      ST().truck(ctx, { x: 560, y: 1450, s: 1.05, t: lt, bounce: 0.6,
        rider: (c) => char(c, { ...ROY, hat: 'ranger_burnt', x: 150, y: -110, s: 0.55, t: lt, expr: lt > tl ? 'smug' : 'determined', headScale: lt > tl ? 1.15 : 1, shadow: false }) });
      if (lt > tl) T().emanata(ctx, 820, 980, '♪', { q: seg(lt, tl, tl + 0.25), t: lt, s: 0.6, color: '#3f7fc4' });
    },
  });

  // ====================================================================== 9
  const R9 = { ...ROY, hat: 'ranger_burnt', x: 560, y: 1680, s: 1.1 };
  S.scenes.push({
    id: 'follow', trans: { type: 'cut' },
    text: 'Ternyata, awannya mengikuti.',
    shots: (sc) => [{ t: 0, x: 560, y: 1120, zoom: 1.0 }, { t: sc.wt('mengikuti') + 0.2, x: 560, y: 1150, zoom: 1.0, shake: 0.6 }],
    overlay(ctx, lt, p, sc) { const ts = sc.wt('mengikuti') + 0.3; flashOv(ctx, lt, ts); tally(lt > ts ? 5 : 4, () => ts)(ctx, lt, p, sc); },
    draw(ctx, lt, p, sc) {
      const tf = sc.wt('awannya'), ts = sc.wt('mengikuti') + 0.3;
      ST().park(ctx, { t: lt, ground: GY, storm: 1 });
      const q = ease.outBack(seg(lt, tf - 0.2, tf + 0.3));
      ST().cloud(ctx, { x: lerp(-300, 560, q), y: 600, s: 0.95, t: lt, expr: lt > ts ? 'laugh' : 'sneaky', look: 0.3, charge: seg(lt, ts - 0.5, ts) });
      const m = act(lt, [[0, { expr: 'smile', look: 1, headScale: 1 }], [tf + 0.2, { expr: 'shock', look: 0, tilt: -0.25, eyeScale: 1.6, headScale: 1.25, _d: 0.12 }], [ts, { expr: 'dizzy', squash: 0.9, tilt: 0 }]]);
      if (lt > ts && lt < ts + 0.09) ST().xray(ctx, R9); else char(ctx, { ...R9, t: lt, ...m });
      if (lt > ts + 0.09) ST().frizz(ctx, { ...R9, ...m }, { t: lt });
      strike(ctx, lt, ts, [560, 680], [560, F(R9, 'face')[1] - 130]);
    },
  });

  // ====================================================================== 10
  const R10 = { ...ROY, hat: 'ranger_burnt', x: 540, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 's6', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tahun 1976, pergelangan kakinya. Tahun 1977, saat dia memancing.',
    shots: (sc) => [{ t: 0, ...at(F(R10, 'body')), zoom: 1.2 }, { t: sc.wt('tahun', 1) - 0.1, x: 540, y: 1180, zoom: 1.0 }],
    overlay(ctx, lt, p, sc) {
      const t6 = sc.wt('pergelangan'), t7 = sc.wt('memancing'), t2 = sc.wt('tahun', 1) - 0.1;
      flashOv(ctx, lt, t6); flashOv(ctx, lt, t2); flashOv(ctx, lt, t7);
      tally(lt > t7 ? 7 : lt > t6 ? 6 : 5, (s) => (lt > t7 ? t7 : t6))(ctx, lt, p, sc);
    },
    draw(ctx, lt, p, sc) {
      const t6 = sc.wt('pergelangan'), t7 = sc.wt('memancing'), t2 = sc.wt('tahun', 1) - 0.1;
      if (lt < t2) {
        ST().park(ctx, { t: lt, ground: GY, storm: 1, rain: 0.4 });
        ST().cloud(ctx, { x: 300, y: 600, s: 0.8, t: lt, expr: lt > t6 ? 'laugh' : 'sneaky', look: 1 });
        const hit = lt > t6;
        char(ctx, { ...R10, t: lt, expr: hit ? 'scream' : 'worried', jaw: 1.4, jump: hit ? Math.abs(Math.sin(lt * 9)) * 50 : 0, armL: hit ? 2.4 : 0.3, armR: hit ? 2.4 : 0.3 });
        if (hit) T().smoke(ctx, R10.x + 30, R10.y - 20, { t: lt, s: 0.6 });
        strike(ctx, lt, t6, [330, 680], [R10.x + 30, R10.y - 30]);
      } else {
        ST().lake(ctx, { t: lt, ground: 1050, storm: 1, rain: 0.5, boat: [540, 1560, 1] });
        const hit = lt > t7;
        char(ctx, { ...R10, x: 520, y: 1520, s: 0.95, t: lt, expr: hit ? 'shock' : 'calm', eyeScale: hit ? 1.6 : 1, armR: 1.4, shadow: false });
        root.D.line(ctx, 660, 1260, 900, 1000, root.D.INK, 7); root.D.line(ctx, 900, 1000, 920, 1560, 'rgba(28,26,32,.6)', 2); // rod + line
        if (hit) ST().frizz(ctx, { ...R10, x: 520, y: 1520, s: 0.95 }, { t: lt });
        ST().cloud(ctx, { x: 760, y: 640, s: 0.85, t: lt, expr: hit ? 'laugh' : 'sneaky', look: -1, flip: true });
        strike(ctx, lt, t7, [760, 720], [520, 1520 - 0.95 * 460]);
      }
    },
  });

  // ====================================================================== 11
  const R11 = { ...ROY, hat: 'ranger_burnt', x: 540, y: 1780, s: 1.15 };
  S.scenes.push({
    id: 'survive', trans: { type: 'pull', dur: 0.3 },
    text: 'Dan dia selamat dari ketujuh sambaran itu.',
    shots: (sc) => [{ t: 0, ...at(F(R11, 'bust')), zoom: 1.3 }, { t: sc.wt('ketujuh') - 0.1, x: 540, y: F(R11, 'bust')[1] - 120, zoom: 1.0 }],
    overlay: tally(7),
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('selamat');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const m = act(lt, [[0, { expr: 'dizzy', squash: 0.94, armL: 0.2, armR: 0.2 }], [ts - 0.1, { expr: 'laugh', squash: 1.1, jump: 50, armL: 2.7, armR: 2.7, _d: 0.14 }], [ts + 0.4, { jump: 0, squash: 1 }]]);
      const o = { ...R11, ...m, t: lt, shadow: false };
      char(ctx, o); ST().frizz(ctx, o, { t: lt, smoke: true, amt: 0.9 });
    },
  });

  // ====================================================================== 12
  S.scenes.push({
    id: 'record', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Namanya masuk rekor dunia Guinness, dan dua topinya yang hangus dipajang.',
    say: 'Namanya masuk rekor dunia Ginnes, dan dua topinya yang hangus dipajang.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.05 }, { t: sc.wt('topinya') - 0.15, x: 540, y: 1330, zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('topinya');
      ctx.fillStyle = '#2a3442'; ctx.fillRect(-400, -400, 1880, 2700);
      const g = ctx.createRadialGradient(540, 1000, 50, 540, 1000, 900); g.addColorStop(0, 'rgba(255,230,160,.35)'); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1880, 2700);
      const q = pop(lt, 0.05, 0.35);
      ST().cert(ctx, 540, 900, 1.1 * q, { rot: -0.03 });
      ctx.fillStyle = '#3a4656'; ctx.fillRect(-400, 1560, 1880, 800);
      for (const [x, k] of [[360, 0], [720, 1]]) { const q2 = pop(lt, th - 0.1 + k * 0.12, 0.3); if (q2 > 0) ST().hatProp(ctx, x, 1300 + (1 - q2) * 300, 1.0, { t: lt }); }
    },
  });

  // ====================================================================== 13
  const R13 = { ...ROY, hat: 'ranger', x: 460, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'bucket', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Konon, dia selalu menyiapkan seember air di dekatnya.',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 1.05 }, { t: sc.wt('seember') - 0.1, x: 600, y: 1400, zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('seember');
      ST().park(ctx, { t: lt, ground: GY, station: true, stationX: 640, storm: 0.6 });
      ST().cloud(ctx, { x: 860, y: 520, s: 0.7, t: lt, expr: 'sneaky', look: -1, flip: true });
      const qb = pop(lt, tb - 0.1, 0.3);
      if (qb > 0) ST().bucket(ctx, 740, 1700, 1.1 * qb, { t: lt });
      char(ctx, { ...R13, t: lt, expr: 'worried', look: 0.9, lookY: -1, sweat: 1, armR: lt > tb ? 1.3 : 0.2, tilt: -0.08 });
      if (lt > tb + 0.3) T().emanata(ctx, 300, 1150, '…', { q: seg(lt, tb + 0.3, tb + 0.6), t: lt, s: 0.5 });
    },
  });

  // ====================================================================== 14
  S.scenes.push({
    id: 'punch', trans: { type: 'pull', dur: 0.3 },
    text: 'Dan setiap kali langit mendung, teman-temannya langsung menjaga *jarak*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1200, zoom: 1.05 }, { t: sc.wt('jarak') - 0.12, x: 540, y: 1250, zoom: 1.1, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mendung'), tj = sc.wt('jarak');
      const dark = seg(lt, tm - 0.1, tm + 0.4);
      ST().park(ctx, { t: lt, ground: GY, storm: dark, station: true, stationX: 540 });
      const qc = ease.outBack(seg(lt, tm - 0.1, tm + 0.35));
      if (qc > 0) ST().cloud(ctx, { x: 540, y: lerp(-200, 720, qc), s: 0.9, t: lt, expr: 'smug', look: 0 });
      const run = ease.inCubic(seg(lt, tj - 0.25, tj + 0.3));
      char(ctx, { ...PAL1, x: lerp(250, -300, run), y: 1650, s: 0.95, t: lt, expr: run > 0 ? 'panic' : 'smile', walk: run > 0, flip: run > 0, lean: run > 0 ? -0.2 : 0 });
      char(ctx, { ...PAL2, x: lerp(830, 1380, run), y: 1650, s: 0.95, t: lt, expr: run > 0 ? 'panic' : 'laugh', walk: run > 0, lean: run > 0 ? 0.2 : 0 });
      char(ctx, { ...ROY, hat: 'ranger_burnt', x: 540, y: 1690, s: 1.05, t: lt, expr: lt > tj ? 'cry' : 'smile', look: lt > tj ? 0 : 0.5, squash: lt > tj ? 0.92 : 1 });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'petir', type: 'boom', gain: 0.7 },
    { scene: 'hook', word: 'tujuh', type: 'pop' },
    { scene: 'who', at: 0.25, type: 'chime', gain: 0.5 },
    { scene: 'odds', word: 'satu', type: 'pop' },
    { scene: 'odds', word: 'lima', type: 'tick', gain: 0.6 },
    { scene: 's1', word: 'menyambarnya', type: 'boom', gain: 0.7 },
    { scene: 's1', word: 'kuku', type: 'clink', gain: 0.5 },
    { scene: 's2', word: 'truknya', type: 'boom', gain: 0.7 },
    { scene: 's2', word: 'alisnya', type: 'boing', gain: 0.5 },
    { scene: 's3', word: 'bahunya', type: 'boom', gain: 0.7, offset: -0.15 },
    { scene: 'hair', word: 'rambutnya', type: 'bang', gain: 0.6 },
    { scene: 'hair', word: 'dua', type: 'bang', gain: 0.6 },
    { scene: 'outrun', at: 0, type: 'rumble', sceneDur: true, gain: 0.4 },
    { scene: 'outrun', word: 'lolos', type: 'whistle', gain: 0.4 },
    { scene: 'follow', word: 'awannya', type: 'slideUp', gain: 0.6 },
    { scene: 'follow', word: 'mengikuti', type: 'boom', gain: 0.7, offset: 0.3 },
    { scene: 's6', word: 'pergelangan', type: 'bang', gain: 0.6 },
    { scene: 's6', word: 'memancing', type: 'boom', gain: 0.7 },
    { scene: 'survive', word: 'selamat', type: 'chime', gain: 0.6 },
    { scene: 'record', at: 0.05, type: 'pop' },
    { scene: 'record', word: 'topinya', type: 'pops', dur: 0.4, gain: 0.5 },
    { scene: 'bucket', word: 'seember', type: 'pour', dur: 0.8, gain: 0.5 },
    { scene: 'punch', word: 'mendung', type: 'rumble', dur: 1.2, gain: 0.5 },
    { scene: 'punch', word: 'jarak', type: 'scamper', dur: 0.8, gain: 0.7 },
  ];
  S.music.mood = { hook: 'tense', who: 'light', odds: 'light', s1: 'action', s2: 'action', s3: 'action', hair: 'action', outrun: 'action', follow: 'tense', s6: 'action', survive: 'light', record: 'light', bucket: 'calm', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
