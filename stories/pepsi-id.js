/* =========================================================================
 * stories/pepsi-id.js — "Perusahaan Soda yang Pernah Punya Kapal Perang"
 * Facts: 1959 American National Exhibition in Moscow — the Soviet leader
 * (Khrushchev) was photographed drinking Pepsi. 1972 deal: Pepsi sold in the
 * USSR, paid in goods (Stolichnaya vodka sold in the US) since the rouble wasn't
 * convertible. 1989 deal: 17 old submarines, a cruiser, a frigate and a
 * destroyer were traded to PepsiCo, which sold them for scrap. Konon CEO Donald
 * Kendall told US National Security Adviser Brent Scowcroft "We're disarming the
 * Soviet Union faster than you are." The "6th largest navy" claim is not made.
 * Generic "SODA" bottle and flags; no logos, no politicians' likenesses.
 * Music: house curious. Framing: ENG.focus / D.coldwar.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const K = () => root.D.coldwar, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const SF = (o, part) => [o.x, o.y - (o.jump || 0) - (part === 'face' ? 240 : 250) * (o.s || 1)]; // = D.coldwar.focus (packs load after the story)
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const EXEC = { robe: '#2f3440', trim: '#1c1a20', hat: 'exec', tie: '#c8243c', seed: 201 };
  const LEADER = { robe: '#5a5f6b', trim: '#1c1a20', tie: '#3a3e48', wide: true, seed: 202 };
  const OFFICIAL = { robe: '#4a5240', trim: '#1c1a20', hat: 'ushanka2', mustache: true, tie: '#8a2a2a', wide: true, seed: 203 };
  const ADVISER = { robe: '#2a3a5a', trim: '#1c1a20', glasses: true, tie: '#2f5fb8', seed: 204 };
  const PHOTOG = { robe: '#6a5a3a', trim: '#3a2a1a', hat: 'bowler', seed: 205 };
  const LADY = { robe: '#c86a8a', trim: '#f4f0e6', hat: 'bonnet', seed: 206 };
  const WORKER = { robe: '#4a5a6a', trim: '#2a2a30', hat: 'worker', seed: 207 };

  const S = {
    ...root.STYLE.base(),
    id: 'pepsi-id', lang: 'id', title: 'Perusahaan Soda yang Pernah Punya Kapal Perang',
    packs: ['light', 'toon', 'coldwar'], voMode: 'continuous', vo: root.VO && root.VO['pepsi-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '40,50,80', shade: '#d8dde8' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  /** cup in a character's right hand (arm angle a), for the 1959 sip */
  const handPos = (o, a) => [o.x + o.s * (48 + Math.sin(a) * 128), o.y + o.s * (-225 + Math.cos(a) * 128)];
  const cup = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-22, -40); ctx.lineTo(22, -40); ctx.lineTo(16, 20); ctx.lineTo(-16, 20); ctx.closePath(); root.D.fs(ctx, '#ffffff', root.D.INK, 4); ctx.fillStyle = '#c8243c'; ctx.fillRect(-19, -16, 38, 12); ctx.restore(); };

  // ====================================================================== 1
  const SD1 = { x: 360, y: 1720, s: 1.0 };
  S.scenes.push({
    id: 'hook',
    text: 'Sebuah perusahaan soda pernah punya 17 *kapal selam*.',
    shots: (sc) => [{ t: 0, ...at(SF(SD1, 'face')), zoom: 1.45 }, { t: sc.wt('kapal') - 0.1, x: 560, y: 1420, zoom: 1.05, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kapal');
      K().port(ctx, { t: lt, horizon: 960 });
      const up = ease.outCubic(seg(lt, tk - 0.15, tk + 0.7));
      if (up > 0) { K().sub(ctx, 700, 1260, 0.95, { t: lt, surface: up, num: 'S-17' }); if (up < 1) T().dust(ctx, 700, 1250, up, { s: 1.4, color: '220,235,245' }); }
      K().dock(ctx, { ground: 1560 });
      const m = act(lt, [[0, { expr: 'neutral', look: 0.3, armL: 0.35, armR: 0.35, jump: 0, squash: 1, eyeScale: 1, fizz: 0.2 }],
        [tk - 0.08, { expr: 'shock', look: 1, jump: 70, squash: 1.12, eyeScale: 1.5, armL: 2.6, armR: 2.6, fizz: 1, _d: 0.12 }],
        [tk + 0.4, { jump: 0, squash: 0.92 }], [tk + 0.65, { expr: 'smug', squash: 1, armR: 0.35, salute: 1, eyeScale: 1 }]]);
      K().soda(ctx, { ...SD1, t: lt, ...m, hat: lt > tk + 0.6 ? 'admiral_soda' : null });
      const q = pop(lt, tk + 0.3);
      if (q > 0) root.D.label(ctx, '17 KAPAL SELAM', 640, 1030, { size: 66, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 2
  const SD2 = { x: 540, y: 1760, s: 1.2 };
  S.scenes.push({
    id: 'who', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Namanya: Pepsi.',
    shots: () => [{ t: 0, ...at(SF(SD2, 'body')), zoom: 1.25, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pepsi');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#2f5fb8', c2: '#264f9c', spin: 0.15 });
      const m = act(lt, [[0, { expr: 'smile', jump: 0, squash: 1 }], [tp - 0.05, { expr: 'proud', jump: 50, squash: 1.1, armL: 2.4, armR: 2.4, _d: 0.12 }], [tp + 0.3, { jump: 0, squash: 0.94 }], [tp + 0.45, { squash: 1 }]]);
      K().soda(ctx, { ...SD2, t: lt, ...m, fizz: 1, pop: lt > tp, shadow: false });
      if (lt > tp) T().emanata(ctx, 760, 1080, '✦', { q: seg(lt, tp, tp + 0.25), t: lt, s: 0.7, color: '#ffd23f' });
    },
  });

  // ====================================================================== 3
  const L3 = { ...LEADER, x: 400, y: 1730, s: 1.05 }, E3 = { ...EXEC, x: 760, y: 1730, s: 0.95, flip: true };
  S.scenes.push({
    id: 'photo', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1959, pemimpin Soviet difoto sedang minum Pepsi di pameran Amerika di Moskow.',
    shots: (sc) => [{ t: 0, x: 560, y: 1480, zoom: 1.1 }, { t: sc.wt('minum') - 0.1, ...at(F(L3, 'bust')), zoom: 1.35 }, { t: sc.wt('pameran') - 0.1, x: 580, y: 1460, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tf = sc.wt('difoto'), tm = sc.wt('minum');
      K().pavilion(ctx, { t: lt, ground: 1250 });
      const a = act(lt, [[0, { armR: 0.8 }], [tm - 0.15, { armR: 2.6, _d: 0.2 }]]).armR;
      const m = act(lt, [[0, { expr: 'smile', look: 0.6 }], [tf - 0.05, { expr: 'shock', eyeScale: 1.4 }], [tm, { expr: 'laugh', laugh: true, eyeScale: 1 }]]);
      char(ctx, { ...L3, t: lt, armR: a, armL: 0.3, ...m });
      const [hx, hy] = handPos(L3, a); cup(ctx, hx, hy - 10, 1.0);
      char(ctx, { ...E3, t: lt, expr: 'smile', armR: 1.2, point: 1, look: -0.5 });
      const ph = ease.outBack(seg(lt, tf - 0.5, tf - 0.1));
      if (ph > 0) {
        const px = lerp(1300, 960, ph);
        char(ctx, { ...PHOTOG, x: px, y: 1780, s: 0.9, t: lt, expr: 'smile', armL: 1.7, armR: 1.7, flip: true });
        ctx.beginPath(); ctx.roundRect(px - 160, 1780 - 330, 80, 56, 8); root.D.fs(ctx, '#2a2a30', root.D.INK, 4);
        if (lt > tf - 0.05 && lt < tf + 0.3) T().burst(ctx, px - 170, 1780 - 340, 90, { color: '#ffffff', inner: false, scale: 1 - seg(lt, tf, tf + 0.3) * 0.5 });
      }
      const q = pop(lt, 0.2);
      root.D.label(ctx, 'MOSKOW · 1959', 560, 1060, { size: 62, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 4
  const E4 = { ...EXEC, x: 260, y: 1700, s: 1.0 }, O4 = { ...OFFICIAL, x: 820, y: 1700, s: 1.0, flip: true };
  S.scenes.push({
    id: 'want', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Pepsi pun ingin berjualan di Uni Soviet.',
    shots: (sc) => [{ t: 0, x: 540, y: 1440, zoom: 1.15 }, { t: sc.wt('berjualan') - 0.1, x: 540, y: 1380, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('berjualan');
      K().table(ctx, { t: lt, floor: 1300, tableY: 1560, table: false });
      char(ctx, { ...E4, t: lt, expr: lt > tb ? 'laugh' : 'smile', armR: lt > tb ? 1.6 : 0.6, point: 1, look: 1 });
      char(ctx, { ...O4, t: lt, expr: lt > tb + 0.4 ? 'smirk' : 'neutral', armL: 0.2, armR: 0.2, look: 1 });
      K().table(ctx, { t: lt, tableY: 1560, only: 'table' }); // foreground table
      const sj = Math.abs(Math.sin(lt * 7)) * 30;
      K().soda(ctx, { x: 540, y: 1530, s: 0.55, t: lt, expr: lt > tb ? 'laugh' : 'smug', jump: lt > tb ? sj : 0, fizz: 0.6 });
      const c = pop(lt, tb + 0.2);
      if (c > 0) K().contract(ctx, 540, 1100, 0.55 * c, { open: seg(lt, tb + 0.2, tb + 0.6), signed: 0 });
    },
  });

  // ====================================================================== 5
  const E5 = { ...EXEC, x: 760, y: 1780, s: 1.05 };
  S.scenes.push({
    id: 'rouble', trans: { type: 'cut' },
    text: 'Masalahnya, uang rubel tidak laku di luar negeri.',
    shots: (sc) => [{ t: 0, x: 560, y: 1460, zoom: 1.1 }, { t: sc.wt('laku') - 0.05, ...at(F(E5, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tidak');
      K().office(ctx, { t: lt, side: 'su', floor: 1300, map: false });
      const q = ease.outBack(seg(lt, 0, 0.45));
      K().rouble(ctx, 400, 1160, 1.15 * q, (1 - q) * 0.6 - 0.08);
      K().stamp(ctx, 400, 1170, 0.75, 'TIDAK LAKU', seg(lt, tt - 0.1, tt + 0.1));
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3 }], [tt, { expr: 'worried', armR: 2.7, armL: 0.3, sweat: 1, tilt: 0.12, _d: 0.2 }]]);
      char(ctx, { ...E5, t: lt, ...m, look: -0.8 });
      if (lt > tt + 0.2) T().emanata(ctx, E5.x + 40, F(E5, 'face')[1] - 190, '?', { q: seg(lt, tt + 0.2, tt + 0.45), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 6
  const O6 = { ...OFFICIAL, x: 330, y: 1780, s: 1.05 };
  S.scenes.push({
    id: 'vodka', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Jadi Soviet membayar pakai *vodka*.',
    shots: (sc) => [{ t: 0, ...at(F(O6, 'bust')), zoom: 1.3 }, { t: sc.wt('vodka') - 0.1, x: 560, y: 1500, zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      const tv = sc.wt('vodka');
      K().office(ctx, { t: lt, side: 'su', floor: 1300, map: false, windowX: 120 });
      for (let k = 0; k < 3; k++) {
        const t0 = tv - 0.15 + k * 0.12, q = ease.outBounce(seg(lt, t0, t0 + 0.45));
        if (q <= 0) continue;
        const cx = 780 + (k === 2 ? 0 : (k ? 120 : -120)), cy = k === 2 ? 1620 : 1780;
        K().crate(ctx, cx, lerp(200, cy, q), 0.8);
      }
      const m = act(lt, [[0, { expr: 'smile', armR: 0.5, armL: 0.3 }], [tv - 0.1, { expr: 'smug', armR: 1.9, armL: 0.3, point: 1, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...O6, t: lt, ...m, look: 0.8 });
      const q = pop(lt, tv + 0.35);
      if (q > 0) root.D.label(ctx, 'BAYAR = VODKA', 560, 1080, { size: 72, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 7
  const E7 = { ...EXEC, x: 420, y: 1780, s: 1.05 };
  S.scenes.push({
    id: 'sell', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Pepsi menjual vodka itu di Amerika.',
    shots: (sc) => [{ t: 0, x: 600, y: 1500, zoom: 1.1 }, { t: sc.wt('amerika') - 0.1, ...at(F(E7, 'bust')), zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('amerika');
      K().shop(ctx, { t: lt, floor: 1300 });
      const cq = ease.outBack(seg(lt, 0.2, 0.6));
      if (cq > 0) { char(ctx, { ...LADY, x: lerp(1300, 820, cq), y: 1760, s: 0.9, t: lt, expr: 'smile', armL: 1.3, flip: true }); K().vodka(ctx, lerp(1300, 820, cq) - 120, 1600, 0.6); }
      const m = act(lt, [[0, { expr: 'smile', armL: 0.4, armR: 1.2 }], [ta - 0.1, { expr: 'laugh', laugh: true, armL: 2.6, armR: 2.6, jump: 40, _d: 0.12 }], [ta + 0.35, { jump: 0 }]]);
      char(ctx, { ...E7, t: lt, ...m });
      if (lt > ta) T().emanata(ctx, E7.x + 170, F(E7, 'face')[1] - 160, '$', { q: seg(lt, ta, ta + 0.25), t: lt, s: 0.7, color: '#3fae4a' });
    },
  });

  // ====================================================================== 8
  const E8 = { ...EXEC, x: 760, y: 1820, s: 1.05 };
  S.scenes.push({
    id: 'grow', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tapi bisnisnya makin besar, dan vodkanya tidak cukup.',
    shots: (sc) => [{ t: 0, x: 540, y: 1520, zoom: 1.0 }, { t: sc.wt('tidak') - 0.1, ...at(F(E8, 'bust')), zoom: 1.3, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('besar'), tt = sc.wt('tidak');
      K().line(ctx, { t: lt, y: 1480, speed: lerp(0.6, 2.6, seg(lt, tb - 0.3, tb + 0.6)) });
      const left = lt < tt ? 3 - Math.floor(seg(lt, tb, tt) * 3) : 0;
      for (let k = 0; k < left; k++) K().crate(ctx, 180 + (k % 2) * 60, 1820 - k * 120, 0.6);
      if (lt > tt) { const q = pop(lt, tt); root.D.label(ctx, 'KURANG!', 260, 1340, { size: 80, color: '#e0303a', scale: q, alpha: clamp(q) }); }
      const m = act(lt, [[0, { expr: 'smile', armL: 0.4, armR: 0.4 }], [tb, { expr: 'laugh', armL: 2.4, armR: 2.4 }], [tt - 0.05, { expr: 'panic', eyeScale: 1.5, headScale: 1.25, armL: 2.8, armR: 2.8, sweat: 1, _d: 0.12 }]]);
      char(ctx, { ...E8, t: lt, ...m, shake: lt > tt ? 0.6 : 0, look: -0.8 });
    },
  });

  // ====================================================================== 9
  const O9 = { ...OFFICIAL, x: 660, y: 1720, s: 1.1, flip: true };
  S.scenes.push({
    id: 'offer', trans: { type: 'pull', dur: 0.3 },
    text: 'Tahun 1989, Soviet membayar pakai barang yang lebih besar:',
    shots: (sc) => [{ t: 0, x: 520, y: 1330, zoom: 1.0 }, { t: sc.wt('besar') - 0.1, ...at(F(O9, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('besar');
      K().office(ctx, { t: lt, side: 'su', floor: 1300, mapX: 60, mapY: 600, pins: lt > tb - 0.3, windowX: 1200 });
      const m = act(lt, [[0, { expr: 'smirk', armR: 2.4, point: 1, armL: 0.3 }], [tb - 0.1, { expr: 'smug', armR: 0.4, armL: 2.6, headScale: 1.15, squash: 1.05, _d: 0.14 }]]);
      char(ctx, { ...O9, t: lt, ...m, look: lt > tb ? 0 : 1 });
      K().card(ctx, 340, 540, 1.1 * pop(lt, 0.1), '1989');
    },
  });

  // ====================================================================== 10
  const SD10 = { x: 700, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'fleet', trans: { type: 'whipLeft', dur: 0.3 },
    text: '17 kapal selam tua, satu kapal penjelajah, satu fregat, dan satu kapal perusak.',
    shots: () => [{ t: 0, x: 560, y: 1330, zoom: 0.9, creep: 0.03 }],
    draw(ctx, lt, p, sc) {
      const t1 = sc.wt('17'), t2 = sc.wt('penjelajah'), t3 = sc.wt('fregat'), t4 = sc.wt('perusak');
      K().port(ctx, { t: lt, horizon: 880 });
      const slide = (t0) => ease.outBack(seg(lt, t0 - 0.2, t0 + 0.3));
      const s1 = slide(t1);
      for (let k = 0; k < 4; k++) if (s1 > 0) K().sub(ctx, lerp(-400, 120 + k * 230, s1), 1000, 0.42, { t: lt + k, num: k === 3 ? '×17' : '' });
      const s2 = slide(t2); if (s2 > 0) K().warship(ctx, lerp(1500, 300, s2), 1150, 0.55, { t: lt, kind: 'cruiser' });
      const s3 = slide(t3); if (s3 > 0) K().warship(ctx, lerp(1500, 820, s3), 1150, 0.5, { t: lt, kind: 'frigate' });
      const s4 = slide(t4); if (s4 > 0) K().warship(ctx, lerp(-500, 470, s4), 1330, 0.62, { t: lt, kind: 'destroyer' });
      K().dock(ctx, { ground: 1560 });
      const sal = clamp(seg(lt, t4, t4 + 0.4));
      K().soda(ctx, { ...SD10, t: lt, expr: lt > t4 ? 'proud' : 'smug', hat: 'admiral_soda', salute: sal, armL: 0.3, fizz: 0.4 });
      [['17 KAPAL SELAM', t1], ['1 PENJELAJAH', t2], ['1 FREGAT', t3], ['1 PERUSAK', t4]].forEach(([txt, t0], i) => {
        const q = pop(lt, t0); if (q > 0) root.D.label(ctx, txt, 540, 470 + i * 72, { size: 56, color: '#ffffff', scale: q, alpha: clamp(q) });
      });
    },
  });

  // ====================================================================== 11
  const E11 = { ...EXEC, x: 420, y: 1780, s: 1.05 };
  S.scenes.push({
    id: 'twist', trans: { type: 'cut' },
    text: 'Ternyata, Pepsi tidak butuh kapal perang.',
    shots: (sc) => [{ t: 0, x: 580, y: 1420, zoom: 1.0 }, { t: sc.wt('butuh') - 0.1, ...at(F(E11, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('butuh');
      K().port(ctx, { t: lt, horizon: 900 });
      K().warship(ctx, 700, 1180, 0.6, { t: lt, kind: 'cruiser' }); K().sub(ctx, 260, 1080, 0.45, { t: lt });
      K().dock(ctx, { ground: 1560 });
      const m = act(lt, [[0, { expr: 'neutral', armR: 0.3, look: 1 }], [tb - 0.1, { expr: 'shock', armR: 2.7, look: 0, eyeScale: 1.4, headScale: 1.2, _d: 0.14 }], [tb + 0.5, { expr: 'worried', eyeScale: 1 }]]);
      char(ctx, { ...E11, t: lt, ...m });
      K().soda(ctx, { x: 820, y: 1770, s: 0.8, t: lt, expr: lt > tb ? 'worried' : 'proud', hat: 'admiral_soda', armL: lt > tb ? 1.6 : 0.3, armR: lt > tb ? 1.6 : 0.3, look: -1 });
      if (lt > tb) T().emanata(ctx, E11.x + 30, F(E11, 'face')[1] - 200, '?!', { q: seg(lt, tb, tb + 0.25), t: lt, s: 0.65 });
    },
  });

  // ====================================================================== 12
  const SD12 = { x: 760, y: 1800, s: 0.95 };
  S.scenes.push({
    id: 'scrap', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Semuanya langsung dijual jadi *besi tua*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1420, zoom: 1.0 }, { t: sc.wt('besi') - 0.1, x: 600, y: 1520, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('besi');
      K().scrapyard(ctx, { t: lt, ground: 1400 });
      char(ctx, { ...WORKER, x: 260, y: 1780, s: 0.95, t: lt, expr: 'determined', armR: 1.6, armL: 1.4 });
      const m = act(lt, [[0, { expr: 'proud', armL: 0.3, armR: 0.3 }], [tb - 0.05, { expr: 'cry', armL: 2.4, armR: 2.4, squash: 0.92, _d: 0.2 }]]);
      K().soda(ctx, { ...SD12, t: lt, ...m, hat: 'admiral_soda', shake: lt > tb ? 0.3 : 0 });
      const q = pop(lt, tb);
      if (q > 0) root.D.label(ctx, 'BESI TUA', 560, 1120, { size: 96, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 13
  const E13 = { ...EXEC, x: 300, y: 1780, s: 1.0 }, A13 = { ...ADVISER, x: 800, y: 1780, s: 1.0, flip: true };
  S.scenes.push({
    id: 'konon', trans: { type: 'pull', dur: 0.3 },
    text: 'Konon, bos Pepsi lalu berkata kepada penasihat keamanan Amerika:',
    shots: (sc) => [{ t: 0, ...at(F(E13, 'bust')), zoom: 1.3 }, { t: sc.wt('penasihat') - 0.1, x: 550, y: 1520, zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('konon'), tp = sc.wt('penasihat');
      K().office(ctx, { t: lt, side: 'us', floor: 1300, map: false, windowX: 380 });
      char(ctx, { ...E13, t: lt, expr: 'smug', armR: 2.6, armL: 0.3, look: 1 });
      const [hx, hy] = handPos(E13, 2.6);
      ctx.beginPath(); ctx.roundRect(hx - 14, hy - 70, 28, 110, 12); root.D.fs(ctx, '#2a2a30', root.D.INK, 4); // handset
      const aq = ease.outBack(seg(lt, tp - 0.3, tp + 0.1));
      if (aq > 0) char(ctx, { ...A13, x: lerp(1300, A13.x, aq), t: lt, expr: 'neutral', armL: 2.6, look: -1 });
      if (aq > 0) { ctx.beginPath(); ctx.roundRect(lerp(1300, A13.x, aq) - 140, 1780 - 410, 28, 110, 12); root.D.fs(ctx, '#2a2a30', root.D.INK, 4); }
      K().stamp(ctx, 550, 1130, 0.8, 'KONON', seg(lt, tk - 0.05, tk + 0.15));
    },
  });

  // ====================================================================== 14
  const E14 = { ...EXEC, x: 540, y: 1790, s: 1.1 }, A14 = { ...ADVISER, x: 880, y: 1800, s: 0.9, flip: true };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: '“Kami melucuti senjata Uni Soviet lebih cepat daripada *kalian*.”',
    shots: (sc) => [{ t: 0, x: 540, y: 1560, zoom: 1.15 }, { t: sc.wt('kalian') - 0.12, x: 560, y: 1560, zoom: 1.25, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kalian'), ts = sc.wt('senjata');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#ffd36a', c2: '#ffbf3a', spin: 0.2 });
      K().soda(ctx, { x: 200, y: 1800, s: 0.8, t: lt, expr: lt > tk ? 'wink' : 'smug', hat: 'admiral_soda', salute: clamp(seg(lt, ts, ts + 0.3)), fizz: lt > tk ? 1 : 0.3, shadow: false });
      const m = act(lt, [[0, { expr: 'smirk', armR: 0.4, armL: 0.3 }], [ts, { expr: 'smug', armR: 1.5, point: 1, headScale: 1.1 }], [tk - 0.1, { expr: 'laugh', armR: 1.9, point: 1, squash: 1.06, headScale: 1.15, _d: 0.14 }]]);
      char(ctx, { ...E14, t: lt, ...m, look: 0.7, shadow: false });
      const m2 = act(lt, [[0, { expr: 'neutral', jaw: 1, eyeScale: 1 }], [tk - 0.05, { expr: 'shock', jaw: 1.8, eyeScale: 1.6, headScale: 1.25, jump: 40, _d: 0.12 }], [tk + 0.3, { jump: 0 }]]);
      char(ctx, { ...A14, t: lt, ...m2, look: -1, shadow: false });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'kapal', type: 'rumble', dur: 0.8, gain: 0.5 },
    { scene: 'hook', word: 'selam', type: 'pop' },
    { scene: 'who', word: 'pepsi', type: 'pop' },
    { scene: 'photo', word: 'difoto', type: 'click' },
    { scene: 'want', word: 'berjualan', type: 'chime', gain: 0.5 },
    { scene: 'rouble', word: 'tidak', type: 'thump' },
    { scene: 'vodka', word: 'vodka', type: 'clang', gain: 0.5 },
    { scene: 'sell', word: 'amerika', type: 'pops', dur: 0.6, gain: 0.5 },
    { scene: 'grow', word: 'tidak', type: 'slideDown', gain: 0.5 },
    { scene: 'offer', word: 'besar', type: 'gong', gain: 0.45 },
    { scene: 'fleet', word: '17', type: 'thump', gain: 0.7 },
    { scene: 'fleet', word: 'penjelajah', type: 'thump', gain: 0.7 },
    { scene: 'fleet', word: 'fregat', type: 'thump', gain: 0.7 },
    { scene: 'fleet', word: 'perusak', type: 'thump', gain: 0.7 },
    { scene: 'twist', word: 'butuh', type: 'boing', gain: 0.5 },
    { scene: 'scrap', at: 0, type: 'weld', sceneDur: true, gain: 0.35 },
    { scene: 'scrap', word: 'besi', type: 'clang', gain: 0.5 },
    { scene: 'konon', word: 'konon', type: 'thump', gain: 0.6 },
    { scene: 'punch', word: 'kalian', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', who: 'light', photo: 'light', want: 'light', rouble: 'tense', vodka: 'light', sell: 'action', grow: 'tense', offer: 'tense', fleet: 'action', twist: 'calm', scrap: 'light', konon: 'calm', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
