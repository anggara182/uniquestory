/* =========================================================================
 * stories/rat-id.js — "Perburuan Tikus di Hanoi" (character-driven)
 * Facts (French-colonial Hanoi, 1902; see M. Vann's work on the "Great Hanoi
 * Rat Massacre"): the new modern sewers under the French quarter became rat
 * highways and rats surfaced in homes, amid fear of bubonic plague. Hired
 * Vietnamese rat catchers killed rats in the sewers by the thousands per day.
 * Then a public bounty: 1 cent per rat, proof = the rat's tail. Officials soon
 * saw tailless rats: people cut off tails and released the rats to breed; there
 * were even reports of rat farms outside the city. The bounty was ended — a
 * textbook "perverse incentive" (cobra effect). Rats are cartoon co-stars;
 * nothing gory is shown (tail snip = "SNIP!" + a plaster).
 * Music: house track (STYLE.music.curious). Framing: ENG.focus / H.ratFocus.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const HN = () => root.D.hanoi, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const rat = (ctx, o) => HN().rat(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const RF = (o, part) => {
    const s = o.s || 1, d = o.flip ? -1 : 1, y = o.y - (o.jump || 0);
    return part === 'head' ? [o.x + d * 30 * s, y - 262 * s] : [o.x + d * 10 * s, y - 175 * s];
  };
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  /** world position of a D.char hand (no lean/squash) */
  const hand = (o, side, a) => { const s = o.s || 1, sd = side * (o.flip ? -1 : 1); return [o.x + s * sd * (48 + Math.sin(a) * 128), o.y - (o.jump || 0) + s * (-225 + Math.cos(a) * 128)]; };

  const OFFICIAL = { robe: '#f0ece0', trim: '#c9a227', hat: 'pith', mustache: true, wide: true, seed: 101 };
  const CATCHER = { robe: '#3a4a7a', trim: '#2a2a3a', hat: 'conical', seed: 102 };
  const VILL = [
    { robe: '#4a6a5a', trim: '#2a3a2a', hat: 'conical', seed: 111 }, { robe: '#7a4a3a', trim: '#3a2a1a', hat: 'conical', beard: true, seed: 112 },
    { robe: '#5a5a7a', trim: '#e8c547', seed: 113 }, { robe: '#8a6a3a', trim: '#3a2a1a', hat: 'conical', mustache: true, seed: 114 },
  ];
  const LADY = { robe: '#e8a0b8', trim: '#ffffff', hat: 'bonnet', seed: 104 };

  const S = {
    ...root.STYLE.base(),
    id: 'rat-id', lang: 'id', title: 'Perburuan Tikus di Hanoi',
    packs: ['light', 'toon', 'hanoi'], voMode: 'continuous', vo: root.VO && root.VO['rat-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '70,50,30', shade: '#e8dcc4' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const street = (ctx, lt, o = {}) => HN().street(ctx, { t: lt, ground: GY, ...o });
  const room = (ctx) => { // colonial interior: pastel wall, shuttered window, tiled floor
    ctx.fillStyle = '#f2e2b8'; ctx.fillRect(-500, -500, 2080, 1800);
    ctx.beginPath(); ctx.rect(300, 420, 480, 560); root.D.fs(ctx, '#bfe4f0', root.D.INK, 8);
    root.D.line(ctx, 540, 420, 540, 980, root.D.INK, 6);
    ctx.fillStyle = '#3f7a5a'; ctx.fillRect(220, 420, 70, 560); ctx.fillRect(790, 420, 70, 560);
    ctx.fillStyle = '#e8d4a0'; ctx.fillRect(-500, 1150, 2080, 26);
    for (let y = 1300; y < 2400; y += 110) for (let x = -500 + ((y / 110) % 2) * 110; x < 1600; x += 220) { ctx.fillStyle = '#c87a5a'; ctx.fillRect(x, y, 110, 110); }
    ctx.fillStyle = '#e8b890'; ctx.fillRect(-500, 1300, 2080, 0);
    const g = ctx.createLinearGradient(0, 1300, 0, 2400); g.addColorStop(0, 'rgba(255,240,220,.35)'); g.addColorStop(1, 'rgba(60,30,20,.25)'); ctx.fillStyle = g; ctx.fillRect(-500, 1300, 2080, 1200);
    root.D.line(ctx, -500, 1300, 1580, 1300, root.D.INK, 6);
  };
  const fields = (ctx, lt) => { // countryside outside the city
    root.D.sky(ctx, ['#5fb0e0', '#bfe4f0', '#f8ead0'], -500, -500, 2080, 1700);
    root.D.sun(ctx, 820, 280, 70, lt, '255,236,170');
    ctx.fillStyle = '#9ab0a8'; for (let k = 0; k < 9; k++) ctx.fillRect(-300 + k * 180, 1040 - (k % 3) * 40 - 60, 120, 100 + (k % 3) * 40); // distant city
    ctx.fillStyle = '#7fb85a'; ctx.fillRect(-500, 1100, 2080, 1400);
    for (let r = 0; r < 12; r++) { const y = 1110 + r * r * 9; root.D.line(ctx, -500, y, 1580, y, 'rgba(60,100,40,.35)', 3 + r * 0.6); }
    root.D.line(ctx, -500, 1100, 1580, 1100, root.D.INK, 5);
  };

  // ====================================================================== 1
  const O1 = { ...OFFICIAL, x: 330, y: 1720, s: 1.05 }, R1 = { seed: 3, x: 800, y: 1730, s: 0.9, flip: true };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1902, Hanoi membayar warganya untuk setiap ekor *tikus*.',
    shots: (sc) => [{ t: 0, ...at(F(O1, 'bust')), zoom: 1.4 }, { t: sc.wt('tikus') - 0.12, x: 570, y: 1420, zoom: 1.0, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tikus');
      street(ctx, lt, { manholes: [{ x: 800, y: 1760, open: lt > tt - 0.2 }] });
      const m = act(lt, [[0, { expr: 'smile', armR: 2.5, look: 0.3 }], [tt - 0.1, { expr: 'shock', eyeScale: 1.5, headScale: 1.2, armR: 2.7, look: 1, jump: 50, _d: 0.12 }], [tt + 0.35, { jump: 0 }]]);
      char(ctx, { ...O1, t: lt, ...m });
      const [hx, hy] = hand({ ...O1, ...m }, 1, m.armR);
      HN().coin(ctx, hx + 10, hy - 30, 0.9, { spin: lt * 4 });
      const q = pop(lt, tt - 0.15, 0.3);
      if (q > 0) { rat(ctx, { ...R1, y: lerp(1950, R1.y, q), t: lt, expr: lt > tt + 0.3 ? 'smug' : 'shock', armL: 2.4, armR: 0.5, look: 0.5 }); }
      if (lt > tt + 0.1) T().emanata(ctx, 330, 1150, '!', { q: seg(lt, tt + 0.1, tt + 0.3), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 2
  S.scenes.push({
    id: 'sewer', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Prancis baru saja membangun saluran pembuangan modern di bawah kota.',
    shots: (sc) => [{ t: 0, ...at(F({ x: 330, y: 650, s: 0.85 }, 'bust')), zoom: 1.35 }, { t: sc.wt('saluran') - 0.1, x: 540, y: 1100, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('saluran');
      HN().sewer(ctx, { t: lt, top: 620, ty: 1320 });
      char(ctx, { ...OFFICIAL, x: 330, y: 650, s: 0.85, t: lt, expr: lt > ts ? 'smug' : 'smile', armR: lt > ts ? 2.2 : 1.2, point: 1, look: 0.6 });
      const q = pop(lt, ts + 0.1);
      if (q > 0) { root.D.label(ctx, 'SALURAN MODERN', 540, 1180, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q) }); T().emanata(ctx, 880, 1080, '✦', { q, t: lt, s: 0.5, color: '#ffd23f' }); }
    },
  });

  // ====================================================================== 3
  const R3 = { seed: 3, x: 540, y: 1453, s: 0.95 };
  S.scenes.push({
    id: 'highway', trans: { type: 'pull', dur: 0.3 },
    text: 'Masalahnya, saluran itu jadi jalan tol buat tikus.',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 1.0 }, { t: sc.wt('tol') - 0.1, ...at(RF(R3)), zoom: 1.3, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tol');
      HN().sewer(ctx, { t: lt, top: -400, ty: 1320, shaftX: 2000 });
      // hanging road sign
      const q = pop(lt, tt - 0.1);
      root.D.line(ctx, 470, 760, 470, 850, root.D.INK, 6); root.D.line(ctx, 610, 760, 610, 850, root.D.INK, 6);
      ctx.save(); ctx.translate(540, 900); ctx.scale(q || 0.001, q || 0.001); ctx.beginPath(); ctx.roundRect(-230, -60, 460, 120, 16); root.D.fs(ctx, '#2f7a3a', '#ffffff', 8); root.D.label(ctx, 'JALAN TOL TIKUS', 0, 2, { size: 48, color: '#ffffff', stroke: false }); ctx.restore();
      for (let k = 0; k < 5; k++) { // traffic of rats zipping past
        const x = ((k * 420 + lt * 900) % 2100) - 500;
        if (Math.abs(x - 540) < 160) continue;
        rat(ctx, { seed: 10 + k, x, y: 1453, s: 0.6, t: lt + k, run: 1, expr: k % 2 ? 'laugh' : 'smug' });
      }
      T().motion(ctx, 360, 1300, { t: lt, len: 240, h: 300, dir: -1, n: 6 });
      rat(ctx, { ...R3, t: lt, run: 1, expr: lt > tt ? 'laugh' : 'smug', look: 0.6 });
    },
  });

  // ====================================================================== 4
  const L4 = { ...LADY, x: 400, y: 1640, s: 1.0 }, R4 = { seed: 3, x: 800, y: 1760, s: 0.8, flip: true };
  S.scenes.push({
    id: 'homes', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tikus muncul di rumah-rumah mewah, dan semua orang takut wabah pes.',
    shots: (sc) => [{ t: 0, x: 600, y: 1400, zoom: 1.2 }, { t: sc.wt('takut') - 0.1, ...at(F(L4, 'bust')), zoom: 1.45, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('takut'), tp = sc.wt('pes');
      room(ctx);
      ctx.beginPath(); ctx.rect(300, 1640, 200, 30); root.D.fs(ctx, '#8a5a32', root.D.INK, 5); // stool
      for (const x of [320, 480]) root.D.line(ctx, x, 1670, x, 1800, root.D.INK, 10);
      const scream = lt > tk - 0.1;
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3, jaw: 1, headScale: 1 }], [tk - 0.1, { expr: 'scream', jaw: 2, armL: 2.8, armR: 2.8, headScale: 1.25, eyeScale: 1.5, _d: 0.12 }]]);
      char(ctx, { ...L4, t: lt, ...m, jump: scream ? Math.abs(Math.sin(lt * 10)) * 30 : 0, shake: scream ? 0.6 : 0 });
      rat(ctx, { ...R4, t: lt, expr: scream ? 'laugh' : 'smug', armL: 0.4, armR: 2.0, look: 0.5 });
      const q = pop(lt, tp - 0.1);
      if (q > 0) root.D.label(ctx, 'WABAH PES?!', L4.x + 20, F(L4, 'face')[1] - 270, { size: 92, color: '#d8333a', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 5
  const C5 = { ...CATCHER, x: 540, y: 1700, s: 1.1 };
  S.scenes.push({
    id: 'catchers', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Pemerintah menyewa pemburu tikus. Mereka turun ke selokan,',
    shots: (sc) => [{ t: 0, ...at(F(C5, 'bust')), zoom: 1.35 }, { t: sc.wt('turun') - 0.1, x: 540, y: 1480, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pemburu'), tt = sc.wt('turun');
      street(ctx, lt, { manholes: [{ x: 540, y: 1760, open: true }] });
      const down = ease.inCubic(seg(lt, tt, tt + 0.7));
      const m = act(lt, [[0, { expr: 'neutral', armR: 0.3, armL: 0.3 }], [tp - 0.1, { expr: 'determined', armR: 2.6, armL: 0.6, squash: 1.06, headScale: 1.1, _d: 0.14 }], [tt - 0.1, { armR: 2.9, armL: 2.9, squash: 1 }]]);
      ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2080, 1760 + 500); ctx.clip(); // hide below the manhole rim
      const o = { ...C5, t: lt, ...m, y: C5.y + down * 760 };
      // net on a pole
      const [hx, hy] = hand(o, 1, m.armR);
      root.D.line(ctx, hx, hy, hx + 60, hy - 260, root.D.INK, 10); root.D.line(ctx, hx, hy, hx + 60, hy - 260, '#8a5a32', 5);
      root.D.ell(ctx, hx + 70, hy - 300, 50, 40); root.D.fs(ctx, 'rgba(255,255,255,.25)', root.D.INK, 4);
      char(ctx, o);
      ctx.restore();
      HN().manhole(ctx, 540, 1760, { open: true });
    },
  });

  // ====================================================================== 6
  S.scenes.push({
    id: 'thousands', trans: { type: 'whipDown', dur: 0.3 },
    text: 'dan membasmi ribuan tikus per hari.',
    shots: () => [{ t: 0, x: 540, y: 1250, zoom: 1.05, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('ribuan');
      const g = HN().sewer(ctx, { t: lt, top: -400, ty: 1320, shaftX: 2000 });
      for (let k = 0; k < 6; k++) { // rats fleeing in panic
        const x = ((k * 260 + lt * 700) % 1700) - 200;
        rat(ctx, { seed: 20 + k, x, y: g.floor, s: 0.55, t: lt + k, run: 1, expr: 'shock', jump: Math.abs(Math.sin(lt * 9 + k)) * 30 });
      }
      for (const [i, x] of [[0, 260], [1, 60]]) char(ctx, { ...CATCHER, seed: 102 + i, x: x + lt * 120, y: g.floor + 10, s: 0.8, t: lt, walk: true, lean: 0.15, expr: 'determined', armR: 2.4, armL: 1.6 });
      const q = pop(lt, tr - 0.1);
      if (q > 0) root.D.label(ctx, 'RIBUAN / HARI', 540, 950, { size: 96, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 7
  const O7 = { ...OFFICIAL, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'still', trans: { type: 'pull', dur: 0.3 },
    text: 'Tapi tikusnya tetap saja banyak.',
    shots: (sc) => [{ t: 0, ...at(F(O7, 'bust')), zoom: 1.2 }, { t: sc.wt('banyak') - 0.1, x: 540, y: 1360, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('banyak');
      street(ctx, lt, { manholes: [{ x: 160, y: 1840, open: true }, { x: 920, y: 1840, open: true }] });
      const spots = [[160, 1840, 0.6], [920, 1840, 0.6], [100, 1420, 0.45], [980, 1430, 0.45], [300, 1330, 0.4], [780, 1320, 0.4], [540, 1300, 0.38]];
      spots.forEach(([x, y, s], k) => { const q = pop(lt, 0.15 + k * (tb / 7)); if (q > 0) rat(ctx, { seed: 30 + k, x, y: y + (1 - q) * 120, s: s * q, t: lt + k, expr: k % 2 ? 'laugh' : 'smug', flip: x > 540, armL: 2.2 }); });
      const m = act(lt, [[0, { expr: 'worried', armL: 0.3, armR: 0.3, fume: 0 }], [tb - 0.1, { expr: 'angry', armL: 2.6, armR: 2.6, fume: 1, flush: 0.8, headScale: 1.15, _d: 0.14 }]]);
      char(ctx, { ...O7, t: lt, ...m, shake: lt > tb ? 0.5 : 0, look: Math.sin(lt * 6) });
    },
  });

  // ====================================================================== 8
  S.scenes.push({
    id: 'bounty', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Jadi dibuat sayembara: satu sen untuk setiap tikus.',
    shots: (sc) => [{ t: 0, x: 540, y: 1050, zoom: 1.0 }, { t: sc.wt('satu') - 0.1, x: 540, y: 1000, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tsy = sc.wt('sayembara'), ts = sc.wt('satu');
      street(ctx, lt);
      ctx.fillStyle = 'rgba(40,30,20,.35)'; ctx.fillRect(-400, -400, 1880, 2700);
      HN().poster(ctx, 540, 1000, 1.05, { open: seg(lt, tsy - 0.2, tsy + 0.3), title: 'SAYEMBARA', lines: lt > ts - 0.1 ? ['1 SEN', '= 1 TIKUS'] : [], rot: -0.03,
        art: (c) => { if (lt > ts) { HN().coin(c, -100, 0, 1.1, { spin: lt * 3 }); root.D.label(c, '=', 0, 0, { size: 70, color: '#1c1a20', stroke: false }); HN().rat(c, { seed: 3, x: 110, y: 70, s: 0.4, t: lt, expr: 'shock', shadow: false }); } } });
    },
  });

  // ====================================================================== 9
  const O9 = { ...OFFICIAL, x: 470, y: 1740, s: 1.15 };
  S.scenes.push({
    id: 'proof', trans: { type: 'cut' },
    text: 'Buktinya? Cukup serahkan ekornya.',
    shots: (sc) => [{ t: 0, ...at(F(O9, 'face')), zoom: 1.6 }, { t: sc.wt('ekornya') - 0.1, x: 560, y: F(O9, 'bust')[1], zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const te = sc.wt('ekornya');
      street(ctx, lt);
      const show = lt > te - 0.15;
      const m = act(lt, [[0, { expr: 'smirk', armR: 0.3, tilt: -0.1 }], [te - 0.15, { expr: 'sneer', armR: 1.7, tilt: 0.12, lean: -0.08, headScale: 1.1, _d: 0.16 }]]);
      char(ctx, { ...O9, t: lt, ...m, flush: show ? 0.3 : 0 });
      if (show) {
        const [hx, hy] = hand({ ...O9 }, 1, m.armR);
        root.D.line(ctx, hx, hy, hx + 150, hy - 40, root.D.INK, 10); root.D.line(ctx, hx, hy, hx + 150, hy - 40, '#b8bcc4', 5); // tongs
        HN().tail(ctx, hx + 170, hy + 30 + Math.sin(lt * 8) * 6, 1.2, 1.3 + Math.sin(lt * 6) * 0.15);
        const q = pop(lt, te);
        if (q > 0) root.D.label(ctx, 'BUKTI: EKOR', O9.x, F(O9, 'face')[1] - 260, { size: 80, color: '#ffd23f', scale: q, alpha: clamp(q) });
      }
    },
  });

  // ====================================================================== 10
  S.scenes.push({
    id: 'money', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Warga pun semangat. Ekor tikus mengalir ke kantor pemerintah.',
    shots: (sc) => [{ t: 0, x: 560, y: 1500, zoom: 1.1 }, { t: sc.wt('mengalir') - 0.1, x: 600, y: 1500, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mengalir');
      room(ctx);
      char(ctx, { ...OFFICIAL, x: 840, y: 1560, s: 0.95, t: lt, expr: lt > tm ? 'worried' : 'smile', armL: 1.5 + Math.abs(Math.sin(lt * 8)) * 0.4, armR: 1.4, sweat: lt > tm ? 1 : 0, flip: true });
      HN().counter(ctx, 840, 1760, 520, { ledger: true });
      // pile of tails grows on the counter
      const n = Math.floor(clamp((lt - tm + 0.4) / 1.6) * 10);
      for (let k = 0; k < n; k++) HN().tail(ctx, 720 + (k % 4) * 60, 1540 - Math.floor(k / 4) * 22, 0.55, (k % 3 - 1) * 0.4);
      VILL.forEach((v, i) => { // queue of happy villagers holding tails
        const o = { ...v, x: 500 - i * 130, y: 1780 + i * 20, s: 0.9 - i * 0.05, t: lt + i, expr: i % 2 ? 'laugh' : 'smile', armR: 1.7, jump: Math.abs(Math.sin(lt * 6 + i)) * 18 };
        char(ctx, o);
        const [hx, hy] = hand(o, 1, 1.7); HN().tail(ctx, hx + 30, hy - 10, 0.5, -0.3 + Math.sin(lt * 7 + i) * 0.2);
      });
      for (let k = 0; k < 4; k++) { const q = (lt * 1.4 + k / 4) % 1; HN().coin(ctx, lerp(740, 520, q), 1420 - Math.sin(q * Math.PI) * 220, 0.55, { spin: lt * 8 + k }); }
    },
  });

  // ====================================================================== 11
  const O11 = { ...OFFICIAL, x: 360, y: 1720, s: 1.05 }, R11 = { seed: 3, x: 800, y: 1760, s: 0.85, flip: true, tail: false };
  S.scenes.push({
    id: 'twist', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Lalu petugas melihat hal aneh: tikus berkeliaran… tanpa ekor.',
    say: 'Lalu petugas melihat hal aneh: tikus berkeliaran, tanpa ekor.',
    shots: (sc) => [{ t: 0, ...at(F(O11, 'bust')), zoom: 1.35 }, { t: sc.wt('tanpa') - 0.1, ...at(RF(R11)), zoom: 1.4, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('aneh'), tt = sc.wt('tanpa');
      street(ctx, lt);
      const m = act(lt, [[0, { expr: 'smile', walk: true, armL: 0.3, armR: 0.3 }], [ta - 0.1, { expr: 'shock', walk: false, eyeScale: 1.6, headScale: 1.25, jump: 50, armL: 2.6, armR: 2.6, _d: 0.12 }], [ta + 0.35, { jump: 0 }]]);
      char(ctx, { ...O11, t: lt, ...m, look: 1 });
      const walkX = lerp(1100, R11.x, ease.outCubic(seg(lt, 0, tt)));
      rat(ctx, { ...R11, x: walkX, t: lt, walk: true, expr: 'smug', armL: 0.2, armR: 0.2, look: -0.4 });
      if (lt > ta) T().emanata(ctx, 360, 1060, '?!', { q: seg(lt, ta, ta + 0.25), t: lt, s: 0.6 });
      if (lt > tt) { const q = pop(lt, tt); root.D.label(ctx, 'TANPA EKOR?!', R11.x - 60, RF(R11, 'head')[1] - 220, { size: 70, color: '#ffffff', scale: q, alpha: clamp(q) }); }
    },
  });

  // ====================================================================== 12
  const V12 = { ...VILL[0], x: 360, y: 1740, s: 1.05 }, R12 = { seed: 3, x: 760, y: 1760, s: 0.85, flip: true };
  S.scenes.push({
    id: 'explain', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Ternyata, warga cuma memotong ekornya, lalu melepas tikusnya lagi.',
    shots: (sc) => [{ t: 0, x: 560, y: 1440, zoom: 1.15 }, { t: sc.wt('melepas') - 0.1, x: 600, y: 1440, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('memotong'), tl = sc.wt('melepas');
      street(ctx, lt, { scroll: 200 });
      const snip = lt > tm + 0.15;
      char(ctx, { ...V12, t: lt, expr: snip ? 'smug' : 'determined', armR: 1.55, armL: 0.4, look: 1 });
      HN().scissors(ctx, 590, 1610, 0.8, { open: lt < tm ? 0.7 : lt < tm + 0.2 ? 0.7 * (1 - seg(lt, tm, tm + 0.15)) : 0.1, rot: 0.15 });
      const run = lt > tl - 0.05 ? 1 : 0, rx = R12.x + ease.inCubic(seg(lt, tl, tl + 0.9)) * 700;
      rat(ctx, { ...R12, x: rx, flip: !run, tail: !snip, t: lt, run, expr: !snip ? 'side' : run ? 'laugh' : 'shock', armL: run ? 2.4 : 0.4, look: -0.6, eyeScale: snip && !run ? 1.4 : undefined });
      if (snip) { const q = seg(lt, tm + 0.15, tm + 0.8); HN().tail(ctx, 880, lerp(1640, 1800, ease.outBounce(q)), 0.6, 0.3 + q); }
      if (lt > tm + 0.1 && lt < tm + 0.9) T().burst(ctx, 760, 1440, 80, { scale: pop(lt, tm + 0.1, 0.2), text: 'SNIP!', size: 36, rot: 0.2 });
    },
  });

  // ====================================================================== 13
  const R13 = { seed: 3, x: 540, y: 1700, s: 0.95, tail: false };
  S.scenes.push({
    id: 'why', trans: { type: 'cut' },
    text: 'Biar tikusnya beranak… dan menghasilkan lebih banyak ekor.',
    say: 'Biar tikusnya beranak, dan menghasilkan lebih banyak ekor.',
    shots: () => [{ t: 0, x: 540, y: 1560, zoom: 1.2, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('beranak'), te = sc.wt('ekor');
      T().sunburst(ctx, 540, 1300, { t: lt, c1: '#f6d6a8', c2: '#f0c890', spin: 0.12 });
      rat(ctx, { ...R13, t: lt, expr: lt > tb ? 'smug' : 'smile', armL: 2.2, armR: 2.2, shadow: false });
      const kids = [[220, 1760], [860, 1760], [330, 1880], [750, 1880], [130, 1600], [950, 1600], [540, 1900]];
      kids.forEach(([x, y], k) => { const q = pop(lt, tb - 0.05 + k * 0.12, 0.25); if (q > 0) rat(ctx, { seed: 40 + k, x, y, s: 0.42 * q, t: lt + k, expr: k % 2 ? 'laugh' : 'smile', flip: x > 540, jump: Math.abs(Math.sin(lt * 8 + k)) * 20, shadow: false }); });
      const q = pop(lt, te - 0.05);
      if (q > 0) root.D.label(ctx, '+ EKOR + EKOR', 540, 1180, { size: 84, color: '#d8333a', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 14
  const V14 = { ...VILL[3], x: 300, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'farms', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Bahkan, konon ada yang sengaja beternak tikus di luar kota.',
    shots: (sc) => [{ t: 0, x: 540, y: 1560, zoom: 1.2 }, { t: sc.wt('beternak') - 0.1, x: 560, y: 1560, zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('beternak');
      fields(ctx, lt);
      const cages = [[620, 1560, 0.8], [880, 1560, 0.8], [700, 1800, 1.0]];
      cages.forEach(([x, y, s], i) => {
        for (let k = 0; k < 3; k++) rat(ctx, { seed: 50 + i * 3 + k, x: x - 70 * s + k * 70 * s, y: y - 4, s: 0.32 * s, t: lt + k, expr: ['laugh', 'smug', 'smile'][k], armL: 2.4, shadow: false });
        HN().cage(ctx, x, y, s);
      });
      char(ctx, { ...V14, t: lt, expr: lt > tb ? 'smug' : 'smile', armR: lt > tb ? 2.4 : 0.6, point: 1, look: 1, tilt: lt > tb ? -0.1 : 0 });
      const q = pop(lt, tb - 0.05);
      if (q > 0) root.D.label(ctx, 'PETERNAKAN?!', 560, 1270, { size: 84, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 15
  const O15 = { ...OFFICIAL, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'ended', trans: { type: 'pull', dur: 0.3 },
    text: 'Sayembara itu pun dihentikan.',
    shots: () => [{ t: 0, x: 540, y: 1330, zoom: 1.2, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dihentikan');
      street(ctx, lt);
      ctx.fillStyle = 'rgba(40,30,20,.3)'; ctx.fillRect(-400, -400, 1880, 2700);
      const rip = ease.outCubic(seg(lt, td - 0.1, td + 0.4));
      for (const d of [-1, 1]) { // poster tears in two
        ctx.save(); ctx.translate(540 + d * rip * 260, 1000 + rip * 80); ctx.rotate(d * rip * 0.4);
        ctx.beginPath(); ctx.rect(d < 0 ? -200 : 0, -260, 200, 520); root.D.fs(ctx, '#f6ecd0', root.D.INK, 5);
        ctx.fillStyle = '#c8323a'; ctx.fillRect(d < 0 ? -200 : 0, -260, 200, 80);
        ctx.restore();
      }
      const m = act(lt, [[0, { expr: 'determined', armL: 2.0, armR: 2.0 }], [td - 0.1, { expr: 'angry', armL: 2.8, armR: 2.8, fume: 1, flush: 0.7, squash: 1.08, _d: 0.12 }]]);
      char(ctx, { ...O15, t: lt, ...m });
      if (lt > td) {
        const k = seg(lt, td, td + 0.2), s2 = lerp(2, 1, ease.outCubic(k));
        ctx.save(); ctx.translate(540, 1000); ctx.rotate(-0.15); ctx.scale(s2, s2); ctx.globalAlpha = clamp(k * 2);
        ctx.beginPath(); ctx.roundRect(-300, -70, 600, 140, 16); ctx.lineWidth = 14; ctx.strokeStyle = '#d8333a'; ctx.stroke();
        root.D.label(ctx, 'DIHENTIKAN', 0, 4, { size: 90, color: '#d8333a', stroke: false }); ctx.restore();
      }
    },
  });

  // ====================================================================== 16
  const R16 = { seed: 3, x: 540, y: 1560, s: 1.0, tail: false, hat: 'pith' };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Program untuk membasmi tikus… malah melahirkan *peternakan tikus*.',
    say: 'Program untuk membasmi tikus, malah melahirkan peternakan tikus.',
    shots: (sc) => [{ t: 0, x: 540, y: 1380, zoom: 1.0 }, { t: sc.wt('peternakan') - 0.12, ...at(RF(R16)), zoom: 1.2, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('peternakan');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      HN().cage(ctx, 540, 1580, 1.3);
      [[200, 1820], [880, 1820], [320, 1940], [760, 1940]].forEach(([x, y], k) => rat(ctx, { seed: 60 + k, x, y, s: 0.55, t: lt + k, expr: 'laugh', armL: 2.6, armR: 2.6, flip: x > 540, jump: Math.abs(Math.sin(lt * 7 + k)) * 40 }));
      const m = act(lt, [[0, { expr: 'smile', armR: 0.4, armL: 0.4, squash: 1 }], [tp - 0.12, { expr: 'smug', armR: 2.8, armL: 0.3, squash: 1.1, jump: 40, headScale: 1.1, _d: 0.12 }], [tp + 0.3, { jump: 0, squash: 1 }]]);
      rat(ctx, { ...R16, t: lt, ...m, shadow: false });
      const q = pop(lt, tp - 0.1);
      if (q > 0) {
        ctx.save(); ctx.translate(540, 1010); ctx.scale(q, q); ctx.rotate(-0.04);
        ctx.beginPath(); ctx.roundRect(-320, -60, 640, 120, 14); root.D.fs(ctx, '#8a5a32', root.D.INK, 7);
        root.D.label(ctx, 'PETERNAKAN TIKUS', 0, 4, { size: 54, color: '#ffe8a8', stroke: false }); ctx.restore();
      }
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'tikus', type: 'boing', gain: 0.6 },
    { scene: 'sewer', word: 'saluran', type: 'chime', gain: 0.5 },
    { scene: 'highway', at: 0, type: 'scamper', sceneDur: true, gain: 0.6 },
    { scene: 'highway', word: 'tol', type: 'pop' },
    { scene: 'homes', word: 'takut', type: 'screech', dur: 0.4, gain: 0.3 },
    { scene: 'homes', word: 'pes', type: 'pop' },
    { scene: 'catchers', word: 'turun', type: 'slideDown', gain: 0.5 },
    { scene: 'thousands', at: 0, type: 'scamper', sceneDur: true, gain: 0.6 },
    { scene: 'thousands', word: 'ribuan', type: 'pop' },
    { scene: 'still', at: 0.15, type: 'pops', dur: 1.0, gain: 0.5 },
    { scene: 'bounty', word: 'sayembara', type: 'brush', dur: 0.4, gain: 0.6 },
    { scene: 'bounty', word: 'satu', type: 'chime', gain: 0.5 },
    { scene: 'proof', word: 'ekornya', type: 'boing', gain: 0.5 },
    { scene: 'money', at: 0.1, type: 'chatter', dur: 1.2, gain: 0.4 },
    { scene: 'twist', word: 'aneh', type: 'slideUp', gain: 0.5 },
    { scene: 'twist', word: 'tanpa', type: 'pop' },
    { scene: 'explain', word: 'memotong', type: 'click', offset: 0.12, gain: 1.0 },
    { scene: 'explain', word: 'melepas', type: 'zip' },
    { scene: 'why', word: 'beranak', type: 'pops', dur: 0.9, gain: 0.5 },
    { scene: 'farms', word: 'beternak', type: 'pop' },
    { scene: 'ended', word: 'dihentikan', type: 'thump' },
    { scene: 'punch', word: 'peternakan', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', sewer: 'light', highway: 'action', homes: 'tense', catchers: 'light', thousands: 'action', still: 'tense', bounty: 'light', proof: 'light', money: 'action', twist: 'tense', explain: 'light', why: 'light', farms: 'light', ended: 'calm', punch: 'action' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
