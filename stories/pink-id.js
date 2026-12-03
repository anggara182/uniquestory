/* =========================================================================
 * stories/pink-id.js — "Sel Pink yang Menjinakkan Tahanan" (style v2)
 * Original Indonesian script on Baker-Miller Pink (Seattle, 1979: commanders
 * Gene Baker & Ron Miller, researcher Alexander Schauss; recipe 1 pint red
 * trim paint + 1 gallon white; ~15-minute exposure). The night-shift beat is a
 * dramatised illustration of the later-reported reversal effect.
 *
 * Style v2 (see REFERENCE_RICKSCLIPS.md): one continuous VO take, scenes cut
 * mid-sentence on the noun, camera creep + fast hops (sc.shots), camera-travel
 * transitions, hard key light through barred windows, swap captions,
 * ends exactly on the punchline.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease } = root.ENG;
  const bump = (t, t0, d) => Math.sin(Math.PI * seg(t, t0, t0 + d));
  const C = root.STYLE.cast;
  const PR = () => root.D.prison; // packs load after the story file
  const OFFICER = (o) => ({ ...C.officer, ...o });
  const SCI = { ...C.scientist, seed: 4 };
  const INMATE = { ...C.inmate, wide: true, seed: 6 };
  const PINK_ROOM = { pink: 1, window: { x: 440, y: 720, w: 200, h: 150, bars: 5 }, light: { dx: 0.3 }, tally: 2 };
  const GREY_ROOM = { pink: 0, window: { x: 600, y: 720, w: 200, h: 150, bars: 5 }, light: { dx: -0.25 } };

  const S = {
    ...root.STYLE.base(),
    id: 'pink-id',
    lang: 'id',
    title: 'Sel Pink yang Menjinakkan Tahanan',
    packs: ['light', 'prison'],
    voMode: 'continuous',
    vo: root.VO && root.VO['pink-id'],
    // ---- style v2 ----
    caption: { mode: 'swap', size: 78, y: 0.7, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 },
    shotOpts: { creep: 0.035, hop: 0.6 },
    autoWhoosh: true,
    fadeIn: 0.12,
    fadeOut: 0,
    vignette: 0.3,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.3 },
    light: { dx: 1, len: 0.45, alpha: 0.26, tint: '25,35,90', shade: '#c3cbe0' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, bpm: 100 };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };

  /** screen-space timer chip for the night sequence */
  const timerChip = (ctx, txt, a = 1) => {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.roundRect(340, 250, 400, 110, 26); root.D.fs(ctx, 'rgba(27,26,47,.85)', '#0d0d12', 5);
    root.D.label(ctx, txt, 540, 307, { size: 58, color: '#ffffff', stroke: false });
    ctx.restore();
  };

  // ======================================================================
  S.scenes.push({
    id: 'paint',
    text: 'Tahun 1979, dua komandan penjara angkatan laut di Seattle mengecat sebuah sel jadi *pink*.',
    shots: (sc) => [{ t: 0, x: 500, y: 1190, zoom: 1.6 }, { t: sc.wt('pink') - 0.1, x: 540, y: 1060, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const g = PR().room(ctx, GREY_ROOM);
      const k = ease.inOut(clamp(lt / Math.max(1, sc.wt('pink') + 0.4)));
      const xp = lerp(300, 585, k); // paint the wall left of the window only
      ctx.fillStyle = PR().C.pink; ctx.fillRect(g.B.x0 + 2, g.B.y0 + 40, xp - g.B.x0, g.B.y1 - g.B.y0 - 70);
      for (let i = 0; i < 9; i++) { const dx = g.B.x0 + 20 + i * 40; if (dx < xp - 10) { ctx.fillRect(dx, g.B.y1 - 30, 10, 18 + (i % 3) * 10); } }
      const [gx, gy] = g.floorAt(0.42, 2.45), s = 0.92, a = 2.35 + Math.sin(lt * 5) * 0.35;
      root.D.char(ctx, { ...OFFICER({ seed: 1 }), x: gx, y: gy, s, t: lt, expr: 'smile', look: 0.6, armR: a });
      const hx = gx + s * (48 + Math.sin(a) * 128), hy = gy + s * (-225 + Math.cos(a) * 128);
      PR().roller(ctx, hx, hy, 0.9, -0.15, PR().C.pink);
    },
  });

  S.scenes.push({
    id: 'recipe', trans: { type: 'whipLeft', dur: 0.32 },
    text: 'Bukan sembarang pink. Resepnya presisi:',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0 }, { t: sc.wt('presisi') - 0.05, x: 600, y: 1100, zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      ctx.fillStyle = '#6f8ea6'; ctx.fillRect(-400, -400, 1880, 2700);
      for (let y = -400; y < 2300; y += 46) root.D.line(ctx, -400, y, 1480, y, 'rgba(20,35,60,.18)', 3);
      root.D.lit.patch(ctx, [[-200, 300], [700, 120], [1300, 1500], [100, 1900]], { bars: 4, barWidth: 0.07, alpha: 0.3 });
      const ta = seg(lt, sc.wt('presisi') - 0.05, sc.wt('presisi') + 0.2);
      PR().poster(ctx, 540, 940, 1.55, -0.03, {
        swatch: '#e57ba8', stamp: 'PERSIS!', stampA: ease.outBack(ta),
        lines: [['P-618', 44, '#c8243c'], ['BAKER-MILLER PINK', 30], ['1 PINT MERAH', 34], ['+ 1 GALON PUTIH', 34]],
      });
    },
  });

  S.scenes.push({
    id: 'pour', trans: { type: 'whipDown', dur: 0.3 },
    text: 'satu pint cat merah, dituang ke satu galon cat putih.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.12, rot: -0.08 }, { t: sc.wt('galon') - 0.1, x: 540, y: 1000, zoom: 1.45, rot: 0.05 }],
    draw(ctx, lt, p, sc) {
      ctx.fillStyle = '#9a6a3e'; ctx.fillRect(-400, -400, 1880, 2700);
      for (let x = -400; x < 1500; x += 140) root.D.line(ctx, x, -400, x + 60, 2300, 'rgba(60,30,10,.25)', 6);
      root.D.lit.patch(ctx, [[-300, 200], [900, -100], [1400, 1900], [200, 2200]], { bars: 3, alpha: 0.18 });
      const tm = sc.wt('merah'), tp = sc.wt('putih');
      const pour = clamp(seg(lt, tm - 0.25, tm) - seg(lt, tp + 0.2, tp + 0.5));
      PR().bucketTop(ctx, 540, 1000, 1.45, { t: lt, pour, red: seg(lt, tm, tp + 0.3), mix: seg(lt, tp, tp + 1.2) });
      root.D.ell(ctx, 120, 300, 140, 120, -0.6); root.D.fs(ctx, '#c9d0d8', root.D.INK, 6);
      root.D.ell(ctx, 120, 300, 112, 92, -0.6); root.D.fs(ctx, '#d42a4a', root.D.INK, 4);
    },
  });

  S.scenes.push({
    id: 'laugh', trans: { type: 'pull', dur: 0.35 },
    text: 'Para penjaga tertawa. “Ini sel, atau kamar boneka?”',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.05 }, { t: sc.wt('kamar') - 0.15, x: 770, y: 1300, zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const g = PR().room(ctx, PINK_ROOM);
      const on = lt > sc.wt('tertawa') - 0.1;
      const [ax, ay] = g.floorAt(0.32, 2.5), [bx, by] = g.floorAt(0.68, 2.55);
      root.D.char(ctx, { ...OFFICER({ seed: 2 }), x: ax, y: ay, s: 0.95, t: lt, expr: on ? 'laugh' : 'smirk', laugh: on, armL: -0.3, armR: -0.3 });
      root.D.char(ctx, { ...OFFICER({ seed: 3, mustache: true }), x: bx, y: by, s: 0.97, t: lt, expr: on ? 'laugh' : 'smile', laugh: on, talk: lt > sc.wt('ini') - 0.1, armL: 1.9, point: -1, look: -0.4 });
      if (on) for (let i = 0; i < 4; i++) { const q = ((lt - sc.wt('tertawa')) * 0.8 + i * 0.27) % 1; root.D.label(ctx, i % 2 ? 'HAHA' : 'HA!', 250 + i * 190, 900 - q * 200, { size: 44, alpha: Math.sin(q * Math.PI), color: '#fff3c4' }); }
    },
  });

  S.scenes.push({
    id: 'rule', trans: { type: 'whipRight', dur: 0.32 },
    text: 'Tapi si ilmuwan, Alexander Schauss, punya satu aturan aneh:',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0 }, { t: sc.wt('schauss') - 0.1, x: 380, y: 1180, zoom: 1.6 }, { t: sc.wt('aturan') - 0.1, x: 470, y: 1250, zoom: 2.5 }],
    draw(ctx, lt, p, sc) {
      const g = PR().corridor(ctx, {});
      const [x, y] = g.floorAt(0.18, 2.6);
      root.D.char(ctx, { ...SCI, x, y, s: 1.0, t: lt, expr: lt > sc.wt('aturan') - 0.2 ? 'smirk' : 'neutral', look: 0.5, armR: 1.25 });
      PR().stopwatch(ctx, x + 150, y - 300, 0.22, { sec: lt * 4 });
      const [ox, oy] = g.floorAt(0.85, 1.7);
      root.D.char(ctx, { ...OFFICER({ seed: 7 }), x: ox, y: oy, s: 0.62, t: lt, expr: 'neutral', look: -1 });
    },
  });

  S.scenes.push({
    id: 'fifteen', trans: { type: 'fade', dur: 0.15 },
    text: 'setiap tahanan masuk, lalu keluar tepat *lima belas menit* kemudian.',
    shots: () => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.06 }],
    draw(ctx, lt, p, sc) {
      PR().corridor(ctx, {});
      ctx.fillStyle = 'rgba(15,20,45,.55)'; ctx.fillRect(-400, -400, 1880, 2700);
      const tl = sc.wt('lima'), k = ease.inOutCubic(seg(lt, tl - 0.3, tl + 0.6));
      PR().stopwatch(ctx, 540, 960, 1.75, { sec: 15 * k, wedge: k, text: k > 0.98 ? '15:00' : null });
    },
  });

  S.scenes.push({
    id: 'first', trans: { type: 'whipLeft', dur: 0.32 },
    text: 'Yang pertama dimasukkan? Tahanan paling besar dan paling beringas di gedung itu.',
    shots: (sc) => [{ t: 0, x: 540, y: 1040, zoom: 1.0 }, { t: sc.wt('beringas') - 0.15, x: 520, y: 1180, zoom: 1.9, shake: 3 }],
    draw(ctx, lt, p, sc) {
      const g = PR().corridor(ctx, { open: 0, openAmt: ease.outCubic(seg(lt, sc.wt('besar') - 0.3, sc.wt('besar') + 0.4)) });
      const walk = lt < sc.wt('beringas') - 0.2;
      const m = lerp(3.0, 2.7, clamp(lt / sc.dur)), [x, y] = g.floorAt(0.42, m);
      const angry = seg(lt, sc.wt('beringas') - 0.3, sc.wt('beringas') + 0.3);
      root.D.char(ctx, { ...OFFICER({ seed: 8 }), x: x - 260, y: y - 40, s: 0.85, t: lt, walk: walk ? 1 : 0, look: 0.6 });
      root.D.char(ctx, { ...INMATE, x, y, s: 1.18, t: lt, walk: walk ? 1 : 0, expr: 'angry', flush: angry, fume: angry, armL: 0.5, armR: 0.5 });
      root.D.char(ctx, { ...OFFICER({ seed: 9 }), x: x + 270, y: y - 30, s: 0.85, t: lt, walk: walk ? 1 : 0, look: -0.6, expr: 'worried' });
    },
  });

  S.scenes.push({
    id: 'inside', trans: { type: 'push', dur: 0.36, focus: [300, 1000] },
    text: 'Dia menggedor pintu, berteriak, menantang semua orang.',
    shots: (sc) => [{ t: 0, x: 540, y: 1060, zoom: 1.12, shake: 2 }, { t: sc.wt('menantang') - 0.1, x: 560, y: 1080, zoom: 1.4, shake: 5, hop: 0.35 }],
    draw(ctx, lt, p, sc) {
      const g = PR().room(ctx, { ...PINK_ROOM, window: { x: 560, y: 720, w: 200, h: 150, bars: 5 } });
      // cell door on the back wall
      ctx.beginPath(); ctx.rect(285, 860, 170, 320); root.D.fs(ctx, PR().C.door, root.D.INK, 5);
      ctx.beginPath(); ctx.rect(330, 900, 80, 60); root.D.fs(ctx, '#2a3f55', root.D.INK, 3);
      for (let k = 1; k < 4; k++) root.D.line(ctx, 330 + k * 20, 900, 330 + k * 20, 960, root.D.INK, 3);
      const t0 = sc.wt('menggedor');
      const hits = [t0, t0 + 0.45, t0 + 0.9, sc.wt('menantang')];
      hits.forEach((h, i) => PR().cracks(ctx, 300 + (i % 2) * 140, 900 + (i % 3) * 70, 0.55, seg(lt, h, h + 0.25), { glow: 0.8, n: 5, len: 70 }));
      const [x, y] = g.floorAt(0.32, 2.5);
      const swing = Math.sin(lt * 9);
      root.D.char(ctx, { ...INMATE, x, y, s: 1.15, t: lt, expr: 'angry', talk: lt > sc.wt('berteriak') - 0.1, flush: 0.7, fume: 0.8, armL: 2.4 + swing * 0.4, armR: 2.4 - swing * 0.4, look: -0.8 });
    },
  });

  S.scenes.push({
    id: 'yawn', trans: { type: 'pull', dur: 0.32 },
    text: 'Lima belas menit kemudian, pintu dibuka, dan dia keluar sambil *menguap*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1040, zoom: 1.0 }, { t: sc.wt('menguap') - 0.15, x: 330, y: 1180, zoom: 1.85 }],
    draw(ctx, lt, p, sc) {
      const g = PR().corridor(ctx, { open: 0, openAmt: ease.outCubic(seg(lt, sc.wt('pintu') - 0.2, sc.wt('pintu') + 0.5)) });
      const out = seg(lt, sc.wt('dia') - 0.2, sc.wt('menguap'));
      const [x, y] = g.floorAt(lerp(-0.05, 0.2, out), lerp(1.5, 2.4, out));
      const yawn = lt > sc.wt('menguap') - 0.1;
      root.D.char(ctx, { ...INMATE, x, y, s: lerp(0.65, 1.0, out), t: lt, walk: out > 0 && out < 1 ? 1 : 0, expr: yawn ? 'yawn' : 'sleepy', armL: yawn ? 2.6 : 0.2, armR: yawn ? 2.6 : 0.2 });
      if (yawn) root.D.zzz(ctx, x + 120, y - 470, lt);
      const [ox, oy] = g.floorAt(0.75, 2.6);
      root.D.char(ctx, { ...OFFICER({ seed: 10 }), x: ox, y: oy, s: 1.0, t: lt, expr: yawn ? 'shock' : 'neutral', look: -1 });
    },
  });

  S.scenes.push({
    id: 'grip', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Kekuatan lengannya diukur, dan hasilnya anjlok, seperti baterai habis.',
    shots: (sc) => [{ t: 0, x: 540, y: 980, zoom: 1.0 }, { t: sc.wt('baterai') - 0.1, x: 800, y: 1000, zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      ctx.fillStyle = '#5d7690'; ctx.fillRect(-400, -400, 1880, 2700);
      for (let y = -400; y < 1400; y += 46) root.D.line(ctx, -400, y, 1480, y, 'rgba(20,35,60,.15)', 3);
      root.D.lit.patch(ctx, [[-100, 200], [600, 100], [1100, 1300], [0, 1500]], { bars: 4, alpha: 0.25 });
      ctx.beginPath(); ctx.rect(-300, 1300, 1680, 1000); root.D.fs(ctx, '#8a5a34', root.D.INK, 6);
      const ta = sc.wt('anjlok');
      PR().gauge(ctx, 330, 1000, 1.05, { value: lerp(0.92, 0.1, ease.inOutCubic(seg(lt, ta - 0.2, ta + 0.5))) });
      PR().battery(ctx, 800, 1000, 1.1, { level: 1 - seg(lt, sc.wt('baterai') - 0.3, sc.wt('baterai') + 0.4) });
    },
  });

  S.scenes.push({
    id: 'wait', trans: { type: 'cut' },
    text: 'Tunggu, apa?',
    shots: () => [{ t: 0, x: 540, y: 1180, zoom: 1.35, creep: 0.12 }],
    draw(ctx, lt) {
      const g = PR().corridor(ctx, {});
      const [ax, ay] = g.floorAt(0.25, 3.1), [bx, by] = g.floorAt(0.78, 3.1);
      root.D.char(ctx, { ...OFFICER({ seed: 11 }), x: ax, y: ay, s: 1.15, t: lt, expr: 'shock', look: 0.5 });
      root.D.char(ctx, { ...OFFICER({ seed: 12, mustache: true }), x: bx, y: by, s: 1.15, t: lt, expr: 'shock', look: -0.5 });
    },
  });

  S.scenes.push({
    id: 'spread', trans: { type: 'whipUp', dur: 0.35 },
    text: 'Tak lama, penjara di seluruh Amerika ikut mengecat selnya pink.',
    shots: (sc) => [{ t: 0, x: 540, y: 980, zoom: 0.95 }, { t: sc.wt('amerika') - 0.1, x: 560, y: 990, zoom: 1.12 }],
    draw(ctx, lt, p, sc) {
      root.D.sky(ctx, ['#8fc9ec', '#cfe9f7', '#eef7fb']);
      root.D.cloud(ctx, 120 + lt * 20, 420, 1.0); root.D.cloud(ctx, 700 - lt * 15, 1500, 1.2);
      PR().usa(ctx, { p: seg(lt, sc.wt('amerika') - 0.4, sc.dur - 0.2) });
    },
  });

  S.scenes.push({
    id: 'night', trans: { type: 'whipDown', dur: 0.32 },
    text: 'Sampai suatu malam, seorang penjaga *lupa waktu*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1040, zoom: 1.0 }, { t: sc.wt('lupa') - 0.1, x: 360, y: 1010, zoom: 1.75 }],
    light: null,
    draw(ctx, lt) {
      const r = PR().guardRoom(ctx, { clock: 0.12 + lt * 0.02 });
      root.D.char(ctx, { ...OFFICER({ seed: 13 }), x: 720, y: 1500, s: 1.0, t: lt, expr: 'sleepy', tilt: 0.35, shadow: false });
      root.D.zzz(ctx, 790, 1020, lt);
      ctx.beginPath(); ctx.rect(-200, 1180, 1480, 60); root.D.fs(ctx, '#8a5a34', root.D.INK, 6);
      PR().monitor(ctx, 360, 1010, 0.95, { screen: (c, w, h) => { c.fillStyle = '#e2589c'; c.fillRect(0, 0, w, h); c.fillStyle = '#c4c9cf'; c.fillRect(70, 150, 160, 16); c.fillStyle = '#e8742a'; c.beginPath(); c.arc(150, 120, 22, 0, 7); c.fill(); } });
    },
    overlay(ctx) { root.D.lit.grade(ctx, '#3a4aa8', 0.55, 'multiply'); root.D.lit.bloom(ctx, 900, 1060, 300, { alpha: 0.35, color: '255,190,110' }); },
  });

  const cellWithInmate = (ctx, lt, o) => {
    const g = PR().room(ctx, PINK_ROOM);
    const [bx, by] = g.floorAt(0.5, 1.6);
    if (o.walk) { const ph = (lt * 0.5) % 2, u = ph < 1 ? ph : 2 - ph; const [x, y] = g.floorAt(lerp(0.15, 0.85, ease.inOut(u)), 2.3); PR().bench(ctx, bx, by, 0.8); root.D.char(ctx, { ...INMATE, x, y, s: 0.95, t: lt, walk: 1, flip: ph >= 1, expr: 'worried', sweat: 1 }); }
    else if (o.rip != null) { root.D.char(ctx, { ...INMATE, x: bx, y: by + 60, s: 0.95, t: lt, expr: 'angry', flush: 1, fume: 1, armL: 2.6, armR: 2.6 }); PR().bench(ctx, bx, by, 0.9, { lift: o.rip }); }
    else { root.D.char(ctx, { ...INMATE, x: bx, y: by + 10, s: 0.9, t: lt, expr: 'calm' }); PR().bench(ctx, bx, by + 40, 0.9); }
    return g;
  };

  S.scenes.push({
    id: 'calm', trans: { type: 'push', dur: 0.38, focus: [540, 960] },
    text: 'Menit kelima belas, tahanan itu tenang.',
    shots: () => [{ t: 0, x: 540, y: 1150, zoom: 1.12 }],
    draw(ctx, lt) { cellWithInmate(ctx, lt, {}); },
    overlay(ctx, lt) { timerChip(ctx, 'MENIT 15', seg(lt, 0, 0.2)); },
  });

  S.scenes.push({
    id: 'pace', trans: { type: 'fade', dur: 0.12 },
    text: 'Menit ketiga puluh, dia mondar-mandir.',
    shots: () => [{ t: 0, x: 540, y: 1150, zoom: 1.1 }],
    draw(ctx, lt) { cellWithInmate(ctx, lt, { walk: true }); },
    overlay(ctx) { timerChip(ctx, 'MENIT 30'); },
  });

  S.scenes.push({
    id: 'rip', trans: { type: 'cut' },
    text: 'Menit keenam puluh, dia mencabut bangku dari lantai!',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.2 }, { t: sc.wt('mencabut'), x: 540, y: 1080, zoom: 1.0, shake: 9, hop: 0.25 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mencabut');
      const g = cellWithInmate(ctx, lt, { rip: ease.outBack(seg(lt, tm - 0.1, tm + 0.35)) });
      const [bx, by] = g.floorAt(0.5, 1.6);
      PR().cracks(ctx, bx, by + 20, 1.2, seg(lt, tm, tm + 0.3), { glow: 1, n: 8, len: 180 });
      PR().debris(ctx, bx, by, lt - tm);
    },
    overlay(ctx, lt, p, sc) {
      timerChip(ctx, 'MENIT 60');
      const f = clamp(1 - (lt - sc.wt('mencabut')) / 0.25);
      if (lt >= sc.wt('mencabut') && f > 0) { ctx.fillStyle = `rgba(255,255,255,${0.75 * f})`; ctx.fillRect(0, 0, 1080, 1920); }
    },
  });

  S.scenes.push({
    id: 'explain', trans: { type: 'whipLeft', dur: 0.32 },
    text: 'Ternyata, pink itu memang menenangkan, tapi cuma sebentar.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0 }, { t: sc.wt('sebentar') - 0.1, x: 380, y: 880, zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const f = (u) => (u < 0.25 ? 0.4 + 0.45 * ease.outCubic(u / 0.25) : 0.85 - 0.8 * ease.inOutCubic(clamp((u - 0.25) / 0.6)));
      const gr = PR().graph(ctx, { f, p: seg(lt, 0.1, sc.wt('sebentar') + 0.6), mark: 0.25, base: 0.4 });
      root.D.label(ctx, 'TENANG', gr.x0 + 10, gr.y0 - 110, { size: 40, color: '#9fd0ff', align: 'left', stroke: false });
      root.D.label(ctx, 'WAKTU →', gr.x0 + gr.w, gr.y0 + gr.h + 60, { size: 36, color: '#9fd0ff', align: 'right', stroke: false });
      root.D.label(ctx, '15 MENIT', gr.x0 + gr.w * 0.25, gr.y0 - 45, { size: 40, color: '#ffd76a', alpha: seg(lt, sc.wt('menenangkan') - 0.2, sc.wt('menenangkan') + 0.2) });
    },
  });

  S.scenes.push({
    id: 'flip', trans: { type: 'push', dur: 0.34, focus: [380, 880] },
    text: 'Kelamaan di dalamnya, efeknya justru *berbalik*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1180, zoom: 1.0 }, { t: sc.wt('berbalik') - 0.1, x: 540, y: 1200, zoom: 1.3, shake: 7, hop: 0.3 }],
    draw(ctx, lt, p, sc) {
      PR().room(ctx, { ...PINK_ROOM, lamp: false });
      const tb = sc.wt('berbalik'), k = seg(lt, tb - 0.25, tb + 0.15);
      root.D.char(ctx, { ...INMATE, x: 540, y: 2050, s: 2.6, t: lt, expr: k > 0.5 ? 'angry' : 'calm', flush: k, fume: k, look: 0 });
    },
    overlay(ctx, lt, p, sc) { const k = seg(lt, sc.wt('berbalik') - 0.1, sc.wt('berbalik') + 0.4); if (k > 0) root.D.lit.grade(ctx, '#ff3040', 0.35 * k, 'multiply'); },
  });

  // ---- sound (auto whoosh on every hop & camera-travel transition + these foley cues) ----
  S.sfx = [
    { t: 0, type: 'hum', dur: 'all', gain: 0.35 },
    { scene: 'paint', at: 0, type: 'brush', dur: 2.2 },
    { scene: 'recipe', word: 'presisi', type: 'thump' },
    { scene: 'pour', word: 'merah', offset: -0.2, type: 'pour', dur: 1.4 },
    { scene: 'laugh', word: 'tertawa', type: 'chatter', dur: 2.0 },
    { scene: 'fifteen', word: 'lima', type: 'click' },
    { scene: 'first', word: 'beringas', type: 'thump' },
    { scene: 'inside', word: 'menggedor', type: 'bang' },
    { scene: 'inside', word: 'menggedor', offset: 0.45, type: 'bang' },
    { scene: 'inside', word: 'menggedor', offset: 0.9, type: 'bang' },
    { scene: 'inside', word: 'menantang', type: 'bang' },
    { scene: 'yawn', word: 'pintu', type: 'clang' },
    { scene: 'grip', word: 'anjlok', offset: -0.1, type: 'powerdown' },
    { scene: 'wait', at: 0, type: 'boing' },
    { scene: 'spread', word: 'amerika', type: 'pops', dur: 2.0 },
    { scene: 'pace', at: 0.1, type: 'steps', sceneDur: true },
    { scene: 'rip', word: 'mencabut', type: 'crumble' },
    { scene: 'rip', word: 'mencabut', type: 'boom' },
    { scene: 'explain', word: 'menenangkan', type: 'chime' },
    { scene: 'flip', word: 'berbalik', type: 'boom' },
  ];
  S.music.mood = { paint: 'light', recipe: 'light', pour: 'light', laugh: 'light', rule: 'tense', fifteen: 'tense', first: 'action', inside: 'action', yawn: 'calm', grip: 'calm', wait: 'silent', spread: 'light', night: 'tense', calm: 'calm', pace: 'tense', rip: 'action', explain: 'calm', flip: 'tense' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
