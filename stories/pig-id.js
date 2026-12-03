/* =========================================================================
 * stories/pig-id.js — "Perang Gara-gara Seekor Babi" (the Pig War, 1859)
 * Facts: the 1846 Oregon Treaty left the border around the San Juan Islands
 * unclear; Americans and British (Hudson's Bay Company) both lived on San
 * Juan Island. 15 June 1859: American farmer Lyman Cutlar shot a pig eating
 * his potatoes; it belonged to Charles Griffin (Irish, ran the HBC ranch).
 * Cutlar offered $10, Griffin wanted $100; British authorities threatened to
 * arrest Cutlar, settlers asked for US troops. Capt. George Pickett landed with
 * ~66 soldiers, Britain sent warships; eventually ~460 Americans (14 cannons)
 * faced ~5 warships with ~2,000 men. Rear Admiral Robert Baynes refused to
 * start a war "over a squabble about a pig". No shots were fired. Joint
 * military occupation for 12 years; 1872 arbitration by German Emperor
 * Wilhelm I gave the islands to the US. The pig was the only casualty.
 * The pig's death is off-screen/comic (a "DOR!" and a halo).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const SJ = () => root.D.sanjuan, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const pig = (ctx, o) => SJ().pig(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const PF = (o) => { const s = o.s || 1, d = o.flip ? -1 : 1; return [o.x + d * 20 * s, o.y - 110 * s]; }; // pig centre (pure: shots run before packs load)
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  const lbl = (ctx, txt, x, y, q, o = {}) => { if (q > 0) root.D.label(ctx, txt, x, y, { size: 64, color: '#ffffff', ...o, scale: q, alpha: clamp(q) }); };
  /** hand position of a D.char arm (side 1 = right/front) for props */
  const hand = (o, side, a) => { const s = o.s || 1, d = o.flip ? -1 : 1; return [o.x + d * s * side * (48 + Math.sin(a) * 128), o.y - (o.jump || 0) + s * (-225 + Math.cos(a) * 128)]; };

  const CUTLAR = { robe: '#7a5a3a', trim: '#3a2a1a', hat: 'farmer', mustache: true, seed: 101 };
  const GRIFFIN = { robe: '#3f6a4a', trim: '#d8b13a', hat: 'bowler', beard: true, seed: 102 };
  const OFFICIAL = { robe: '#b8262e', trim: '#f4f0e6', hat: 'tophat', mustache: true, seed: 103 };
  const PICKETT = { robe: '#2f3f6a', trim: '#c9a227', hat: 'kepi', beard: true, mustache: true, seed: 104 };
  const USSOL = (seed) => ({ robe: '#3a4a7a', trim: '#c9a227', hat: 'kepi', seed });
  const UKSOL = (seed) => ({ robe: '#b8262e', trim: '#f4f0e6', hat: 'redcoat', seed });
  const BAYNES = { robe: '#1f2f5a', trim: '#c9a227', hat: 'admiral', beard: true, wide: true, seed: 105 };
  const KAISER = { robe: '#1f2a3a', trim: '#c9a227', hat: 'pickel', beard: true, mustache: true, wide: true, seed: 106 };

  const S = {
    ...root.STYLE.base(),
    id: 'pig-id', lang: 'id', title: 'Perang Gara-gara Seekor Babi',
    packs: ['light', 'toon', 'sanjuan'], voMode: 'continuous', vo: root.VO && root.VO['pig-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '30,50,40', shade: '#d4e2d6' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1200;
  const island = (ctx, lt, o = {}) => SJ().island(ctx, { t: lt, ground: GY, ...o });
  const rifle = (ctx, o, a, aim = 0) => { // farmer's musket held in the right hand
    const [hx, hy] = hand(o, 1, a), d = o.flip ? -1 : 1, s = o.s || 1;
    ctx.save(); ctx.translate(hx, hy); ctx.scale(d * s, s); ctx.rotate(-aim);
    ctx.beginPath(); ctx.moveTo(-90, 10); ctx.lineTo(-20, 0); ctx.lineTo(-20, 20); ctx.lineTo(-100, 34); ctx.closePath(); root.D.fs(ctx, '#7a4a24', root.D.INK, 4);
    root.D.line(ctx, -20, 6, 250, -8, root.D.INK, 22); root.D.line(ctx, -20, 6, 250, -8, '#5a5f66', 11);
    ctx.restore();
  };

  // ====================================================================== 1
  const P1 = { x: 560, y: 1780, s: 1.0 };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1859, Amerika dan Inggris hampir perang… gara-gara seekor *babi*.',
    say: 'Tahun 1859, Amerika dan Inggris hampir perang, gara-gara seekor babi.',
    shots: (sc) => [{ t: 0, x: 540, y: 1420, zoom: 1.05 }, { t: sc.wt('babi') - 0.12, ...at(PF(P1)), zoom: 1.55, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('babi'), tw = sc.wt('perang');
      island(ctx, lt);
      const face = act(lt, [[0, { expr: 'angry', headScale: 1, eyeScale: 1 }], [tw - 0.1, { expr: 'angry', headScale: 1.1, _d: 0.12 }], [tb + 0.1, { expr: 'shock', eyeScale: 1.5, headScale: 1.2, _d: 0.12 }]]);
      char(ctx, { ...USSOL(111), x: 220, y: 1760, s: 1.0, t: lt, ...face, armR: 1.4, look: 1, lean: -0.05 });
      char(ctx, { ...UKSOL(112), x: 880, y: 1760, s: 1.0, t: lt, ...face, armR: 1.4, look: 1, flip: true, lean: -0.05 });
      if (lt > tw - 0.1 && lt < tb) T().burst(ctx, 540, 1180, 70, { scale: pop(lt, tw - 0.1, 0.2), text: '!!', size: 40 });
      const q = pop(lt, tb - 0.15, 0.25);
      if (q > 0) pig(ctx, { ...P1, s: P1.s * q, t: lt, expr: lt > tb + 0.2 ? 'smug' : 'happy', chew: true, food: false });
    },
  });

  // ====================================================================== 2
  S.scenes.push({
    id: 'island', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Perbatasan Pulau San Juan tak jelas, warga dua negara tinggal di sana.',
    shots: (sc) => [{ t: 0, x: 560, y: 960, zoom: 0.95 }, { t: sc.wt('jelas') - 0.1, x: 570, y: 880, zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jelas'), tw = sc.wt('warga');
      SJ().map(ctx, { t: lt, hl: lt > tw, usLine: 0.4 + 0.6 * seg(lt, 0, 0.4), ukLine: 0.4 + 0.6 * seg(lt, 0.2, 0.6), question: pop(lt, tj - 0.1) });
      if (lt > tw - 0.1) { // tiny residents on the island
        char(ctx, { ...CUTLAR, x: 515, y: 1000, s: 0.36 * pop(lt, tw - 0.1), t: lt, expr: 'smile' });
        char(ctx, { ...GRIFFIN, x: 625, y: 1000, s: 0.36 * pop(lt, tw), t: lt, expr: 'smile', flip: true });
      }
      lbl(ctx, 'AS?  INGGRIS?', 570, 500, pop(lt, tj), { size: 58, color: '#1c1a20', stroke: false });
    },
  });

  // ====================================================================== 3
  const C3 = { ...CUTLAR, x: 300, y: 1760, s: 1.05 }, P3 = { x: 700, y: 1600, s: 0.85, flip: true };
  S.scenes.push({
    id: 'potato', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Suatu hari, petani Amerika memergoki seekor babi memakan kentangnya.',
    shots: (sc) => [{ t: 0, ...at(F(C3, 'bust')), zoom: 1.35 }, { t: sc.wt('babi') - 0.1, ...at(PF(P3)), zoom: 1.5 }, { t: sc.wt('kentangnya') - 0.1, x: 500, y: 1450, zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('memergoki'), tk = sc.wt('kentangnya');
      island(ctx, lt);
      SJ().garden(ctx, { t: lt, y: 1420, eaten: seg(lt, 0, sc.dur || 4) * 0.5 });
      pig(ctx, { ...P3, t: lt, expr: 'munch', chew: true });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, look: 0.4, headScale: 1 }], [tm - 0.1, { expr: 'shock', eyeScale: 1.5, headScale: 1.2, jump: 30, _d: 0.12 }], [tk - 0.1, { expr: 'angry', jump: 0, armR: 2.4, armL: 2.4, headScale: 1.15 }]]);
      char(ctx, { ...C3, t: lt, ...m, fume: lt > tk ? 1 : 0, flush: lt > tk ? 0.5 : 0, look: 1 });
      lbl(ctx, 'LYMAN CUTLAR', C3.x + 40, F(C3, 'face')[1] - 250, pop(lt, 0.15), { size: 54 });
    },
  });

  // ====================================================================== 4
  const C4 = { ...CUTLAR, x: 320, y: 1760, s: 1.0 }, P4 = { x: 800, y: 1700, s: 0.8, flip: true };
  S.scenes.push({
    id: 'shot', trans: { type: 'cut' },
    text: 'Dia menembaknya.',
    shots: () => [{ t: 0, x: 560, y: 1420, zoom: 1.05, shake: 0.2 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menembaknya'), fire = tm + 0.25;
      island(ctx, lt);
      SJ().garden(ctx, { t: lt, y: 1500, rows: 3, eaten: 0.5 });
      const aim = clamp((lt - 0.05) / 0.25);
      char(ctx, { ...C4, t: lt, expr: lt > fire ? 'shock' : 'determined', armR: 1.55, armL: 1.3, look: 1, lean: lt > fire && lt < fire + 0.3 ? -0.1 : 0 });
      rifle(ctx, C4, 1.55, 0.04 * aim);
      if (lt < fire) pig(ctx, { ...P4, t: lt, expr: lt > tm - 0.2 ? 'shock' : 'munch', chew: lt < tm - 0.2 });
      else {
        T().burst(ctx, 640, 1440, 110, { scale: pop(lt, fire, 0.15), text: 'DOR!', size: 54, alpha: clamp(1 - (lt - fire - 0.4) * 2) });
        pig(ctx, { ...P4, t: lt, expr: 'angel', ghost: ease.outCubic(seg(lt, fire + 0.1, fire + 0.6)), shadow: false });
      }
    },
  });

  // ====================================================================== 5
  const G5 = { ...GRIFFIN, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'owner', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Pemiliknya orang perusahaan Inggris.',
    shots: (sc) => [{ t: 0, ...at(F(G5, 'bust')), zoom: 1.3 }, { t: sc.wt('inggris') - 0.1, ...at(F(G5, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const ti = sc.wt('inggris');
      island(ctx, lt);
      pig(ctx, { x: 730, y: 1520, s: 0.42, t: lt, expr: 'angel', ghost: 1, shadow: false });
      const m = act(lt, [[0, { expr: 'worried', armL: 0.3, armR: 0.3, headScale: 1 }], [ti - 0.1, { expr: 'scream', jaw: 1.8, armL: 2.7, armR: 2.7, headScale: 1.25, eyeScale: 1.4, _d: 0.12 }]]);
      char(ctx, { ...G5, t: lt, ...m, fume: lt > ti ? 1 : 0, flush: lt > ti ? 0.7 : 0, shake: lt > ti ? 0.5 : 0 });
      lbl(ctx, 'CHARLES GRIFFIN', 540, F(G5, 'face')[1] - 250, pop(lt, 0.1), { size: 56 });
      lbl(ctx, 'PERUSAHAAN INGGRIS', 540, F(G5, 'face')[1] - 175, pop(lt, ti - 0.05), { size: 40, color: '#ffd23f' });
    },
  });

  // ====================================================================== 6
  const C6 = { ...CUTLAR, x: 300, y: 1760, s: 1.0 }, G6 = { ...GRIFFIN, x: 790, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'price', trans: { type: 'cut' },
    text: 'Petani itu menawarkan ganti rugi sepuluh dolar. Si pemilik minta seratus.',
    say: 'Petani itu menawar ganti rugi sepuluh dolar. Si pemilik minta seratus.', // = the VO's hashed text; the take says "menawarkan"
    shots: (sc) => [{ t: 0, ...at(F(C6, 'bust')), zoom: 1.35 }, { t: sc.wt('seratus') - 0.1, x: 560, y: F(C6, 'bust')[1], zoom: 1.05, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('sepuluh'), tr = sc.wt('seratus');
      island(ctx, lt);
      char(ctx, { ...C6, t: lt, expr: lt > tr ? 'shock' : 'smile', armR: lt > ts - 0.1 ? 1.5 : 0.3, look: 1, eyeScale: lt > tr ? 1.5 : 1 });
      if (lt > ts - 0.1) { const [hx, hy] = hand(C6, 1, 1.5); root.D.ell(ctx, hx + 20, hy, 26, 26); root.D.fs(ctx, '#f2c94c', root.D.INK, 4); }
      lbl(ctx, '$10', C6.x + 30, F(C6, 'face')[1] - 220, pop(lt, ts - 0.05), { size: 80, color: '#3fae4a' });
      const m = act(lt, [[0, { expr: 'angry', armL: 0.3, armR: 0.3, headScale: 1, jaw: 1 }], [tr - 0.1, { expr: 'scream', armR: 2.6, armL: 2.6, headScale: 1.3, jaw: 2, jump: 40, _d: 0.12 }], [tr + 0.35, { jump: 0 }]]);
      char(ctx, { ...G6, t: lt, ...m });
      lbl(ctx, '$100!', G6.x - 20, F(G6, 'face')[1] - 240, pop(lt, tr - 0.05), { size: 110, color: '#d8333a' });
    },
  });

  // ====================================================================== 7
  const O7 = { ...OFFICIAL, x: 300, y: 1760, s: 1.0 }, C7 = { ...CUTLAR, x: 790, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'arrest', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Inggris mengancam menangkapnya. Amerika memanggil tentara.',
    shots: (sc) => [{ t: 0, ...at(F(O7, 'bust')), zoom: 1.3 }, { t: sc.wt('amerika') - 0.1, ...at(F(C7, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menangkapnya'), ta = sc.wt('amerika'), tt = sc.wt('tentara');
      island(ctx, lt);
      if (lt > tt - 0.1) SJ().flag(ctx, 990, 1640, pop(lt, tt - 0.1), 'us', lt);
      const [hx, hy] = hand(O7, -1, 2.3);
      ctx.save(); ctx.translate(hx - 30, hy - 60); ctx.rotate(-0.1); ctx.beginPath(); ctx.rect(-70, -90, 140, 180); root.D.fs(ctx, '#f4ead2', root.D.INK, 4);
      root.D.label(ctx, 'TANGKAP!', 0, -50, { size: 26, color: '#b3262e', stroke: false }); for (let k = 0; k < 4; k++) root.D.line(ctx, -50, -10 + k * 22, 50, -10 + k * 22, 'rgba(60,40,20,.4)', 5); ctx.restore();
      char(ctx, { ...O7, t: lt, expr: lt > tm - 0.1 ? 'angry' : 'sneer', armR: 1.7, armL: 2.3, point: 1, look: 1, headScale: 1.1 });
      const m = act(lt, [[0, { expr: 'worried', armR: 0.3, armL: 0.3 }], [tm - 0.1, { expr: 'panic', eyeScale: 1.4, sweat: 1, _d: 0.12 }], [tt - 0.1, { expr: 'smug', armR: 2.6, eyeScale: 1, sweat: 0, squash: 1.06 }]]);
      char(ctx, { ...C7, t: lt, ...m });
    },
  });

  // ====================================================================== 8
  const PK = { ...PICKETT, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'pickett', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Kapten Pickett datang dengan sekitar enam puluh enam prajurit.',
    say: 'Kapten Pikett datang dengan sekitar enam puluh enam prajurit.',
    shots: (sc) => [{ t: 0, ...at(F(PK, 'bust')), zoom: 1.3 }, { t: sc.wt('prajurit') - 0.1, x: 540, y: F(PK, 'bust')[1] - 40, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('datang'), tp = sc.wt('prajurit');
      island(ctx, lt);
      SJ().tent(ctx, 160, 1260, 0.9); SJ().tent(ctx, 920, 1260, 0.9);
      for (let k = 0; k < 6; k++) { const q = pop(lt, tp - 0.15 + k * 0.06); if (q > 0) char(ctx, { ...USSOL(120 + k), x: 110 + k * 172, y: 1560 + (k % 2) * 30, s: 0.7 * q, t: lt, expr: 'determined', armR: 2.75 }); }
      const arrive = ease.outCubic(seg(lt, 0, td + 0.2));
      const m = act(lt, [[0, { expr: 'determined', lean: -0.05, squash: 1 }], [td + 0.2, { lean: -0.18, squash: 0.92, _d: 0.1 }], [td + 0.4, { lean: 0, squash: 1.06, armR: 2.75, expr: 'smirk', headScale: 1.1 }]]);
      char(ctx, { ...PK, x: lerp(-200, PK.x, arrive), t: lt, walk: arrive < 0.98, ...m });
      if (lt < tp - 0.1) lbl(ctx, 'KAPTEN PICKETT', 540, F(PK, 'face')[1] - 250, pop(lt, td), { size: 54 });
      lbl(ctx, '± 66', 540, 1060, pop(lt, tp), { size: 110, color: '#ffd23f' });
    },
  });

  // ====================================================================== 9
  S.scenes.push({
    id: 'ships', trans: { type: 'cut' },
    text: 'Inggris membalas dengan kapal perang.',
    shots: (sc) => [{ t: 0, x: 540, y: 1050, zoom: 1.0 }, { t: sc.wt('kapal') - 0.1, x: 560, y: 1000, zoom: 1.15, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kapal');
      island(ctx, lt, { ground: 1700, sunX: 200 });
      const q = ease.outBack(seg(lt, 0, tk + 0.1));
      SJ().ship(ctx, lerp(1500, 560, q), 1420, 1.15, { t: lt, flip: false });
      char(ctx, { ...UKSOL(130), x: lerp(1500, 560, q) + 120, y: 1340, s: 0.5, t: lt, expr: lt > tk ? 'smug' : 'determined', armR: 2.75, shadow: false });
    },
  });

  // ====================================================================== 10
  S.scenes.push({
    id: 'standoff', trans: { type: 'pull', dur: 0.3 },
    text: 'Akhirnya, sekitar empat ratus enam puluh tentara Amerika menghadapi dua ribu pasukan Inggris.',
    shots: (sc) => [{ t: 0, x: 540, y: 1500, zoom: 1.1 }, { t: sc.wt('dua') - 0.1, x: 560, y: 980, zoom: 1.05 }, { t: sc.wt('inggris') + 0.2, x: 540, y: 1180, zoom: 0.8 }],
    draw(ctx, lt, p, sc) {
      const te = sc.wt('empat'), td = sc.wt('dua');
      island(ctx, lt, { ground: 1300 });
      for (const [k, sx] of [[0, 380], [1, 760], [2, 1140]]) SJ().ship(ctx, sx - 200, 1130, 0.5, { t: lt + k, flip: false, smoke: k === 1 });
      for (let k = 0; k < 9; k++) char(ctx, { ...USSOL(140 + k), x: 80 + k * 115, y: 1620 + (k % 2) * 50, s: 0.62, t: lt + k * 0.2, expr: 'determined', armR: 1.4 });
      SJ().cannon(ctx, 260, 1820, 0.9, { t: lt }); SJ().cannon(ctx, 800, 1820, 0.9, { t: lt });
      lbl(ctx, '± 460', 540, 1360, pop(lt, te), { size: 100, color: '#9fd0ff' });
      lbl(ctx, '± 2.000', 560, 760, pop(lt, td), { size: 100, color: '#ff8a8a' });
      pig(ctx, { x: 560, y: 1000, s: 0.4, t: lt, expr: 'angel', ghost: 1, shadow: false });
    },
  });

  // ====================================================================== 11
  const B11 = { ...BAYNES, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'admiral', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tapi Laksamana Baynes menolak memulai perang… demi seekor *babi*.',
    say: 'Tapi Laksamana Beins menolak memulai perang, demi seekor babi.',
    shots: (sc) => [{ t: 0, ...at(F(B11, 'bust')), zoom: 1.3 }, { t: sc.wt('babi') - 0.1, ...at(F(B11, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menolak'), tb = sc.wt('babi');
      island(ctx, lt, { ground: 1700 });
      SJ().ship(ctx, 900, 1600, 0.55, { t: lt });
      const shake = lt > tm && lt < tb ? Math.sin(lt * 14) * 0.18 : 0;
      const m = act(lt, [[0, { expr: 'calm', armL: -0.55, armR: -0.55, headScale: 1.1 }], [tm - 0.1, { expr: 'determined', _d: 0.14 }], [tb - 0.1, { expr: 'sneer', look: 1, headScale: 1.2, tilt: 0.1 }]]);
      char(ctx, { ...B11, t: lt, ...m, tilt: (m.tilt || 0) + shake });
      lbl(ctx, 'LAKSAMANA BAYNES', 540, F(B11, 'face')[1] - 260, pop(lt, 0.1), { size: 52 });
      if (lt > tb - 0.1) { pig(ctx, { x: 740, y: 1450, s: 0.4, t: lt, expr: 'happy', ghost: 1, shadow: false }); T().emanata(ctx, 820, 1250, '?', { q: seg(lt, tb, tb + 0.25), t: lt, s: 0.5 }); }
    },
  });

  // ====================================================================== 12
  const U12 = { ...USSOL(150), x: 360, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'nofire', trans: { type: 'cut' },
    text: 'Tak satu tembakan pun meletus.',
    shots: () => [{ t: 0, x: 540, y: 1430, zoom: 1.15, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('meletus');
      island(ctx, lt);
      SJ().cannon(ctx, 720, 1780, 1.1, { t: lt });
      char(ctx, { ...U12, t: lt, expr: 'sleepy', tilt: 0.25, armL: 0.1, armR: 0.1, squash: 0.95 });
      T().emanata(ctx, 470, 1260, 'Zzz', { q: 1, t: lt, s: 0.45, color: '#ffffff' });
      lbl(ctx, '0 TEMBAKAN', 560, 1100, pop(lt, tm - 0.1), { size: 90, color: '#ffd23f' });
    },
  });

  // ====================================================================== 13
  const U13 = { ...USSOL(151), x: 330, y: 1760, s: 1.0 }, K13 = { ...UKSOL(152), x: 760, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'joint', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Kedua pasukan malah tinggal bareng di pulau itu, selama dua belas tahun.',
    shots: (sc) => [{ t: 0, x: 545, y: F(U13, 'bust')[1], zoom: 1.2 }, { t: sc.wt('dua') - 0.1, x: 545, y: F(U13, 'bust')[1] - 60, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dua');
      const yr = lt > td ? Math.min(12, 1 + Math.floor((lt - td) * 9)) : 1;
      const night = lt > td && Math.floor((lt - td) * 9) % 2 === 1;
      island(ctx, lt, night ? { sky: ['#1b2346', '#3a3f6a', '#5a5a7a'], sun: false } : {});
      if (night) { ctx.fillStyle = 'rgba(20,25,70,.35)'; ctx.fillRect(-400, -400, 1880, 2700); }
      SJ().flag(ctx, 180, 1500, 0.8, 'us', lt); SJ().flag(ctx, 900, 1500, 0.8, 'uk', lt);
      // shared picnic
      root.D.ell(ctx, 545, 1700, 230, 46); root.D.fs(ctx, '#d8433a', root.D.INK, 5);
      for (let k = 0; k < 5; k++) root.D.line(ctx, 330 + k * 100, 1670, 360 + k * 100, 1730, 'rgba(255,255,255,.6)', 8);
      char(ctx, { ...U13, t: lt, expr: 'laugh', laugh: true, armR: 1.4, look: 1 });
      char(ctx, { ...K13, t: lt, expr: 'laugh', laugh: true, armR: 1.4, look: 1 });
      lbl(ctx, `TAHUN ${yr}`, 545, 1020, pop(lt, td - 0.05), { size: 84, color: '#ffd23f' });
    },
  });

  // ====================================================================== 14
  const K14 = { ...KAISER, x: 540, y: 1640, s: 1.1 };
  S.scenes.push({
    id: 'kaiser', trans: { type: 'pull', dur: 0.3 },
    text: 'Sampai Kaisar Jerman memutuskan: pulaunya milik Amerika.',
    shots: (sc) => [{ t: 0, ...at(F(K14, 'bust')), zoom: 1.25 }, { t: sc.wt('amerika') - 0.1, x: 540, y: F(K14, 'bust')[1] + 20, zoom: 1.05, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kaisar'), ta = sc.wt('amerika');
      ctx.fillStyle = '#5a2a3a'; ctx.fillRect(-400, -400, 1880, 2700);
      for (let x = -400; x < 1500; x += 120) root.D.line(ctx, x, -400, x, 2300, 'rgba(255,220,150,.08)', 30);
      const stamp = lt > ta - 0.1 ? 1 : 0;
      char(ctx, { ...K14, t: lt, expr: stamp ? 'smile' : 'calm', armR: stamp ? 0.9 + Math.max(0, 1 - (lt - ta) * 4) * 1.4 : 2.2, headScale: 1.1 });
      SJ().desk(ctx, 540, 1700, 1.05, { seal: pop(lt, ta - 0.05, 0.2) });
      if (stamp) SJ().flag(ctx, 800, 1620, pop(lt, ta, 0.3) * 0.9, 'us', lt);
      lbl(ctx, 'KAISAR WILHELM I · 1872', 540, F(K14, 'face')[1] - 260, pop(lt, tk), { size: 46 });
    },
  });

  // ====================================================================== 15
  const P15 = { x: 520, y: 1520, s: 1.3 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Satu-satunya korban perang itu adalah si *babi*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1180, zoom: 1.0 }, { t: sc.wt('babi') - 0.12, ...at(PF({ ...P15, y: P15.y - 90 })), zoom: 1.35, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('babi'), tk = sc.wt('korban');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#ffe39a', c2: '#ffd36a', spin: 0.15 });
      pig(ctx, { ...P15, t: lt, expr: lt > tb - 0.1 ? 'happy' : 'angel', ghost: 1, shadow: false });
      lbl(ctx, 'KORBAN: 1', 540, 820, pop(lt, tk - 0.05), { size: 96, color: '#d8333a' });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'perang', type: 'thump', gain: 0.7 },
    { scene: 'hook', word: 'babi', type: 'boing', gain: 0.6 },
    { scene: 'island', word: 'jelas', type: 'pop' },
    { scene: 'potato', word: 'memergoki', type: 'slideUp', gain: 0.5 },
    { scene: 'shot', word: 'menembaknya', offset: 0.25, type: 'bang', gain: 0.6 },
    { scene: 'shot', word: 'menembaknya', offset: 0.45, type: 'chime', gain: 0.5 },
    { scene: 'owner', word: 'inggris', type: 'screech', dur: 0.4, gain: 0.3 },
    { scene: 'price', word: 'sepuluh', type: 'pop' },
    { scene: 'price', word: 'seratus', type: 'boing', gain: 0.6 },
    { scene: 'arrest', word: 'tentara', type: 'pop' },
    { scene: 'pickett', at: 0.05, type: 'steps', dur: 1.2, gain: 0.6 },
    { scene: 'pickett', word: 'prajurit', type: 'pops', dur: 0.5, gain: 0.5 },
    { scene: 'ships', word: 'kapal', type: 'boom', gain: 0.4 },
    { scene: 'standoff', word: 'dua', type: 'thump', gain: 0.7 },
    { scene: 'admiral', word: 'babi', type: 'slideDown', gain: 0.5 },
    { scene: 'nofire', word: 'meletus', type: 'pop', gain: 0.6 },
    { scene: 'joint', word: 'dua', type: 'tick', gain: 0.5 },
    { scene: 'kaiser', word: 'amerika', type: 'thump' },
    { scene: 'punch', word: 'babi', type: 'chime', gain: 0.6 },
  ];
  S.music.mood = { hook: 'tense', island: 'light', potato: 'light', shot: 'silent', owner: 'tense', price: 'light', arrest: 'tense', pickett: 'action', ships: 'action', standoff: 'tense', admiral: 'calm', nofire: 'calm', joint: 'light', kaiser: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
