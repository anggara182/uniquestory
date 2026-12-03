/* =========================================================================
 * stories/eiffel-id.js — "Pria yang Menjual Menara Eiffel" (character-driven)
 * Facts (Victor Lustig, Paris 1925): after reading that the Eiffel Tower was
 * costly to maintain and in disrepair, Lustig forged government letterhead,
 * posed as a ministry official (Posts & Telegraphs) and invited six scrap-metal
 * dealers to a confidential meeting at the Hôtel de Crillon: the tower would be
 * scrapped, and it had to stay secret. He picked André Poisson. Poisson's wife
 * grew suspicious, so Lustig "confessed" he was a corrupt official who needed
 * a bribe — which convinced Poisson the deal was real. Poisson paid the bribe
 * plus the price; Lustig left for Vienna with a suitcase of cash. Poisson was
 * too humiliated to go to the police, so about a month later Lustig returned to
 * Paris to try the same scam again.
 * Music: house track (STYLE.music.curious). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const P = () => root.D.paris, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });

  const LUSTIG = { robe: '#2f3640', trim: '#1c1a20', hat: 'fedora', mustache: true, tie: '#a8323e', seed: 81 };
  const POISSON = { robe: '#6a5440', trim: '#3a2a1a', hat: 'bowler', mustache: true, wide: true, tie: '#3f6a8a', seed: 82 };
  const WIFE = { robe: '#7a3a6a', trim: '#e8c547', hat: 'cloche', seed: 83 };
  const DEALERS = [
    { robe: '#5a5a4a', trim: '#2a2a20', hat: 'worker', beard: true }, { robe: '#4a5a6a', trim: '#2a2a30', hat: 'bowler', mustache: true },
    { robe: '#6a4a3a', trim: '#2a1a10', hat: 'bowler', wide: true }, { robe: '#3a4a3a', trim: '#1a2a1a', hat: 'worker', mustache: true },
    { robe: '#5a3a4a', trim: '#2a1a20', hat: 'bowler' },
  ];

  const S = {
    ...root.STYLE.base(),
    id: 'eiffel-id', lang: 'id', title: 'Pria yang Menjual Menara Eiffel',
    packs: ['light', 'toon', 'paris'], voMode: 'continuous', vo: root.VO && root.VO['eiffel-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '50,40,70', shade: '#dcd4e4' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const city = (ctx, lt, o = {}) => P().skyline(ctx, { t: lt, ground: GY, ...o });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  /** '$' eyes over a character's face (exaggerated greed) */
  const dollarEyes = (ctx, o, q) => {
    if (q <= 0) return;
    const [fx, fy] = F(o, 'face'), s = (o.s || 1) * (o.headScale || 1);
    for (const sd of [-1, 1]) root.D.label(ctx, '$', fx + sd * 27 * s * (o.flip ? -1 : 1), fy - 6 * s, { size: 64 * s, color: '#3fae4a', scale: q });
  };

  // ====================================================================== 1
  const L1 = { ...LUSTIG, x: 330, y: 1640, s: 1.0 };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1925, seorang pria menjual Menara *Eiffel*.',
    say: 'Tahun 1925, seorang pria menjual Menara Eifel.',
    shots: (sc) => [{ t: 0, ...at(F(L1, 'bust')), zoom: 1.55 }, { t: sc.wt('eiffel') - 0.12, x: 560, y: 760, zoom: 0.72, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const te = sc.wt('eiffel');
      city(ctx, lt, { eiffelX: 600, eiffelH: 900, sign: lt > te - 0.1 ? 'DIJUAL' : null });
      const m = act(lt, [[0, { expr: 'smirk', armR: 0.3, armL: 0.2, look: 0.4 }], [te - 0.12, { expr: 'smug', armR: 2.5, point: 1, look: 0.9, squash: 1.06, _d: 0.14 }]]);
      char(ctx, { ...L1, t: lt, ...m });
      if (lt > te) T().burst(ctx, 690, 230, 60, { scale: pop(lt, te, 0.2), text: '!', size: 60, inner: false, color: '#ffffff' });
    },
  });

  // ====================================================================== 2
  const L2 = { ...LUSTIG, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'who', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Pelakunya Victor Lustig, penipu ulung.',
    say: 'Pelakunya Viktor Lustig, penipu ulung.',
    shots: (sc) => [{ t: 0, ...at(F(L2, 'bust')), zoom: 1.35 }, { t: sc.wt('penipu') - 0.1, ...at(F(L2, 'face')), zoom: 1.75 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('penipu');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#3a3a5a', c2: '#2c2c48', spin: 0.12 });
      const m = act(lt, [[0, { expr: 'smile', armR: 1.2, armL: 0.2, tilt: 0 }], [tp - 0.1, { expr: 'smug', armR: 2.9, tilt: -0.12, headScale: 1.15, _d: 0.14 }]]);
      char(ctx, { ...L2, t: lt, ...m, shadow: false });
      const q = pop(lt, sc.wt('lustig') - 0.05);
      if (q > 0) root.D.label(ctx, 'VICTOR LUSTIG', 540, F(L2, 'face')[1] - 250, { size: 66, color: '#ffffff', scale: q, alpha: clamp(q) });
      if (lt > tp) T().emanata(ctx, 760, 1250, '✦', { q: seg(lt, tp, tp + 0.2), t: lt, s: 0.55, color: '#ffd23f' });
    },
  });

  // ====================================================================== 3
  S.scenes.push({
    id: 'news', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dia membaca berita: menara itu mahal perawatannya, dan mulai rusak.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.05 }, { t: sc.wt('rusak') - 0.1, x: 640, y: 760, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('rusak'), tm = sc.wt('mahal');
      ctx.fillStyle = '#3a3044'; ctx.fillRect(-400, -400, 1880, 2700);
      const q = ease.outBack(seg(lt, 0, 0.45));
      const pk = ease.outBack(seg(lt, tr - 0.2, tr + 0.15));
      if (pk > 0) char(ctx, { ...LUSTIG, x: 760, y: lerp(1100, 760, pk), s: 0.9, t: lt, expr: 'smug', eyeScale: 1.3, look: -0.8, flip: true, shadow: false });
      P().newspaper(ctx, { x: 540, y: 980, s: 1.15 * q, rot: (1 - q) * 4 - 0.03, masthead: 'LE JOURNAL', headline: 'MENARA EIFFEL: MAHAL & RUSAK',
        picture: (c) => { P().eiffel(c, 0, 140, 270, { rust: seg(lt, tm, tr + 0.3), t: lt }); } });
      if (lt > tr) T().emanata(ctx, 900, 400, '!', { q: seg(lt, tr + 0.05, tr + 0.3), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 4
  const L4 = { ...LUSTIG, hat: 'tophat', glasses: true, x: 760, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'fake', trans: { type: 'pull', dur: 0.3 },
    text: 'Lustig pun memalsukan surat pemerintah, lalu menyamar jadi pejabat.',
    shots: (sc) => [{ t: 0, x: 380, y: 1000, zoom: 1.1 }, { t: sc.wt('menyamar') - 0.1, ...at(F(L4, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('memalsukan'), ty = sc.wt('menyamar'), tj = sc.wt('pejabat');
      ctx.fillStyle = '#4a3a2e'; ctx.fillRect(-400, -400, 1880, 2700);
      P().letter(ctx, 380, 1000, 0.95, { write: seg(lt, tm, ty - 0.1), rot: -0.04 });
      // quill scribbling
      const w = seg(lt, tm, ty - 0.1), qx = 380 - 200 + ((w * 7) % 1) * 400, qy = 1000 - 140 + Math.floor(w * 7) * 45;
      if (w > 0 && w < 1) { root.D.line(ctx, qx, qy, qx + 90, qy - 150, root.D.INK, 10); root.D.line(ctx, qx, qy, qx + 90, qy - 150, '#f4f0e6', 5); }
      const dis = lt > tj - 0.1;
      const m = act(lt, [[0, { expr: 'smirk', squash: 1 }], [ty - 0.1, { squash: 0.85, _d: 0.1 }], [tj - 0.1, { squash: 1.08, expr: 'smug', armR: 2.6, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...(dis ? L4 : { ...LUSTIG, x: L4.x, y: L4.y, s: L4.s }), t: lt, ...m });
      if (dis && lt - tj < 0.5) T().dust(ctx, L4.x, L4.y - 200, (lt - tj + 0.1) / 0.6, { s: 1.2, color: '240,240,250' });
    },
  });

  // ====================================================================== 5
  const SEATS = [[160, 1700, 0.85], [360, 1640, 0.8], [720, 1640, 0.8], [920, 1700, 0.85], [540, 1610, 0.78]];
  S.scenes.push({
    id: 'hotel', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Enam pengusaha besi tua diundang ke hotel mewah.',
    shots: (sc) => [{ t: 0, x: 540, y: 1430, zoom: 1.0 }, { t: sc.wt('mewah') - 0.1, x: 540, y: 1360, zoom: 0.85 }],
    draw(ctx, lt, p, sc) {
      const te = sc.wt('enam');
      P().suite(ctx, { t: lt, floor: 1300, table: [540, 1640] });
      const all = [...DEALERS.map((d, i) => ({ ...d, x: SEATS[i][0], y: SEATS[i][1], s: SEATS[i][2], seed: 90 + i })), { ...POISSON, x: 540, y: 1780, s: 0.9 }];
      all.sort((a, b) => a.y - b.y).forEach((d, i) => {
        const q = pop(lt, te - 0.1 + i * 0.08);
        if (q > 0) char(ctx, { ...d, s: d.s * q, t: lt, expr: ['smile', 'smirk', 'neutral', 'smile', 'worried', 'laugh'][i % 6], look: (540 - d.x) / 500 });
      });
      const q = pop(lt, te - 0.05);
      if (q > 0) root.D.label(ctx, '6 PENGUSAHA', 540, 1130, { size: 72, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 6
  const L6 = { ...LUSTIG, hat: 'tophat', glasses: true, x: 540, y: 1700, s: 1.1 };
  S.scenes.push({
    id: 'secret', trans: { type: 'cut' },
    text: 'Katanya, menara itu akan dibongkar dan dijual sebagai besi tua. Rahasia negara.',
    shots: (sc) => [{ t: 0, ...at(F(L6, 'bust')), zoom: 1.3 }, { t: sc.wt('rahasia') - 0.1, x: 540, y: F(L6, 'face')[1] + 60, zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('dibongkar'), tr = sc.wt('rahasia');
      P().suite(ctx, { t: lt, floor: 1300, sign: lt > tb ? 'DIJUAL' : null });
      const lean = lt > tr - 0.1 ? 1 : 0;
      for (const [i, x, sd] of [[0, 140, 1], [1, 940, -1]]) char(ctx, { ...DEALERS[i], seed: 90 + i, x, y: 1820, s: 0.95, t: lt, expr: lean ? 'shock' : 'smile', eyeScale: lean ? 1.5 : 1, lean: lean * 0.18 * sd, look: sd, flip: sd < 0 });
      const m = act(lt, [[0, { expr: 'smile', armR: 1.6, armL: 0.3, lean: 0 }], [tb - 0.1, { expr: 'smirk', armR: 2.4, armL: 1.4, _d: 0.14 }], [tr - 0.1, { expr: 'smug', armR: 2.3, armL: 0.2, lean: 0.1, headScale: 1.15 }]]);
      char(ctx, { ...L6, t: lt, ...m });
      if (lt > tr - 0.1) { // stamp
        const k = seg(lt, tr - 0.1, tr + 0.1), s2 = lerp(2, 1, ease.outCubic(k));
        ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.15); ctx.scale(s2, s2); ctx.globalAlpha = clamp(k * 2);
        ctx.beginPath(); ctx.roundRect(-270, -70, 540, 140, 16); ctx.lineWidth = 14; ctx.strokeStyle = '#d8333a'; ctx.stroke();
        root.D.label(ctx, 'RAHASIA!', 0, 4, { size: 92, color: '#d8333a', stroke: false }); ctx.restore();
      }
    },
  });

  // ====================================================================== 7
  const P7 = { ...POISSON, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'pick', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Satu pengusaha, André Poisson, langsung tergiur.',
    say: 'Satu pengusaha, Ondre Pwason, langsung tergiur.',
    shots: (sc) => [{ t: 0, ...at(F(P7, 'bust')), zoom: 1.3 }, { t: sc.wt('tergiur') - 0.1, ...at(F(P7, 'face')), zoom: 1.75, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('tergiur');
      P().suite(ctx, { t: lt, floor: 1300 });
      const m = act(lt, [[0, { expr: 'smile', headScale: 1, squash: 1, armL: 0.3, armR: 0.3 }], [tg - 0.1, { expr: 'laugh', headScale: 1.3, squash: 1.1, armL: 2.4, armR: 2.4, jump: 40, _d: 0.12 }], [tg + 0.3, { jump: 0, squash: 0.95 }]]);
      const o = { ...P7, t: lt, ...m };
      char(ctx, o);
      dollarEyes(ctx, o, pop(lt, tg - 0.05, 0.2));
      const q = pop(lt, sc.wt('andr') - 0.05);
      if (q > 0) root.D.label(ctx, 'ANDRÉ POISSON', 540, F(P7, 'face')[1] - 240, { size: 64, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 8
  const W8 = { ...WIFE, x: 560, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'wife', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tapi istrinya curiga.',
    shots: (sc) => [{ t: 0, ...at(F(W8, 'bust')), zoom: 1.35 }, { t: sc.wt('curiga') - 0.1, ...at(F(W8, 'face')), zoom: 1.7 }],
    draw(ctx, lt, p, sc) {
      const tc = sc.wt('curiga');
      P().suite(ctx, { t: lt, floor: 1300 });
      char(ctx, { ...POISSON, x: 160, y: 1700, s: 0.85, t: lt, expr: lt > tc ? 'worried' : 'laugh', sweat: lt > tc ? 1 : 0 });
      const m = act(lt, [[0, { expr: 'neutral', look: 0, armL: -0.55, armR: -0.55, tilt: 0 }], [tc - 0.1, { expr: 'sneer', look: -1, tilt: 0.12, headScale: 1.15, _d: 0.14 }]]);
      char(ctx, { ...W8, t: lt, ...m, flip: true });
      if (lt > tc) T().emanata(ctx, 720, 1160, '?', { q: seg(lt, tc, tc + 0.25), t: lt, s: 0.7 });
    },
  });

  // ====================================================================== 9
  const L9 = { ...LUSTIG, hat: 'tophat', glasses: true, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'bribe', trans: { type: 'cut' },
    text: 'Jadi Lustig mengaku: dia pejabat korup… dan butuh *suap*.',
    say: 'Jadi Lustig mengaku: dia pejabat korup, dan butuh suap.',
    shots: (sc) => [{ t: 0, ...at(F(L9, 'bust')), zoom: 1.3 }, { t: sc.wt('suap') - 0.1, ...at(F(L9, 'bust')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('korup'), ts = sc.wt('suap');
      P().suite(ctx, { t: lt, floor: 1300 });
      const m = act(lt, [[0, { expr: 'worried', armR: 0.3, armL: 0.3, tilt: 0.1 }], [tk - 0.1, { expr: 'smirk', armR: 1.5, tilt: -0.1, lean: 0.06, _d: 0.14 }], [ts - 0.1, { expr: 'smug', armR: 1.7, headScale: 1.15, lean: 0.1 }]]);
      char(ctx, { ...L9, t: lt, ...m });
      const q = pop(lt, ts - 0.1, 0.2);
      if (q > 0) { P().cash(ctx, 730, 1360, 0.9 * q, -0.2); T().emanata(ctx, 760, 1180, '$', { q, t: lt, s: 0.6, color: '#3fae4a' }); }
    },
  });

  // ====================================================================== 10
  const P10 = { ...POISSON, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'twist', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Ternyata, justru itu yang bikin Poisson percaya.',
    say: 'Ternyata, justru itu yang bikin Pwason percaya.',
    shots: (sc) => [{ t: 0, ...at(F(P10, 'face')), zoom: 1.6 }, { t: sc.wt('percaya') - 0.1, ...at(F(P10, 'bust')), zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('percaya');
      if (lt > tp - 0.1) T().sunburst(ctx, 540, 1300, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' }); else P().suite(ctx, { t: lt, floor: 1300 });
      const m = act(lt, [[0, { expr: 'worried', headScale: 1.1, armL: 0.3, armR: 0.3, squash: 1 }], [tp - 0.1, { expr: 'laugh', headScale: 1.15, armL: 2.6, armR: 2.6, squash: 1.1, jump: 50, _d: 0.12 }], [tp + 0.35, { jump: 0, squash: 0.96 }]]);
      char(ctx, { ...P10, t: lt, ...m, shadow: lt < tp - 0.1 });
      if (lt > tp) T().emanata(ctx, 540, 1060, '!', { q: seg(lt, tp, tp + 0.25), t: lt, s: 0.8, color: '#ffffff' });
    },
  });

  // ====================================================================== 11
  const P11 = { ...POISSON, x: 540, y: 1880, s: 1.2 };
  S.scenes.push({
    id: 'logic', trans: { type: 'cut' },
    text: 'Pejabat yang minta suap? Pasti pejabat asli.',
    shots: () => [{ t: 0, x: 540, y: 1270, zoom: 1.05, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('asli');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const q1 = pop(lt, 0.05), q2 = pop(lt, ta - 0.1);
      if (q1 > 0) root.D.label(ctx, 'MINTA SUAP', 540, 930, { size: 90, color: '#1c1a20', scale: q1, alpha: clamp(q1) });
      if (q2 > 0) root.D.label(ctx, '= PASTI ASLI ✔', 540, 1060, { size: 80, color: '#2f8a3a', scale: q2, alpha: clamp(q2) });
      const nod = lt > ta ? Math.sin(lt * 12) * 0.12 : 0;
      char(ctx, { ...P11, t: lt, expr: lt > ta ? 'smug' : 'smirk', armR: 2.5, point: 1, tilt: nod, headScale: 1.1, shadow: false });
    },
  });

  // ====================================================================== 12
  const P12 = { ...POISSON, x: 300, y: 1760, s: 1.0 }, L12 = { ...LUSTIG, hat: 'tophat', glasses: true, x: 780, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'pay', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Poisson membayar suapnya, plus harga menaranya.',
    say: 'Pwason membayar suapnya, plus harga menaranya.',
    shots: (sc) => [{ t: 0, x: 540, y: F(P12, 'bust')[1], zoom: 1.15 }, { t: sc.wt('plus') - 0.1, x: 540, y: F(P12, 'bust')[1] - 30, zoom: 1.0, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('membayar'), tp = sc.wt('plus');
      P().suite(ctx, { t: lt, floor: 1300 });
      char(ctx, { ...P12, t: lt, expr: 'laugh', armR: 1.6, look: 1 });
      char(ctx, { ...L12, t: lt, expr: lt > tp ? 'laugh' : 'smug', laugh: lt > tp, armR: 1.4, look: 1 });
      // cash arcs from Poisson to Lustig: a few on "membayar", a flood on "plus"
      for (let k = 0; k < 10; k++) {
        const t0 = (k < 3 ? tb : tp) + (k % 5) * 0.13, q = seg(lt, t0, t0 + 0.55);
        if (q <= 0 || q >= 1) continue;
        const x = lerp(400, 700, q), y = 1300 - Math.sin(q * Math.PI) * 300;
        P().cash(ctx, x, y, 0.6, q * 6 + k);
      }
      if (lt > tp) { const pile = Math.min(1, (lt - tp) / 0.8); for (let k = 0; k < Math.floor(pile * 6); k++) P().cash(ctx, 830 + (k % 2) * 40, 1720 - k * 22, 0.6, (k % 2 - 0.5) * 0.2); }
    },
  });

  // ====================================================================== 13
  const L13 = { ...LUSTIG, x: 540, y: 1720, s: 1.05 };
  S.scenes.push({
    id: 'flee', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Lustig langsung kabur ke Wina, membawa koper penuh uang.',
    shots: (sc) => [{ t: 0, ...at(F(L13, 'body')), zoom: 1.35 }, { t: sc.wt('koper') - 0.1, ...at(F(L13, 'bust')), zoom: 1.5 }],
    draw(ctx, lt, p, sc) {
      const tw = sc.wt('wina');
      city(ctx, lt, { scroll: lt * 1500, eiffelX: 1300 });
      T().motion(ctx, 380, 1450, { t: lt, len: 300, h: 420, dir: -1, n: 7 });
      const b = Math.abs(Math.sin(lt * 10));
      char(ctx, { ...L13, t: lt * 1.6, walk: true, lean: 0.18, expr: 'laugh', armL: 2.4, armR: 1.0, jump: b * 30 });
      P().suitcase(ctx, L13.x + 150, L13.y - 170 - b * 30, 0.45, { open: 0 });
      const q = pop(lt, tw - 0.05);
      if (q > 0) root.D.label(ctx, 'WINA →', 560, F(L13, 'face')[1] - 250, { size: 90, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 14
  const P14 = { ...POISSON, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'shame', trans: { type: 'pull', dur: 0.3 },
    text: 'Dan Poisson terlalu malu untuk lapor polisi.',
    say: 'Dan Pwason terlalu malu untuk lapor polisi.',
    shots: (sc) => [{ t: 0, ...at(F(P14, 'bust')), zoom: 1.3 }, { t: sc.wt('malu') - 0.1, ...at(F(P14, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('malu');
      city(ctx, lt, { eiffelX: 900 });
      ctx.beginPath(); ctx.rect(200, 980, 260, 90); root.D.fs(ctx, '#1f3a6a', root.D.INK, 6); root.D.label(ctx, 'POLICE', 330, 1026, { size: 50, color: '#ffffff', stroke: false });
      const m = act(lt, [[0, { expr: 'worried', flush: 0, squash: 1, armL: 0.3, armR: 0.3, look: -1 }], [tm - 0.1, { expr: 'cry', flush: 1, squash: 0.88, armL: 2.5, armR: 2.5, look: 0.5, headScale: 1.15, _d: 0.25 }]]);
      char(ctx, { ...P14, t: lt, ...m, shake: lt > tm ? 0.3 : 0 });
    },
  });

  // ====================================================================== 15
  const L15 = { ...LUSTIG, x: 360, y: 1640, s: 1.0 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Jadi sebulan kemudian, Lustig kembali ke Paris… untuk menjualnya *lagi*.',
    say: 'Jadi sebulan kemudian, Lustig kembali ke Paris, untuk menjualnya lagi.',
    shots: (sc) => [{ t: 0, x: 520, y: 1100, zoom: 0.95 }, { t: sc.wt('lagi') - 0.12, x: 520, y: 1020, zoom: 1.15, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('lagi'), tk = sc.wt('kembali');
      city(ctx, lt, { eiffelX: 640, eiffelH: 900, sign: lt > tl - 0.12 ? 'DIJUAL LAGI!' : null });
      const walkIn = ease.outCubic(seg(lt, 0, tk + 0.4));
      const m = act(lt, [[0, { expr: 'smirk', armR: 0.3, look: 0.6 }], [tl - 0.12, { expr: 'smug', armR: 2.9, look: 0.2, squash: 1.08, headScale: 1.15, _d: 0.14 }]]);
      char(ctx, { ...L15, x: lerp(-200, L15.x, walkIn), t: lt, walk: walkIn < 0.98, ...m });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'eiffel', type: 'pop' },
    { scene: 'who', word: 'penipu', type: 'chime', gain: 0.5 },
    { scene: 'news', at: 0, type: 'brush', dur: 0.4, gain: 0.6 },
    { scene: 'news', word: 'rusak', type: 'boing', gain: 0.5 },
    { scene: 'fake', word: 'memalsukan', type: 'brush', dur: 1.0, gain: 0.5 },
    { scene: 'fake', word: 'pejabat', type: 'pop' },
    { scene: 'hotel', word: 'enam', type: 'pops', dur: 0.6, gain: 0.5 },
    { scene: 'secret', word: 'rahasia', type: 'thump' },
    { scene: 'pick', word: 'tergiur', type: 'chime', gain: 0.5 },
    { scene: 'wife', word: 'curiga', type: 'slideUp', gain: 0.5 },
    { scene: 'bribe', word: 'suap', type: 'pop' },
    { scene: 'twist', word: 'percaya', type: 'chime', gain: 0.6 },
    { scene: 'logic', word: 'asli', type: 'pop' },
    { scene: 'pay', word: 'plus', type: 'pops', dur: 0.8, gain: 0.5 },
    { scene: 'flee', at: 0, type: 'scamper', sceneDur: true, gain: 0.6 },
    { scene: 'shame', word: 'malu', type: 'slideDown', gain: 0.5 },
    { scene: 'punch', word: 'lagi', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', who: 'light', news: 'light', fake: 'light', hotel: 'light', secret: 'tense', pick: 'light', wife: 'tense', bribe: 'tense', twist: 'light', logic: 'light', pay: 'action', flee: 'action', shame: 'calm', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
