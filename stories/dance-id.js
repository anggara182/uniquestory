/* =========================================================================
 * stories/dance-id.js — "Wabah Menari 1518" (character-driven, centred framing)
 * Facts (Strasbourg, July–Sept 1518; see J. Waller, "A Time to Dance, a Time
 * to Die"): a woman (Frau Troffea) began dancing in the street and kept going
 * for days; within a week dozens joined, later accounts speak of hundreds.
 * The council consulted physicians, who called it a natural illness of "hot
 * blood" and prescribed more dancing: guild halls were opened, a wooden stage
 * built, musicians hired, and strong men paid to hold dancers upright. It got
 * worse. The council then banned public music and dancing and sent the
 * dancers to the shrine of St Vitus near Saverne; the outbreak faded.
 * Historians suspect mass psychogenic illness after famine, disease and
 * hardship. (Death counts are disputed, so none are claimed.)
 *
 * Framing rule (from the emu review): every shot is aimed at the main subject's
 * centre: shots use D.focus(opts) / explicit subject centres, verified with
 * `render.mjs --guides`. Music: pre-made track (music/library.json).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const M = () => root.D.medieval, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part); // [x, y] subject centre
  const at = (p) => ({ x: p[0], y: p[1] });
  const bump = (t, t0, d) => Math.sin(Math.PI * seg(t, t0, t0 + d));

  const TROF = { robe: '#b8452f', trim: '#f2c94c', hat: 'coif', seed: 41 };
  const HUSB = { robe: '#6e5a3a', trim: '#3a2a1a', hat: 'hood', beard: true, seed: 42 };
  const DOC = { robe: '#2a2230', trim: '#8e2230', hat: 'redcap', beard: true, glasses: true, seed: 51 };
  const DOC2 = { robe: '#3a2a4a', trim: '#c9a227', hat: 'beret', mustache: true, seed: 52 };
  const COUNCIL = { robe: '#7a2a2a', trim: '#d8b13a', hat: 'beret', wide: true, seed: 53 };
  const DRUM = { robe: '#3f7fc4', trim: '#f2e6c8', hat: 'hood', seed: 55 };
  const PIPER = { robe: '#d8a13a', trim: '#6e4a2a', hat: 'beret', seed: 56 };
  const STRONG = { robe: '#5a4a3a', trim: '#3a2a1a', wide: true, mustache: true, seed: 61 };
  const LOOKS = [
    { robe: '#5d7fa6', trim: '#e8c547', hat: 'coif' }, { robe: '#6e8a4a', trim: '#3a2a1a', hat: 'hood' }, { robe: '#a65d8f', trim: '#f2e6c8', hat: 'coif' },
    { robe: '#8a6a3a', trim: '#e8c547', hat: 'worker' }, { robe: '#c9733a', trim: '#3a2a1a', hat: 'beret' }, { robe: '#4a6a8a', trim: '#f2c94c', hat: 'hood', beard: true },
    { robe: '#b84a4a', trim: '#3a2a1a', hat: 'coif' }, { robe: '#5a7a6a', trim: '#e8c547', hat: 'worker', mustache: true },
  ];

  const S = {
    ...root.STYLE.base(),
    id: 'dance-id', lang: 'id', title: 'Wabah Menari 1518',
    packs: ['light', 'toon', 'medieval'], voMode: 'continuous', vo: root.VO && root.VO['dance-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '60,35,40', shade: '#e8cfc0' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  // pre-made music: Mixkit "Games Worldbeat" (medieval / humorous flute), Mixkit Stock Music Free License
  S.music = { ...S.music, file: 'music/mixkit/466.mp3', start: 0, level: 0.55, duck: 0.5 };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250; // street ground line
  const street = (ctx, lt, o = {}) => M().street(ctx, { t: lt, ground: GY, ...o });
  /** a crowd of dancers; positions are deterministic; returns nothing */
  const crowd = (ctx, lt, list, e = 1) => {
    [...list].sort((a, b) => a.y - b.y).forEach((d) => {
      const q = d.t0 === undefined ? 1 : ease.outBack(seg(lt, d.t0, d.t0 + 0.25));
      if (q <= 0) return;
      const look = LOOKS[d.i % LOOKS.length];
      char(ctx, { ...look, seed: 70 + d.i, x: d.x, y: d.y, s: d.s * q, t: lt, expr: d.expr || ['smile', 'panic', 'laugh', 'worried'][d.i % 4], eyeScale: 1.2, ...T().dance(lt, d.i, e * (d.e || 1)) });
      if (d.t0 !== undefined && lt - d.t0 < 0.5) T().dust(ctx, d.x, d.y, (lt - d.t0) / 0.5, { s: d.s * 0.8 });
    });
  };
  const grid = (n, x0, x1, y0, y1, s0, s1, seed = 0) => Array.from({ length: n }, (_, i) => {
    const r1 = root.ENG.rnd(i * 2.3 + seed), r2 = root.ENG.rnd(i * 5.9 + seed + 1), y = lerp(y0, y1, r2);
    return { i: i + seed, x: lerp(x0, x1, r1), y, s: lerp(s0, s1, (y - y0) / Math.max(1, y1 - y0)) };
  });

  // ====================================================================== 1
  const T1 = { ...TROF, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1518, seorang wanita di Strasbourg mulai menari di jalan… dan *tidak bisa berhenti*.',
    say: 'Tahun 1518, seorang wanita di Strasburg mulai menari di jalan, dan tidak bisa berhenti.',
    shots: (sc) => [{ t: 0, ...at(F(T1, 'body')), zoom: 1.45 }, { t: sc.wt('tidak') - 0.1, ...at(F(T1, 'face')), zoom: 1.85, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menari'), tt = sc.wt('tidak');
      street(ctx, lt);
      const e = lt < tm - 0.1 ? 0 : clamp((lt - tm + 0.1) * 2) * (lt > tt ? 1.3 : 0.8);
      const d = T().dance(lt, 0, e, 'jig');
      const f = act(lt, [[0, { expr: 'smile', eyeScale: 1, headScale: 1 }], [tm - 0.1, { expr: 'laugh' }], [tt - 0.05, { expr: 'panic', eyeScale: 1.5, headScale: 1.25, _d: 0.12 }]]);
      char(ctx, { ...T1, t: lt, ...(e > 0 ? d : { armL: 0.2, armR: 0.2 }), ...f, sweat: lt > tt ? 1 : 0 });
      if (lt > tt + 0.1) T().emanata(ctx, 700, T1.y - 560, '!?', { q: seg(lt, tt + 0.1, tt + 0.35), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 2
  const T2 = { ...TROF, x: 600, y: 1700, s: 1.0 };
  S.scenes.push({
    id: 'days', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Berjam-jam. Lalu berhari-hari.',
    shots: () => [{ t: 0, x: 520, y: F(T2, 'body')[1] - 90, zoom: 1.3, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('berharihari');
      const cyc = lt > tb ? (lt - tb) * 3.2 : 0, night = lt > tb ? (Math.sin(cyc * Math.PI * 2 - Math.PI / 2) + 1) / 2 : 0;
      street(ctx, lt, { sky: night > 0.5 ? ['#1b2346', '#3a3f6a', '#6a5a7a'] : undefined, sun: night < 0.5, warm: night > 0.5 });
      if (night > 0.02) { ctx.fillStyle = `rgba(20,25,70,${night * 0.45})`; ctx.fillRect(-400, -400, 1880, 2700); }
      const tired = lt > tb ? 'dizzy' : 'worried';
      char(ctx, { ...T2, t: lt, ...T().dance(lt, 0, 1.1, 'flail'), expr: tired, sweat: 1, eyeScale: 1.2 });
      const day = lt < tb ? null : Math.min(6, 1 + Math.floor(cyc));
      M().calendar(ctx, 330, 1000, 0.7, day ? { head: 'HARI', text: day, flip: (cyc % 1) * 0.9 } : { head: 'JAM', text: Math.min(12, 1 + Math.floor(lt * 4)), size: 150 });
    },
  });

  // ====================================================================== 3
  const H3 = { ...HUSB, x: 540, y: 1800, s: 1.15 };
  S.scenes.push({
    id: 'husband', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Suaminya cuma bisa melongo.',
    shots: (sc) => [{ t: 0, ...at(F(H3, 'bust')), zoom: 1.25 }, { t: sc.wt('melongo') - 0.1, ...at(F(H3, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('melongo');
      street(ctx, lt, { scroll: 300 });
      char(ctx, { ...TROF, x: 980, y: 1500, s: 0.75, t: lt, ...T().dance(lt, 0, 1.2, 'jig'), expr: 'panic' });
      const h = act(lt, [[0, { expr: 'worried', jaw: 1, headScale: 1, eyeScale: 1, squash: 1 }], [tm - 0.08, { expr: 'shock', jaw: 2.4, headScale: 1.3, eyeScale: 1.6, squash: 1.08, _d: 0.12 }]]);
      char(ctx, { ...H3, t: lt, armL: 0.1, armR: 0.1, look: 1, ...h });
    },
  });

  // ====================================================================== 4
  const G4 = grid(9, 160, 920, 1520, 1820, 0.62, 0.8, 3);
  S.scenes.push({
    id: 'spread', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Seminggu kemudian, puluhan orang ikut menari.',
    shots: (sc) => [{ t: 0, ...at(F({ x: 540, y: 1700, s: 0.85 }, 'body')), zoom: 1.5 }, { t: sc.wt('puluhan') - 0.1, x: 540, y: 1480, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('puluhan');
      street(ctx, lt, { bunting: true });
      crowd(ctx, lt, [{ i: 0, x: 540, y: 1700, s: 0.85, expr: 'panic' }, ...G4.map((d, k) => ({ ...d, t0: tp - 0.3 + k * 0.12 }))]);
    },
  });

  // ====================================================================== 5
  const G5 = [...grid(14, -60, 1140, 1300, 1420, 0.36, 0.44, 11), ...grid(12, -40, 1120, 1450, 1620, 0.48, 0.6, 31), ...grid(9, 20, 1060, 1660, 1880, 0.66, 0.82, 51)];
  S.scenes.push({
    id: 'month', trans: { type: 'pull', dur: 0.3 },
    text: 'Sebulan kemudian, konon sampai ratusan.',
    shots: (sc) => [{ t: 0, x: 540, y: 1500, zoom: 1.2 }, { t: sc.wt('ratusan') - 0.1, x: 540, y: 1450, zoom: 0.92, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('ratusan');
      street(ctx, lt, { bunting: true });
      crowd(ctx, lt, G5, 1.15);
      const a = ease.outBack(seg(lt, tr - 0.05, tr + 0.25));
      if (a > 0) root.D.label(ctx, 'RATUSAN?!', 540, 1000, { size: 110, color: '#ffd23f', scale: a, alpha: clamp(a) });
    },
  });

  // ====================================================================== 6
  const C6 = { ...COUNCIL, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'council', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dewan kota panik, lalu memanggil para dokter.',
    shots: (sc) => [{ t: 0, ...at(F(C6, 'bust')), zoom: 1.3 }, { t: sc.wt('dokter') - 0.1, x: 540, y: F(C6, 'bust')[1], zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('panik'), td = sc.wt('dokter');
      M().hall(ctx, { t: lt, floor: 1300 });
      const c = act(lt, [[0, { expr: 'worried', armL: 0.3, armR: 0.3, headScale: 1, eyeScale: 1, jaw: 1 }], [tp - 0.08, { expr: 'scream', armL: 2.8, armR: 2.8, headScale: 1.3, eyeScale: 1.5, jaw: 2, _d: 0.12 }], [td - 0.1, { expr: 'smile', armL: 1.8, armR: 1.8, headScale: 1.1, jaw: 1 }]]);
      char(ctx, { ...C6, t: lt, ...c, shake: lt > tp && lt < td ? 0.8 : 0, jump: lt > tp && lt < td ? Math.abs(Math.sin(lt * 9)) * 40 : 0 });
      for (const [o, side] of [[DOC, -1], [DOC2, 1]]) {
        const q = ease.outBack(seg(lt, td - 0.1, td + 0.25));
        if (q > 0) char(ctx, { ...o, x: 540 + side * lerp(700, 330, q), y: 1720, s: 0.95, t: lt, expr: 'smug', look: -side, armR: 1.2, point: 1, flip: side > 0 });
      }
    },
  });

  // ====================================================================== 7
  const D7 = { ...DOC, x: 360, y: 1760, s: 1.1 }, P7 = { ...LOOKS[4], seed: 77, x: 980, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'diagnosis', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Kata dokter: ini penyakit alami… darahnya terlalu panas.',
    shots: (sc) => [{ t: 0, ...at(F(D7, 'bust')), zoom: 1.3 }, { t: sc.wt('darahnya') - 0.1, ...at(F(P7, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('darahnya'), tp = sc.wt('panas');
      M().hall(ctx, { t: lt, floor: 1300 });
      char(ctx, { ...D7, t: lt, expr: 'smug', armR: 2.5, point: 1, look: 0.5, tilt: -0.08, headScale: 1.1 });
      const heat = ease.outCubic(seg(lt, tp - 0.2, tp + 0.4));
      char(ctx, { ...P7, t: lt, ...T().dance(lt, 4, 1, 'flail'), expr: heat > 0.3 ? 'scream' : 'panic', jaw: 1.4, flush: heat, fume: heat, sweat: 1 });
      if (heat > 0.1) root.D.label(ctx, 'PANAS!', P7.x, P7.y - 720, { size: 80, color: '#e0303a', scale: ease.outBack(seg(lt, tp - 0.1, tp + 0.2)), alpha: heat });
    },
  });

  // ====================================================================== 8
  const D8 = { ...DOC, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'cure', trans: { type: 'cut' },
    text: 'Obatnya? *Menari lebih banyak lagi.*',
    shots: (sc) => [{ t: 0, ...at(F(D8, 'face')), zoom: 1.6 }, { t: sc.wt('menari') - 0.1, ...at(F(D8, 'body')), zoom: 1.05, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menari');
      if (lt < tm - 0.1) M().hall(ctx, { t: lt, floor: 1300 });
      else T().sunburst(ctx, 540, D8.y - 300, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const dancing = lt > tm - 0.1;
      char(ctx, { ...D8, t: lt, ...(dancing ? T().dance(lt, 2, 1.2, 'twist') : { armR: 2.4, point: 1 }), expr: dancing ? 'laugh' : 'smirk', tilt: dancing ? undefined : -0.15, headScale: dancing ? 1 : 1.1 });
      if (dancing) T().emanata(ctx, 820, D8.y - 560, '♪', { q: seg(lt, tm, tm + 0.3), t: lt, s: 0.8, color: '#3f7fc4' });
    },
  });

  // ====================================================================== 9
  S.scenes.push({
    id: 'stage', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Kota pun membuka aula, membangun panggung, dan menyewa pemusik.',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 1.0 }, { t: sc.wt('pemusik') - 0.1, x: 540, y: 1330, zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('panggung'), tm = sc.wt('pemusik');
      M().hall(ctx, { t: lt, floor: 1300 });
      const drop = ease.outBounce(seg(lt, tg - 0.15, tg + 0.35));
      if (drop > 0) M().stage(ctx, 540, lerp(600, 1640, drop), 820, { t: lt });
      const q = ease.outBack(seg(lt, tm - 0.1, tm + 0.25));
      if (q > 0) {
        const beat = Math.abs(Math.sin(lt * 7.7));
        char(ctx, { ...DRUM, x: 400, y: 1510, s: 0.85 * q, t: lt, expr: 'laugh', armL: 1.4 + beat * 0.5, armR: 1.4 + (1 - beat) * 0.5, jump: beat * 20 });
        M().drum(ctx, 450, 1380, 0.8 * q, { hit: beat });
        char(ctx, { ...PIPER, x: 680, y: 1510, s: 0.85 * q, t: lt, expr: 'smile', armL: 1.2, armR: 1.3, tilt: Math.sin(lt * 7.7) * 0.1, jump: (1 - beat) * 16 });
        M().shawm(ctx, 700, 1240, 0.8 * q, 1.1);
        T().emanata(ctx, 540, 1000, '♪♫', { q, t: lt, s: 0.7, color: '#3f7fc4' });
      }
    },
  });

  // ====================================================================== 10
  const ST = { ...STRONG, x: 540, y: 1790, s: 1.3 }, DN = { ...LOOKS[2], seed: 72, x: 560, y: 1700, s: 0.95 };
  S.scenes.push({
    id: 'strong', trans: { type: 'cut' },
    text: 'Bahkan menyewa orang kuat buat memegangi penari agar tetap berdiri.',
    shots: (sc) => [{ t: 0, ...at(F(ST, 'bust')), zoom: 1.2 }, { t: sc.wt('memegangi') - 0.1, x: 550, y: F(DN, 'body')[1] - 40, zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kuat'), th = sc.wt('memegangi');
      M().hall(ctx, { t: lt, floor: 1300 });
      const holding = lt > th - 0.1;
      const s = act(lt, [[0, { expr: 'determined', armL: 0.4, armR: 0.4, squash: 1 }], [tk - 0.1, { armL: 2.6, armR: 2.6, squash: 1.08, expr: 'smirk', _d: 0.14 }], [th - 0.1, { armL: 1.5, armR: 1.5, squash: 1, expr: 'worried' }]]);
      char(ctx, { ...ST, t: lt, ...s, sweat: holding ? 1 : 0 });
      if (holding) {
        const d = T().dance(lt, 1, 0.9, 'jig');
        char(ctx, { ...DN, t: lt, armL: 2.3, armR: 2.3, expr: 'dizzy', walk: true, tilt: Math.sin(lt * 6) * 0.25, squash: 0.95, jump: d.jump * 0.4 });
      }
    },
  });

  // ====================================================================== 11
  const G11 = [...grid(12, 60, 1020, 1350, 1500, 0.46, 0.56, 81), ...grid(10, 40, 1040, 1560, 1800, 0.62, 0.8, 101)];
  S.scenes.push({
    id: 'worse', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Hasilnya? Penarinya malah *bertambah*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1280, zoom: 1.2 }, { t: sc.wt('bertambah') - 0.1, x: 540, y: 1420, zoom: 0.95, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bertambah');
      M().hall(ctx, { t: lt, floor: 1300 });
      M().stage(ctx, 540, 1400, 1000, { t: lt });
      crowd(ctx, lt, G11.map((d, k) => ({ ...d, t0: k < 10 ? undefined : tb - 0.4 + (k - 10) * 0.08 })), 1.3);
      if (lt > tb) T().speedLines(ctx, 540, 1430, { t: lt, alpha: 0.25, rIn: 520 });
    },
  });

  // ====================================================================== 12
  S.scenes.push({
    id: 'ban', trans: { type: 'pull', dur: 0.3 },
    text: 'Akhirnya musik dilarang,',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('musik');
      ctx.fillStyle = '#3a2c22'; ctx.fillRect(-400, -400, 1880, 2700);
      M().decree(ctx, 540, 960, 1.1, { open: seg(lt, 0, 0.45), title: 'MAKLUMAT', lines: ['MUSIK ♪', '& MENARI'], rot: -0.03 });
      const td = sc.wt('dilarang'), k = seg(lt, td - 0.12, td + 0.1);
      if (k > 0) { // rubber stamp slams down
        const sc2 = lerp(2.2, 1, ease.outCubic(k));
        ctx.save(); ctx.translate(540, 1120); ctx.rotate(-0.22); ctx.scale(sc2, sc2); ctx.globalAlpha = clamp(k * 2);
        ctx.beginPath(); ctx.roundRect(-300, -80, 600, 160, 18); ctx.lineWidth = 16; ctx.strokeStyle = '#d8333a'; ctx.stroke();
        root.D.label(ctx, 'DILARANG!', 0, 4, { size: 104, color: '#d8333a', stroke: false });
        ctx.restore();
      }
    },
  });

  // ====================================================================== 13
  S.scenes.push({
    id: 'chapel', trans: { type: 'whipDown', dur: 0.3 },
    text: 'dan para penari dibawa berdoa ke kapel Santo Vitus.',
    shots: (sc) => [{ t: 0, x: 540, y: 1230, zoom: 1.0 }, { t: sc.wt('santo') - 0.1, x: 540, y: 1260, zoom: 1.2 }],
    draw(ctx, lt) {
      M().chapel(ctx, { t: lt });
      for (const [k, x, s] of [[0, 300, 0.85], [1, 780, 0.85], [2, 540, 0.95]]) {
        const twitch = Math.sin(lt * 13 + k * 2) > 0.7 ? 0.6 : 0;
        char(ctx, { ...LOOKS[k * 3 % 8], seed: 90 + k, x, y: 1640 + (k === 2 ? 50 : 0), s, t: lt, expr: 'calm', armL: -0.45, armR: -0.45, noLegs: true, shake: twitch, tilt: twitch ? 0.1 : 0, flip: x > 540, shadow: false });
      }
    },
  });

  // ====================================================================== 14
  const T14 = { ...TROF, x: 540, y: 1740, s: 1.1 };
  S.scenes.push({
    id: 'calm', trans: { type: 'pull', dur: 0.3 },
    text: 'Perlahan, wabah itu mereda.',
    light: { dx: 1, len: 0.9, alpha: 0.3, tint: '80,30,40', shade: '#e2b7a0' },
    shots: (sc) => [{ t: 0, ...at(F(T14, 'body')), zoom: 1.4 }, { t: sc.wt('mereda') - 0.1, ...at(F(T14, 'bust')), zoom: 1.65 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mereda');
      street(ctx, lt, { sky: ['#e2875a', '#f2b980', '#f7dfb0'], sunX: 220, sunY: 980, warm: true });
      ctx.fillStyle = 'rgba(255,120,60,.12)'; ctx.fillRect(-400, -400, 1880, 2700);
      const e = Math.max(0, 1 - seg(lt, 0, tm + 0.3)) * 0.9;
      const f = act(lt, [[0, { expr: 'worried', squash: 1 }], [tm, { expr: 'calm', squash: 0.9, _d: 0.4 }]]);
      char(ctx, { ...T14, t: lt, ...T().dance(lt, 0, e, 'jig'), ...f, walk: e > 0.1, sweat: 1 });
    },
  });

  // ====================================================================== 15
  const T15 = { ...TROF, x: 540, y: 1880, s: 1.2 };
  S.scenes.push({
    id: 'why', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Sejarawan menduga, ini histeria massal, dipicu kelaparan, penyakit, dan stres berat.',
    shots: () => [{ t: 0, x: 540, y: 1330, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      T().sunburst(ctx, 540, 960, { t: lt, c1: '#8fb0d8', c2: '#7a9cc8', spin: 0.1 });
      char(ctx, { ...T15, t: lt, expr: lt > sc.wt('stres') ? 'panic' : 'worried', eyeScale: 1.2, headScale: 1.25, armL: 0.3, armR: 0.3, sweat: 1, shake: lt > sc.wt('stres') ? 0.5 : 0 });
      const icon = (word, x, y, draw) => {
        const q = ease.outBack(seg(lt, sc.wt(word) - 0.1, sc.wt(word) + 0.2));
        if (q <= 0) return;
        ctx.save(); ctx.translate(x, y + Math.sin(lt * 3 + x) * 8); ctx.scale(q, q);
        root.D.ell(ctx, 0, 0, 110, 110); root.D.fs(ctx, '#ffffff', root.D.INK, 7);
        draw(); ctx.restore();
      };
      const I = root.D;
      icon('kelaparan', 230, 1120, () => { I.ell(ctx, 0, 20, 70, 30); I.fs(ctx, '#c9a77a', I.INK, 5); ctx.beginPath(); ctx.ellipse(0, 10, 70, 46, 0, 0, Math.PI); ctx.closePath(); I.fs(ctx, '#a87a4c', I.INK, 5); I.label(ctx, '0', 0, -50, { size: 50, color: '#d8333a' }); });
      icon('penyakit', 850, 1120, () => { I.ell(ctx, 0, 0, 62, 62); I.fs(ctx, '#a8d07a', I.INK, 5); I.line(ctx, -30, -12, -10, -12, I.INK, 6); I.line(ctx, 10, -12, 30, -12, I.INK, 6); ctx.beginPath(); ctx.moveTo(-26, 30); ctx.quadraticCurveTo(0, 10, 26, 30); ctx.lineWidth = 6; ctx.strokeStyle = I.INK; ctx.stroke(); });
      icon('stres', 540, 880, () => { I.cloud(ctx, -60, 20, 0.6, '#6a6a7a'); I.poly(ctx, [[10, 10], [-20, 70], [6, 70], [-14, 120], [40, 50], [14, 50], [30, 10]]); I.fs(ctx, '#ffd23f', I.INK, 4); });
    },
  });

  // ====================================================================== 16
  const D16 = { ...DOC, x: 540, y: 1800, s: 1.05 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Bayangkan, resep dokternya: sewa *band*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1340, zoom: 1.05 }, { t: sc.wt('band') - 0.12, x: 540, y: 1390, zoom: 0.95, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('band');
      T().sunburst(ctx, 540, 1000, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      M().decree(ctx, 560, 830, 0.72, { open: seg(lt, 0.1, 0.5), title: 'RESEP', lines: ['Rx:', lt > tb - 0.1 ? 'SEWA BAND' : '. . .'], filler: 2, rot: 0.05 });
      char(ctx, { ...D16, t: lt, expr: 'smug', armR: 2.7, point: 1, look: 0.3, headScale: 1.1 });
      const q = ease.outBack(seg(lt, tb - 0.12, tb + 0.15));
      if (q > 0) {
        const beat = Math.abs(Math.sin(lt * 7.7));
        char(ctx, { ...DRUM, x: 220, y: 1840, s: 0.8 * q, t: lt, expr: 'laugh', armL: 1.6 + beat * 0.5, armR: 1.6 + (1 - beat) * 0.5, jump: 60 * q * (1 - q) + beat * 14 });
        M().drum(ctx, 270, 1710, 0.75 * q, { hit: beat });
        char(ctx, { ...PIPER, x: 870, y: 1840, s: 0.8 * q, t: lt, expr: 'smile', armL: 1.2, armR: 1.3, jump: beat * 14 });
        M().shawm(ctx, 890, 1580, 0.75 * q, 1.1);
      }
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'tidak', type: 'slideUp', gain: 0.7 },
    { scene: 'days', word: 'berharihari', type: 'tick', gain: 0.6 },
    { scene: 'husband', word: 'melongo', type: 'boing', gain: 0.6 },
    { scene: 'spread', word: 'puluhan', type: 'pops', dur: 1.0, gain: 0.5 },
    { scene: 'month', word: 'ratusan', type: 'pop' },
    { scene: 'council', word: 'panik', type: 'screech', dur: 0.4, gain: 0.3 },
    { scene: 'council', word: 'dokter', type: 'pop' },
    { scene: 'diagnosis', word: 'panas', type: 'pop', gain: 0.8 },
    { scene: 'cure', word: 'menari', type: 'boing', gain: 0.5 },
    { scene: 'stage', word: 'panggung', type: 'thump' },
    { scene: 'stage', word: 'pemusik', type: 'pop' },
    { scene: 'strong', word: 'kuat', type: 'thump', gain: 0.7 },
    { scene: 'worse', word: 'bertambah', type: 'pops', dur: 0.8, gain: 0.6 },
    { scene: 'ban', at: 0.02, type: 'scratch', gain: 0.9 },
    { scene: 'ban', word: 'dilarang', type: 'thump' },
    { scene: 'calm', word: 'mereda', type: 'slideDown', dur: 0.9, gain: 0.5 },
    { scene: 'why', word: 'kelaparan', type: 'pop', gain: 0.6 },
    { scene: 'why', word: 'penyakit', type: 'pop', gain: 0.6 },
    { scene: 'why', word: 'stres', type: 'pop', gain: 0.6 },
    { scene: 'punch', word: 'band', type: 'pop' },
  ];
  // music bed is the pre-made track; moods only set its level (silent = cut, for the ban gag)
  S.music.mood = { hook: 'light', days: 'light', husband: 'light', spread: 'action', month: 'action', council: 'tense', diagnosis: 'calm', cure: 'light', stage: 'action', strong: 'light', worse: 'action', ban: 'silent', chapel: 'calm', calm: 'calm', why: 'calm', punch: 'action' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
