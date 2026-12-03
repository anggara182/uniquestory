/* =========================================================================
 * stories/impostor-id.js — "Dokter Palsu yang Terlalu Hebat" (character-driven)
 * Facts (Ferdinand Waldo Demara, "The Great Impostor"): a serial impostor
 * (monk, teacher, psychologist…). In 1951 he used the credentials of a real
 * doctor, Joseph Cyr, to join the Royal Canadian Navy as a surgeon. Aboard the
 * destroyer HMCS Cayuga in the Korean War he treated wounded soldiers; konon
 * he speed-read medical textbooks and removed a bullet from near a soldier's
 * heart, and his patients survived (largely from his own/press accounts —
 * hedged in the script). Newspapers hailed "Dr. Cyr"; the real Dr. Cyr's mother
 * read the story and he was exposed. The Navy sent him back to the US without
 * charges; his life became a book and the 1961 film "The Great Impostor".
 * Surgery is cartoon-clean (glowing textbook, "TING!" into a tray, no blood).
 * Music: house track (STYLE.music.mystery). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const N = () => root.D.navy, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const FACE = { wide: true, seed: 131 }; // Demara keeps one face through every disguise
  const DEM = { robe: '#1f2a44', trim: '#c9a227', hat: 'navycap', ...FACE };
  const DEMS = { robe: '#bfe0d6', trim: '#8fb8ac', hat: 'surgeon', ...FACE };
  const MONK = { robe: '#6e4a2e', trim: '#4a3020', hat: 'monk', ...FACE };
  const TEACH = { robe: '#8a6a4a', trim: '#5a3d22', glasses: true, tie: '#2f5fa8', ...FACE };
  const PSY = { robe: '#3a4a5a', trim: '#1c1a20', glasses: true, beard: true, tie: '#a8323e', ...FACE };
  const CIVIL = { robe: '#6a5a4a', trim: '#3a2a1a', hat: 'bowler', ...FACE };
  const SAILOR = (seed) => ({ robe: '#f4f4f0', trim: '#1b2236', hat: 'sailor', seed });
  const CAPT = { robe: '#1b2236', trim: '#c9a227', hat: 'navycap', beard: true, mustache: true, seed: 133 };
  const MOTHER = { robe: '#8a5a7a', trim: '#f2e6c8', glasses: true, seed: 134 };
  const CYR = { robe: '#f2f2ea', trim: '#c8ccd2', glasses: true, mustache: true, tie: '#2f5fa8', seed: 135 };
  const PATIENT = { robe: '#6a7a5a', trim: '#3a4a2a', seed: 136 };

  const S = {
    ...root.STYLE.base(),
    id: 'impostor-id', lang: 'id', title: 'Dokter Palsu yang Terlalu Hebat',
    packs: ['light', 'toon', 'navy'], voMode: 'continuous', vo: root.VO && root.VO['impostor-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '40,50,70', shade: '#d4dce6' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.music = { ...S.music, ...root.STYLE.music.mystery };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  /** ship deck: sea behind a rail, grey planks */
  const deck = (ctx, lt, o = {}) => {
    N().sea(ctx, { t: lt, horizon: 1020, ...o });
    ctx.fillStyle = '#9aa3ad'; ctx.fillRect(-500, 1300, 2080, 1300);
    for (let k = 0; k < 14; k++) root.D.line(ctx, -500, 1320 + k * k * 7, 1580, 1320 + k * k * 7, 'rgba(40,50,60,.25)', 3);
    root.D.line(ctx, -500, 1300, 1580, 1300, root.D.INK, 6);
    for (let x = -480; x < 1600; x += 120) root.D.line(ctx, x, 1300, x, 1160, root.D.INK, 7);
    root.D.line(ctx, -500, 1160, 1580, 1160, root.D.INK, 8); root.D.line(ctx, -500, 1230, 1580, 1230, root.D.INK, 4);
  };
  const stamp = (ctx, txt, x, y, k, rot = -0.18, size = 96) => {
    if (k <= 0) return;
    const s2 = lerp(2, 1, ease.outCubic(clamp(k)));
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s2, s2); ctx.globalAlpha = clamp(k * 2);
    ctx.font = `900 ${size}px Inter, "Arial Black", sans-serif`; const w = ctx.measureText(txt).width;
    ctx.beginPath(); ctx.roundRect(-w / 2 - 30, -size * 0.75, w + 60, size * 1.5, 16); ctx.lineWidth = 14; ctx.strokeStyle = '#d8333a'; ctx.stroke();
    root.D.label(ctx, txt, 0, 4, { size, color: '#d8333a', stroke: false }); ctx.restore();
  };
  const tweezers = (ctx, o) => { // held in the right hand (armR)
    const a = o.armR ?? 0.12, s = o.s || 1, hx = o.x + s * (48 + Math.sin(a) * 128), hy = o.y - (o.jump || 0) + s * (-225 + Math.cos(a) * 128);
    root.D.line(ctx, hx, hy, hx + 60 * s, hy - 70 * s, root.D.INK, 9 * s); root.D.line(ctx, hx, hy, hx + 60 * s, hy - 70 * s, '#c8d0d8', 4 * s);
  };

  // ====================================================================== 1
  const D1 = { ...DEMS, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1951, seorang dokter kapal perang dipuja sebagai pahlawan… padahal dia *bukan dokter*.',
    say: 'Tahun 1951, seorang dokter kapal perang dipuja sebagai pahlawan, padahal dia bukan dokter.',
    shots: (sc) => [{ t: 0, ...at(F(D1, 'body')), zoom: 1.4 }, { t: sc.wt('bukan') - 0.1, ...at(F(D1, 'bust')), zoom: 1.45, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('pahlawan'), tb = sc.wt('bukan');
      deck(ctx, lt);
      const cheer = pop(lt, tp - 0.3, 0.35);
      for (const [x, sd, k] of [[170, 1, 0], [910, -1, 1]]) if (cheer > 0) char(ctx, { ...SAILOR(140 + k), x: lerp(x - sd * 500, x, cheer), y: 1700, s: 0.9, t: lt + k, expr: 'laugh', laugh: true, armL: 2.6, armR: 2.6, flip: sd < 0, jump: Math.abs(Math.sin(lt * 8 + k)) * 30 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, armL: 0.3, squash: 1 }], [tp - 0.1, { expr: 'laugh', armR: 2.7, armL: 0.3, squash: 1.06, _d: 0.14 }], [tb - 0.1, { expr: 'smirk', armR: 0.4, look: 0.9, squash: 0.96, headScale: 1.12 }]]);
      char(ctx, { ...D1, t: lt, ...m, sweat: lt > tb ? 1 : 0 });
      stamp(ctx, 'PALSU!', 560, F(D1, 'face')[1] - 250, seg(lt, tb + 0.15, tb + 0.35));
    },
  });

  // ====================================================================== 2
  const D2 = { ...DEM, x: 540, y: 1780, s: 1.15 };
  S.scenes.push({
    id: 'who', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Namanya Ferdinand Demara, penipu ulung.',
    say: 'Namanya Ferdinan Demara, penipu ulung.',
    shots: (sc) => [{ t: 0, ...at(F(D2, 'bust')), zoom: 1.35 }, { t: sc.wt('penipu') - 0.1, ...at(F(D2, 'face')), zoom: 1.7 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('penipu');
      T().sunburst(ctx, 540, 1150, { t: lt, c1: '#3a3a5a', c2: '#2c2c48', spin: 0.12 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, tilt: 0 }], [tp - 0.1, { expr: 'smug', armR: 2.6, tilt: -0.12, headScale: 1.15, _d: 0.14 }]]);
      char(ctx, { ...D2, t: lt, ...m, shadow: false });
      const q = pop(lt, sc.wt('ferdinand') - 0.05);
      if (q > 0) root.D.label(ctx, 'FERDINAND DEMARA', 540, F(D2, 'face')[1] - 250, { size: 58, color: '#ffffff', scale: q, alpha: clamp(q) });
      if (lt > tp) T().emanata(ctx, 750, F(D2, 'face')[1] - 120, '✦', { q: seg(lt, tp, tp + 0.2), t: lt, s: 0.5, color: '#ffd23f' });
    },
  });

  // ====================================================================== 3
  const D3 = { x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'montage', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dia pernah menyamar jadi biarawan, guru, sampai psikolog.',
    shots: () => [{ t: 0, ...at(F(D3, 'bust')), zoom: 1.3, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('biarawan'), tg = sc.wt('guru'), tp = sc.wt('psikolog');
      const stage = lt < tb - 0.1 ? 0 : lt < tg - 0.1 ? 1 : lt < tp - 0.1 ? 2 : 3;
      T().sunburst(ctx, 540, 1150, { t: lt, c1: ['#5a6a8a', '#8a6a4a', '#4a7a6a', '#6a4a7a'][stage], c2: ['#4a5a7a', '#7a5a3a', '#3a6a5a', '#5a3a6a'][stage], spin: 0.15 });
      const look = [CIVIL, MONK, TEACH, PSY][stage], ts = [0, tb, tg, tp][stage] - 0.1;
      const k = seg(lt, ts, ts + 0.3);
      char(ctx, { ...look, ...D3, t: lt, expr: stage === 0 ? 'smirk' : 'smug', squash: stage ? 1 + Math.sin(k * Math.PI) * 0.12 : 1, armR: stage === 2 ? 2.4 : 0.3, point: stage === 2 ? 1 : 0, shadow: false });
      if (stage && k < 1) T().dust(ctx, 540, 1770, k, { s: 1.4, color: '240,240,250' });
      const lbl = ['', 'BIARAWAN', 'GURU', 'PSIKOLOG'][stage];
      if (lbl) root.D.label(ctx, lbl, 540, F(D3, 'face')[1] - 260, { size: 72, color: '#ffd23f', scale: pop(lt, ts, 0.25) });
    },
  });

  // ====================================================================== 4
  const D4 = { ...CIVIL, x: 820, y: 1520, s: 0.95, flip: true };
  S.scenes.push({
    id: 'cyr', trans: { type: 'pull', dur: 0.3 },
    text: 'Lalu dia memakai identitas seorang dokter sungguhan, Joseph Cyr,',
    say: 'Lalu dia memakai identitas seorang dokter sungguhan, Josef Sir,',
    shots: (sc) => [{ t: 0, x: 500, y: 1080, zoom: 1.15 }, { t: sc.wt('cyr') - 0.1, x: 560, y: 1150, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tc = sc.wt('cyr');
      ctx.fillStyle = '#3a3040'; ctx.fillRect(-400, -400, 1880, 2700);
      const pk = ease.outBack(seg(lt, tc - 0.3, tc + 0.1));
      if (pk > 0) char(ctx, { ...D4, x: lerp(1300, D4.x, pk), t: lt, expr: 'smug', look: -0.9, eyeScale: 1.2, shadow: false });
      N().card(ctx, 470, 1080, 1.05, { rot: -0.04, name: 'DR. JOSEPH CYR', photo: (c) => { char(c, { ...CYR, x: 0, y: 60, s: 0.55, t: lt, expr: 'smile', shadow: false }); } });
      const q = pop(lt, sc.wt('sungguhan') - 0.05);
      if (q > 0) root.D.label(ctx, 'DOKTER ASLI', 470, 800, { size: 64, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 5
  const D5 = { ...DEM, x: 600, y: 1740, s: 1.05 };
  S.scenes.push({
    id: 'join', trans: { type: 'whipRight', dur: 0.3 },
    text: 'dan mendaftar jadi dokter bedah Angkatan Laut Kanada.',
    shots: (sc) => [{ t: 0, x: 520, y: F(D5, 'bust')[1], zoom: 1.15 }, { t: sc.wt('angkatan') - 0.1, x: 600, y: F(D5, 'bust')[1] - 40, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('angkatan');
      N().base(ctx, { t: lt, sign: 'AL KANADA' });
      char(ctx, { ...CAPT, x: 260, y: 1720, s: 0.95, t: lt, expr: 'smile', armR: lt > ta - 0.1 ? 2.75 : 1.2, look: 1 });
      const m = act(lt, [[0, { expr: 'smile', armR: 1.2, squash: 1 }], [ta - 0.1, { expr: 'smug', armR: 2.75, squash: 1.08, _d: 0.14 }]]);
      char(ctx, { ...D5, t: lt, ...m, flip: true, look: 1 });
    },
  });

  // ====================================================================== 6
  S.scenes.push({
    id: 'korea', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Kapalnya dikirim ke Perang Korea.',
    shots: (sc) => [{ t: 0, x: 540, y: 1080, zoom: 0.95, creep: 0.04 }, { t: sc.wt('korea') - 0.1, x: 560, y: 1060, zoom: 1.05, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      N().sea(ctx, { t: lt, horizon: 1050, storm: true });
      N().destroyer(ctx, 560, 1260, 0.95, { t: lt, rock: 1.2 });
      const q = pop(lt, sc.wt('korea') - 0.05);
      if (q > 0) root.D.label(ctx, 'PERANG KOREA', 540, 700, { size: 86, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 7
  const D7 = { ...DEMS, x: 720, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'wounded', trans: { type: 'pull', dur: 0.3 },
    text: 'Prajurit terluka berdatangan, dan dia harus mengoperasi.',
    shots: (sc) => [{ t: 0, x: 580, y: 1420, zoom: 1.05 }, { t: sc.wt('mengoperasi') - 0.1, ...at(F(D7, 'face')), zoom: 1.7, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mengoperasi');
      N().sickbay(ctx, { t: lt, floor: 1300, portX: 560 });
      // a wounded soldier is walked in by two sailors (bandaged head, no blood)
      const q = ease.outCubic(seg(lt, 0, 1.1)), sx = lerp(-400, 380, q);
      char(ctx, { ...SAILOR(141), x: sx - 150, y: 1720, s: 0.8, t: lt, walk: q < 1, expr: 'worried', armR: 1.3, look: 0.6 });
      const pw = { ...PATIENT, x: sx, y: 1750, s: 0.85, t: lt + 0.5, walk: q < 1, expr: 'cry', armL: 1.3, armR: 1.3, tilt: 0.12 };
      char(ctx, pw);
      const [bx, by] = F(pw, 'face'); root.D.ell(ctx, bx, by - 40, 74, 22); root.D.fs(ctx, '#ffffff', root.D.INK, 4); // head bandage
      char(ctx, { ...SAILOR(142), x: sx + 150, y: 1720, s: 0.8, t: lt + 1, walk: q < 1, expr: 'worried', armL: 1.3, look: -0.6 });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3, headScale: 1, eyeScale: 1, squash: 1 }], [tm - 0.1, { expr: 'panic', eyeScale: 1.6, headScale: 1.3, armL: 2.6, armR: 2.6, squash: 1.1, _d: 0.12 }]]);
      char(ctx, { ...D7, t: lt, ...m, sweat: lt > tm ? 1 : 0, shake: lt > tm ? 0.7 : 0, look: -0.8 });
      if (lt > tm) T().emanata(ctx, D7.x, F(D7, 'face')[1] - 190, '!!', { q: seg(lt, tm, tm + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 8
  const D8 = { ...DEMS, x: 540, y: 1240, s: 1.0 };
  S.scenes.push({
    id: 'book', trans: { type: 'cut' },
    text: 'Konon, dia membaca buku kedokteran secepat kilat,',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.05 }, { t: sc.wt('kilat') - 0.1, x: 540, y: 1100, zoom: 1.2, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kilat');
      ctx.fillStyle = '#20263a'; ctx.fillRect(-400, -400, 1880, 2700);
      if (lt > tk - 0.1) T().speedLines(ctx, 540, 1150, { t: lt, alpha: 0.25, color: '#ffe9a0', rIn: 380 });
      char(ctx, { ...D8, t: lt, expr: 'determined', eyeScale: 1.4, look: Math.sin(lt * (lt > tk ? 22 : 9)), sweat: 1, armL: 1.9, armR: 1.9, shadow: false });
      N().book(ctx, 540, 1400, 1.0, { t: lt, glow: 0.6 + 0.4 * Math.sin(lt * 6) ** 2, flip: lt > tk - 0.1 ? 9 : 2.5 });
      stamp(ctx, 'KONON', 540, 640, seg(lt, 0.05, 0.3), -0.1, 70);
    },
  });

  // ====================================================================== 9
  const D9 = { ...DEMS, x: 560, y: 1640, s: 1.0 };
  S.scenes.push({
    id: 'bullet', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'lalu mengangkat peluru di dekat jantung seorang prajurit.',
    shots: (sc) => [{ t: 0, x: 540, y: 1380, zoom: 1.05 }, { t: sc.wt('peluru') - 0.1, x: 600, y: 1380, zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('peluru');
      N().sickbay(ctx, { t: lt, floor: 1300, portX: 900, cabX: 90 });
      const lift = act(lt, [[0, { armR: 1.2, squash: 1 }], [tp - 0.2, { armR: 2.7, squash: 1.06, _d: 0.14 }]]);
      const o = { ...D9, t: lt, expr: 'determined', eyeScale: 1.25, armL: 1.4, ...lift };
      char(ctx, o); N().mask(ctx, o); tweezers(ctx, o);
      N().cot(ctx, 470, 1720, 1.1, { patient: (c) => N().lying(c, 23, -150, 0.62, { ...PATIENT, t: lt, expr: 'sleepy' }) });
      const b = seg(lt, tp - 0.05, tp + 0.5);
      N().tray(ctx, 860, 1520, 1.0, { bullet: b });
      if (b > 0.55) T().burst(ctx, 900, 1300, 90, { scale: pop(lt, tp + 0.25, 0.2), text: 'TING!', size: 40, color: '#ffffff', inner: false, textColor: '#1c1a20' });
      if (lt > tp - 0.1) root.D.zzz(ctx, 250, 1430, lt);
    },
  });

  // ====================================================================== 10
  const P10 = { ...PATIENT, x: 380, y: 1700, s: 1.0 }, D10 = { ...DEMS, x: 760, y: 1740, s: 1.0, flip: true };
  S.scenes.push({
    id: 'survive', trans: { type: 'cut' },
    text: 'Pasiennya selamat.',
    shots: () => [{ t: 0, x: 560, y: F(P10, 'bust')[1] + 20, zoom: 1.15, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('selamat');
      N().sickbay(ctx, { t: lt, floor: 1300, portX: 900, cabX: 90 });
      const up = pop(lt, ts - 0.15, 0.3);
      char(ctx, { ...P10, t: lt, expr: up > 0.5 ? 'laugh' : 'sleepy', armR: 0.3 + up * 2.4, jump: up * 20, squash: 1 + (1 - up) * 0.0 });
      N().cot(ctx, 380, 1840, 0.9, {});
      char(ctx, { ...D10, t: lt, expr: up > 0.5 ? 'calm' : 'worried', armR: up > 0.5 ? 2.5 : 0.3, sweat: 1, squash: up > 0.5 ? 0.94 : 1 });
      if (up > 0) T().emanata(ctx, 380, F(P10, 'face')[1] - 190, '!', { q: up, t: lt, s: 0.6, color: '#2f8a3a' });
    },
  });

  // ====================================================================== 11
  S.scenes.push({
    id: 'hero', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Koran-koran memujinya sebagai pahlawan.',
    shots: () => [{ t: 0, x: 540, y: 990, zoom: 1.0, creep: 0.06 }],
    draw(ctx, lt, p, sc) {
      ctx.fillStyle = '#2c3442'; ctx.fillRect(-400, -400, 1880, 2700);
      const q = ease.outBack(seg(lt, 0, 0.5));
      N().paper(ctx, { x: 540, y: 980, s: 1.2 * q, rot: (1 - q) * 6 - 0.04, masthead: 'THE DAILY NEWS', headline: 'DOKTER KAPAL JADI PAHLAWAN!',
        picture: (c) => char(c, { ...DEM, x: 0, y: 260, s: 0.75, t: lt, expr: 'laugh', armR: 2.6, shadow: false }) });
      const h = pop(lt, sc.wt('pahlawan') - 0.05);
      if (h > 0) root.D.label(ctx, 'PAHLAWAN!', 540, 420, { size: 92, color: '#ffd23f', scale: h, alpha: clamp(h) });
    },
  });

  // ====================================================================== 12
  const M12 = { ...MOTHER, x: 520, y: 1700, s: 1.05 };
  S.scenes.push({
    id: 'mother', trans: { type: 'pull', dur: 0.3 },
    text: 'Ternyata, ibu dari Joseph Cyr yang asli ikut membaca koran itu.',
    say: 'Ternyata, ibu dari Josef Sir yang asli ikut membaca koran itu.',
    shots: (sc) => [{ t: 0, x: 540, y: 1440, zoom: 1.15 }, { t: sc.wt('asli') - 0.1, ...at(F(M12, 'bust')), zoom: 1.35, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('asli');
      N().living(ctx, { t: lt, floor: 1320 });
      N().chair(ctx, 520, 1800, 1.1, {});
      const shock = lt > ta - 0.1;
      const m = act(lt, [[0, { expr: 'smile', headScale: 1, eyeScale: 1, jump: 0, squash: 1, armL: 1.6, armR: 1.6 }], [ta - 0.1, { expr: 'shock', headScale: 1.3, eyeScale: 1.7, jaw: 1.8, jump: 60, squash: 1.1, armL: 2.8, armR: 2.8, _d: 0.12 }], [ta + 0.35, { jump: 0, squash: 0.95 }]]);
      char(ctx, { ...M12, t: lt, ...m, shadow: false });
      // the newspaper: held up, then flying away
      const fly = seg(lt, ta - 0.1, ta + 0.7);
      N().paper(ctx, { x: lerp(520, 980, fly), y: lerp(1565, 1100, fly) + fly * fly * 600, s: 0.42, rot: fly * 3, masthead: 'THE DAILY NEWS', headline: 'DR. CYR PAHLAWAN!' });
      if (shock) T().emanata(ctx, 520, F(M12, 'face')[1] - 220, '?!', { q: seg(lt, ta, ta + 0.25), t: lt, s: 0.75 });
    },
  });

  // ====================================================================== 13
  const D13 = { ...DEM, x: 640, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'caught', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Penyamarannya pun terbongkar.',
    shots: (sc) => [{ t: 0, x: 520, y: F(D13, 'bust')[1], zoom: 1.15 }, { t: sc.wt('terbongkar') - 0.1, ...at(F(D13, 'bust')), zoom: 1.35, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('terbongkar');
      deck(ctx, lt, { storm: true });
      char(ctx, { ...CAPT, x: 250, y: 1740, s: 1.0, t: lt, expr: 'angry', armR: 2.3, point: 1, flush: lt > tb ? 1 : 0.3, fume: lt > tb ? 1 : 0 });
      const off = lt > tb - 0.05;
      const m = act(lt, [[0, { expr: 'smirk', squash: 1 }], [tb - 0.05, { expr: 'worried', squash: 0.88, headScale: 1.15, _d: 0.12 }]]);
      char(ctx, { ...D13, hat: off ? undefined : 'navycap', t: lt, ...m, sweat: 1, look: -0.8 });
      if (off) { // the cap pops off
        const k = seg(lt, tb - 0.05, tb + 0.9), [fx, fy] = F(D13, 'face');
        ctx.save(); ctx.translate(fx + k * 260, fy - 60 - Math.sin(k * Math.PI) * 300 + k * 200); ctx.rotate(k * 5); ctx.scale(1.05, 1.05); root.D.hat(ctx, 'navycap', lt); ctx.restore();
      }
      stamp(ctx, 'TERBONGKAR!', 560, F(D13, 'face')[1] - 270, seg(lt, tb + 0.1, tb + 0.3), -0.15, 76);
    },
  });

  // ====================================================================== 14
  const D14 = { ...CIVIL, x: 330, y: 1740, s: 1.0 };
  S.scenes.push({
    id: 'deport', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Dia dipulangkan ke Amerika tanpa dihukum, dan kisahnya malah dijadikan film.',
    shots: (sc) => [{ t: 0, ...at(F(D14, 'bust')), zoom: 1.3 }, { t: sc.wt('film') - 0.15, x: 640, y: 1080, zoom: 1.05, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tf = sc.wt('film'), th = sc.wt('tanpa');
      N().base(ctx, { t: lt, sign: 'AL KANADA' });
      const m = act(lt, [[0, { expr: 'worried', armR: 0.3 }], [th - 0.1, { expr: 'smug', armR: 2.6, squash: 1.06, _d: 0.14 }]]);
      char(ctx, { ...D14, t: lt, ...m, walk: lt < th - 0.1, look: 0.6 });
      ctx.beginPath(); ctx.roundRect(D14.x - 150, D14.y - 150, 110, 80, 10); root.D.fs(ctx, '#8a5a32', root.D.INK, 5); // suitcase
      const q = ease.outBack(seg(lt, tf - 0.25, tf + 0.15));
      if (q > 0) N().poster(ctx, lerp(1400, 760, q), 1000, 0.95, { rot: 0.04, figure: (c) => { T().sunburst(c, 0, -40, { t: lt, c1: '#2a3656', c2: '#1f2a44', spin: 0.2 }); char(c, { ...DEMS, x: 0, y: 200, s: 0.8, t: lt, expr: 'smug', armR: 2.6, shadow: false }); } });
    },
  });

  // ====================================================================== 15
  const D15 = { ...DEMS, x: 540, y: 1780, s: 1.15 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Dia ketahuan bukan karena operasinya gagal, tapi karena terlalu *berhasil*.',
    shots: (sc) => [{ t: 0, ...at(F(D15, 'bust')), zoom: 1.3 }, { t: sc.wt('berhasil') - 0.12, ...at(F(D15, 'face')), zoom: 1.6, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('gagal'), tb = sc.wt('berhasil');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: lt > tb - 0.12 ? '#ffd36a' : '#5a6a8a', c2: lt > tb - 0.12 ? '#ffbf3a' : '#4a5a7a' });
      const m = act(lt, [[0, { expr: 'smirk', armR: 0.3, tilt: 0 }], [tg - 0.1, { expr: 'worried', armR: 0.3, tilt: 0.08 }], [tb - 0.12, { expr: 'smug', armR: 2.7, tilt: -0.12, headScale: 1.15, squash: 1.08, _d: 0.14 }]]);
      const o = { ...D15, t: lt, ...m, shadow: false };
      char(ctx, o); tweezers(ctx, o);
      if (lt > tb) T().burst(ctx, 800, F(D15, 'face')[1] - 150, 70, { scale: pop(lt, tb, 0.2), text: '✦', size: 50, color: '#ffffff', inner: false, textColor: '#ffd23f' });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'pahlawan', type: 'chatter', dur: 0.9, gain: 0.45 },
    { scene: 'hook', word: 'bukan', type: 'thump' },
    { scene: 'who', word: 'penipu', type: 'chime', gain: 0.5 },
    { scene: 'montage', word: 'biarawan', type: 'pop' },
    { scene: 'montage', word: 'guru', type: 'pop' },
    { scene: 'montage', word: 'psikolog', type: 'pop' },
    { scene: 'cyr', word: 'cyr', type: 'slideUp', gain: 0.5 },
    { scene: 'join', word: 'angkatan', type: 'whistle', gain: 0.4 },
    { scene: 'korea', at: 0, type: 'rumble', sceneDur: true, gain: 0.5 },
    { scene: 'wounded', word: 'mengoperasi', type: 'slideUp', gain: 0.6 },
    { scene: 'book', at: 0, type: 'brush', sceneDur: true, gain: 0.6 },
    { scene: 'book', word: 'kilat', type: 'zip' },
    { scene: 'bullet', word: 'peluru', type: 'clink', offset: 0.3, gain: 0.7 },
    { scene: 'survive', word: 'selamat', type: 'chime', gain: 0.6 },
    { scene: 'hero', at: 0, type: 'whoosh', gain: 0.6 },
    { scene: 'mother', word: 'asli', type: 'boing', gain: 0.6 },
    { scene: 'caught', word: 'terbongkar', type: 'thump' },
    { scene: 'caught', word: 'terbongkar', type: 'slideDown', offset: 0.2, gain: 0.5 },
    { scene: 'deport', word: 'film', type: 'pop' },
    { scene: 'punch', word: 'berhasil', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', who: 'light', montage: 'light', cyr: 'tense', join: 'light', korea: 'action', wounded: 'tense', book: 'action', bullet: 'tense', survive: 'light', hero: 'light', mother: 'tense', caught: 'tense', deport: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
