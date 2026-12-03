/* =========================================================================
 * stories/hiccup-id.js — "Pria yang Cegukan 68 Tahun" (character-driven)
 * Facts (Charles Osborne, Anthon, Iowa): in 1922, while lifting a hog of about
 * 160 kg (350 lb) to butcher it, he fell and began hiccupping. He hiccupped for
 * 68 years (1922–1990), a world record; early on about 40 times a minute, later
 * about 20. An estimated ~430 million hiccups. Doctors and thousands of mailed
 * home remedies failed. He married twice and had eight children; he learned a
 * breathing technique to quiet the hiccups. In 1990 they stopped on their own.
 * The pig is only lifted, never harmed. His death is not mentioned.
 * Music: house track (STYLE.music.bright). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const FM = () => root.D.farm, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const CHARLES = { robe: '#6a7a4a', trim: '#5a3d22', hat: 'farmcap', mustache: true, seed: 201 };
  const OLD = { robe: '#7a5a3a', trim: '#3a2a1a', hat: 'strawfarm', mustache: true, glasses: true, wide: true, seed: 202 };
  const DOC = { robe: '#f2f2ea', trim: '#c8ccd2', beard: true, glasses: true, tie: '#2f5fa8', seed: 203 };
  const WIFE = { robe: '#7a3a5a', trim: '#f2e6c8', hat: 'bonnet', seed: 204 };

  const S = {
    ...root.STYLE.base(),
    id: 'hiccup-id', lang: 'id', title: 'Pria yang Cegukan 68 Tahun',
    packs: ['light', 'toon', 'farm'], voMode: 'continuous', vo: root.VO && root.VO['hiccup-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.22,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '60,45,30', shade: '#e8dcc4' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const PH = 0.6; // hiccup phase: beats at lt = k·period − PH
  const HIC = (lt, n = 40, amp = 1) => FM().hic(lt + PH, n, amp);
  /** draw a character with the hiccup jolt merged in + the "hik!" bubble */
  const hicChar = (ctx, o, lt, n = 40, opt = {}) => {
    const h = n ? HIC(lt, n, opt.amp ?? 1) : { jump: 0, squash: 1, tilt: 0, eyeScale: 1 };
    const oo = { ...o, jump: (o.jump || 0) + h.jump, squash: (o.squash || 1) * h.squash, tilt: (o.tilt || 0) + h.tilt, eyeScale: (o.eyeScale || 1) * h.eyeScale };
    char(ctx, oo);
    if (n && opt.bubble !== false) { const [fx, fy] = F(o, 'face'), s = o.s || 1; FM().hik(ctx, fx + 170 * s, fy - 150 * s, lt + PH, n, { s: (opt.bs || 0.95) * s, text: opt.text }); }
  };
  const farm = (ctx, lt, o = {}) => FM().land(ctx, { t: lt, ground: GY, ...o });

  // ====================================================================== 1
  const C1 = { ...CHARLES, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'hook',
    text: 'Seorang pria *cegukan* tanpa henti, selama 68 tahun.',
    shots: (sc) => [{ t: 0, ...at(F(C1, 'bust')), zoom: 1.4 }, { t: sc.wt('cegukan') - 0.1, ...at(F(C1, 'face')), zoom: 1.75, shake: 0.3 }, { t: sc.wt('68') - 0.12, ...at(F(C1, 'bust')), zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tc = sc.wt('cegukan'), t68 = sc.wt('68');
      farm(ctx, lt);
      const m = act(lt, [[0, { expr: 'worried', armL: 0.2, armR: 0.2, headScale: 1 }], [tc - 0.1, { expr: 'shock', headScale: 1.25, armR: 2.4, _d: 0.12 }], [t68 - 0.1, { expr: 'cry', headScale: 1.1, armR: 0.3 }]]);
      hicChar(ctx, { ...C1, t: lt, ...m }, lt, 40);
      const q = pop(lt, t68 - 0.05);
      if (q > 0) root.D.label(ctx, '68 TAHUN', 540, F(C1, 'face')[1] - 300, { size: 104, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 2
  const C2 = { ...CHARLES, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'who', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Namanya Charles Osborne, petani di Iowa.',
    say: 'Namanya Carls Osborn, petani di Aiowa.',
    shots: (sc) => [{ t: 0, ...at(F(C2, 'bust')), zoom: 1.3 }, { t: sc.wt('petani') - 0.1, x: 540, y: F(C2, 'bust')[1] - 40, zoom: 1.05 }],
    draw(ctx, lt, p, sc) {
      farm(ctx, lt, { barnX: 860 });
      const m = act(lt, [[0, { expr: 'smile', armR: 2.6 }], [sc.wt('petani') - 0.1, { expr: 'laugh', armR: 0.4, armL: 0.4 }]]);
      hicChar(ctx, { ...C2, t: lt, ...m }, lt, 40);
      const q1 = pop(lt, sc.wt('charles') - 0.05), q2 = pop(lt, sc.wt('iowa') - 0.05);
      const ly = F(C2, 'face')[1] - 430;
      if (q1 > 0) root.D.label(ctx, 'CHARLES OSBORNE', 540, ly, { size: 68, color: '#ffffff', scale: q1, alpha: clamp(q1) });
      if (q2 > 0) root.D.label(ctx, 'IOWA · AS', 540, ly + 90, { size: 54, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 3
  const C3 = { ...CHARLES, x: 540, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'pig', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Tahun 1922, dia mengangkat babi seberat 160 kilo,',
    shots: (sc) => [{ t: 0, x: 540, y: 1360, zoom: 1.05 }, { t: sc.wt('mengangkat') - 0.1, x: 540, y: 1320, zoom: 1.25, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mengangkat'), tk = sc.wt('160');
      farm(ctx, lt, { barnX: 900 });
      FM().sty(ctx, 540, GY + 260, 900);
      const up = ease.outBack(seg(lt, tm - 0.15, tm + 0.35));
      const m = act(lt, [[0, { expr: 'determined', armL: 1.2, armR: 1.2, squash: 1 }], [tm - 0.15, { expr: 'scream', jaw: 1.4, armL: 3.0, armR: 3.0, squash: 0.9, _d: 0.2 }]]);
      char(ctx, { ...C3, t: lt, ...m, shake: up > 0.5 ? 0.6 : 0, sweat: up > 0.5 ? 1 : 0 });
      FM().pig(ctx, { x: lerp(860, 500, clamp(up * 1.2)), y: lerp(GY + 330, 1395, up), s: lerp(0.62, 0.6, up), t: lt, lift: up > 0.3 ? 1 : 0, expr: up > 0.3 ? 'smug' : 'neutral', flip: up < 0.3 });
      const q = pop(lt, tk - 0.05);
      if (q > 0) root.D.label(ctx, '± 160 KG', 540, 1040, { size: 80, color: '#ffd23f', scale: q, alpha: clamp(q) });
      if (lt < sc.wt('1922') + 1.2) { const q2 = pop(lt, sc.wt('1922') - 0.05); root.D.label(ctx, '1922', 540, 1040, { size: 80, color: '#ffffff', scale: q2, alpha: clamp(q2) }); }
    },
  });

  // ====================================================================== 4
  const C4 = { ...CHARLES, x: 540, y: 1740, s: 1.1 };
  S.scenes.push({
    id: 'fall', trans: { type: 'cut' },
    text: 'lalu jatuh. Sejak itu, dia mulai cegukan.',
    shots: (sc) => [{ t: 0, x: 560, y: 1400, zoom: 1.05, shake: 0.6 }, { t: sc.wt('cegukan') - 0.1, ...at(F(C4, 'face')), zoom: 1.7 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jatuh'), tc = sc.wt('cegukan');
      farm(ctx, lt, { barnX: 900 });
      FM().sty(ctx, 540, GY + 260, 900);
      const fallK = ease.outCubic(seg(lt, 0, tj + 0.3));
      const lean = lt < tj + 0.6 ? lerp(-0.1, -1.1, fallK) * (1 - seg(lt, tj + 0.6, tj + 1.1)) : 0;
      FM().pig(ctx, { x: 850, y: GY + 330, s: 0.6, t: lt, flip: true, expr: 'happy', jump: Math.abs(Math.sin(lt * 6)) * 20 });
      const m = act(lt, [[0, { expr: 'shock', armL: 2.8, armR: 2.8 }], [tj + 0.6, { expr: 'dizzy', armL: 0.3, armR: 0.3 }], [tc - 0.1, { expr: 'shock', eyeScale: 1.5, headScale: 1.3, _d: 0.12 }]]);
      const startHic = lt > tc - 0.1;
      hicChar(ctx, { ...C4, t: lt, ...m, lean }, lt, startHic ? 40 : 0, { amp: 1.4 });
      if (lt > tj && lt < tc) T().dust(ctx, 540, 1740, (lt - tj) / 0.6, { s: 1.2 });
      if (startHic) T().emanata(ctx, F(C4, 'face')[0] - 200, F(C4, 'face')[1] - 160, '!?', { q: seg(lt, tc, tc + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 5
  const C5 = { ...CHARLES, x: 540, y: 1820, s: 1.2 };
  S.scenes.push({
    id: 'rate', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Awalnya sekitar 40 kali per menit.',
    shots: () => [{ t: 0, x: 540, y: 1330, zoom: 1.25, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#9fd0ff', c2: '#7fb8f0', spin: 0.15 });
      hicChar(ctx, { ...C5, t: lt, expr: 'worried', armL: 0.2, armR: 0.2, sweat: 1, shadow: false }, lt, 40, { amp: 1.3 });
      const q = pop(lt, sc.wt('40') - 0.05);
      if (q > 0) root.D.label(ctx, '± 40× / MENIT', 540, 1000, { size: 68, color: '#ffffff', scale: q, alpha: clamp(q) });
      // a stopwatch-style tick ring
      const per = 60 / 40, k = ((lt + PH) % per) / per;
      ctx.save(); ctx.translate(540, 860); ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(28,26,32,.25)'; ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#e0303a'; ctx.beginPath(); ctx.arc(0, 0, 70, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.stroke(); ctx.restore();
    },
  });

  // ====================================================================== 6
  const C6 = { ...CHARLES, x: 540, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'cures', trans: { type: 'pull', dur: 0.3 },
    text: 'Semua cara dicoba: kantong kertas, air gula, sampai berdiri terbalik.',
    shots: () => [{ t: 0, x: 540, y: 1180, zoom: 0.98, creep: 0.03 }],
    draw(ctx, lt, p, sc) {
      farm(ctx, lt, { barnX: 900 });
      const tk = sc.wt('kantong'), ta = sc.wt('air'), tt = sc.wt('terbalik');
      const upside = lt > tt - 0.1;
      ctx.save();
      if (upside) { const k = ease.outBack(seg(lt, tt - 0.1, tt + 0.3)); const [cx, cy] = F(C6, 'face'); ctx.translate(cx, cy); ctx.rotate(Math.PI * k); ctx.translate(-cx, -cy); }
      const m = act(lt, [[0, { expr: 'worried', armL: 0.3, armR: 0.3 }], [tk - 0.1, { expr: 'determined', armR: 2.2, armL: 2.2 }], [ta - 0.1, { expr: 'smile', armR: 2.0, armL: 0.3 }], [tt - 0.1, { expr: 'dizzy', armL: 2.6, armR: 2.6 }]]);
      hicChar(ctx, { ...C6, t: lt, ...m, shadow: !upside }, lt, 40, { bubble: !upside });
      ctx.restore();
      for (const [w, kind, x, y] of [['kantong', 'bag', 220, 880], ['air', 'water', 540, 800], ['air', 'sugar', 860, 880], ['terbalik', 'upside', 860, 1180]]) {
        const q = pop(lt, sc.wt(w) - 0.1 + (kind === 'sugar' ? 0.25 : 0));
        if (q <= 0) continue;
        FM().remedy(ctx, kind, x, y, 0.85 * q, { t: lt });
        // failed: red cross after a beat
        const fx = seg(lt, sc.wt(w) + 0.5 + (kind === 'sugar' ? 0.25 : 0), sc.wt(w) + 0.7 + (kind === 'sugar' ? 0.25 : 0));
        if (fx > 0) { ctx.save(); ctx.translate(x, y); ctx.globalAlpha = fx; for (const d of [1, -1]) { root.D.line(ctx, -70 * d, -70, 70 * d, 70, root.D.INK, 26); root.D.line(ctx, -70 * d, -70, 70 * d, 70, '#e0303a', 14); } ctx.restore(); }
      }
    },
  });

  // ====================================================================== 7
  const C7 = { ...CHARLES, x: 330, y: 1760, s: 1.0 };
  S.scenes.push({
    id: 'letters', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Ribuan surat berisi resep obat berdatangan.',
    shots: () => [{ t: 0, x: 540, y: 1300, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      farm(ctx, lt, { barnX: 940, windmill: false });
      const q = ease.outBack(seg(lt, 0, 0.4));
      FM().mailbag(ctx, 760, 1720, 1.0 * q, { t: lt, n: 14 });
      hicChar(ctx, { ...C7, t: lt, expr: lt > sc.wt('ribuan') ? 'shock' : 'worried', eyeScale: 1.2, armL: 2.4, armR: 2.4, look: 1 }, lt, 40);
      const q2 = pop(lt, sc.wt('ribuan') - 0.05);
      if (q2 > 0) root.D.label(ctx, 'RIBUAN SURAT', 540, 900, { size: 84, color: '#ffffff', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 8
  const D8 = { ...DOC, x: 300, y: 1760, s: 1.0 }, C8 = { ...CHARLES, x: 780, y: 1760, s: 1.0, flip: true };
  S.scenes.push({
    id: 'doctors', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Para dokter pun menyerah.',
    shots: (sc) => [{ t: 0, x: 540, y: F(D8, 'bust')[1], zoom: 1.05 }, { t: sc.wt('menyerah') - 0.1, ...at(F(D8, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menyerah');
      FM().office(ctx, { floor: 1300 });
      const m = act(lt, [[0, { expr: 'determined', armR: 1.4, armL: 0.3 }], [tm - 0.1, { expr: 'cry', armL: 2.7, armR: 2.7, squash: 0.92, _d: 0.15 }]]);
      char(ctx, { ...D8, t: lt, ...m });
      if (lt < tm) FM().stetho(ctx, 470, 1420, 0.7, 0.4);
      else FM().stetho(ctx, 360, 1760 - 30, 0.7, 1.4);
      hicChar(ctx, { ...C8, t: lt, expr: 'worried', armL: 0.2, armR: 0.2 }, lt, 40);
      if (lt > tm) T().emanata(ctx, F(D8, 'face')[0] + 180, F(D8, 'face')[1] - 120, '...', { q: seg(lt, tm, tm + 0.3), t: lt, s: 0.55, color: '#1c1a20' });
    },
  });

  // ====================================================================== 9
  const C9 = { ...CHARLES, x: 540, y: 1800, s: 1.2 };
  S.scenes.push({
    id: 'twist', trans: { type: 'pull', dur: 0.3 },
    text: 'Ternyata, cegukannya tak pernah berhenti, tapi hidupnya jalan terus.',
    shots: (sc) => [{ t: 0, ...at(F(C9, 'face')), zoom: 1.5 }, { t: sc.wt('hidupnya') - 0.1, ...at(F(C9, 'bust')), zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('hidupnya');
      if (lt < th - 0.1) farm(ctx, lt);
      else T().sunburst(ctx, 540, 1200, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const m = act(lt, [[0, { expr: 'worried', armL: 0.2, armR: 0.2, headScale: 1.1 }], [th - 0.1, { expr: 'laugh', armL: 2.6, armR: 2.6, headScale: 1.1, jump: 40, _d: 0.15 }], [th + 0.35, { jump: 0 }]]);
      hicChar(ctx, { ...C9, t: lt, ...m, shadow: lt < th - 0.1 }, lt, 40);
    },
  });

  // ====================================================================== 10
  S.scenes.push({
    id: 'family', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Dia menikah dua kali dan punya delapan anak.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.15 }, { t: sc.wt('delapan') - 0.1, x: 540, y: 1060, zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      ctx.fillStyle = '#c9a77a'; ctx.fillRect(-400, -400, 1880, 2700);
      for (let x = -400; x < 1500; x += 120) root.D.line(ctx, x, -400, x, 2300, 'rgba(90,60,30,.18)', 6);
      const kids = Math.round(8 * clamp(seg(lt, sc.wt('delapan') - 0.2, sc.wt('delapan') + 0.6)));
      FM().portrait(ctx, 540, 1000, 1.05, { t: lt, kids });
      const q = pop(lt, sc.wt('delapan') - 0.05);
      if (q > 0) root.D.label(ctx, '8 ANAK', 540, 620, { size: 96, color: '#ffffff', scale: q, alpha: clamp(q) });
      const q2 = pop(lt, sc.wt('dua') - 0.05);
      if (q2 > 0) root.D.label(ctx, '♥ ×2', 800, 1310, { size: 72, color: '#e0303a', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 11
  const C11 = { ...CHARLES, x: 540, y: 1780, s: 1.2 };
  S.scenes.push({
    id: 'quiet', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Konon, dia belajar teknik napas supaya cegukannya tak terdengar.',
    shots: (sc) => [{ t: 0, ...at(F(C11, 'bust')), zoom: 1.3 }, { t: sc.wt('terdengar') - 0.1, ...at(F(C11, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tn = sc.wt('napas'), td = sc.wt('terdengar');
      farm(ctx, lt, { sky: ['#e2875a', '#f2b980', '#f7dfb0'], sunX: 220, sunY: 980 });
      const breathe = Math.sin(lt * 2.5) * 0.5 + 0.5;
      const m = act(lt, [[0, { expr: 'calm', armL: 0.3, armR: 0.3 }], [tn - 0.1, { expr: 'calm', armL: -0.3, armR: 1.2 }], [td - 0.1, { expr: 'smirk', armR: 2.3, point: 1 }]]);
      hicChar(ctx, { ...C11, t: lt, ...m, squash: 1 + (lt > tn ? breathe * 0.05 : 0) }, lt, 40, { amp: lt > td ? 0.35 : 1, text: lt > td ? 'hik' : 'HIK!', bs: lt > td ? 0.6 : 0.95 });
      const q = pop(lt, td - 0.05);
      if (q > 0) root.D.label(ctx, 'SSST…', 540, F(C11, 'face')[1] - 300, { size: 64, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 12
  const O12 = { ...OLD, x: 540, y: 1720, s: 1.0 };
  S.scenes.push({
    id: 'count', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Totalnya diperkirakan 430 juta kali cegukan.',
    shots: () => [{ t: 0, x: 540, y: 1220, zoom: 1.08, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const t4 = sc.wt('430');
      ctx.fillStyle = '#1f2a3a'; ctx.fillRect(-400, -400, 1880, 2700);
      T().speedLines(ctx, 540, 1000, { t: lt, alpha: 0.12, color: '#ffffff', rIn: 420 });
      const v = 430e6 * ease.inOutCubic(seg(lt, 0.1, t4 + 0.5));
      FM().counter(ctx, 540, 930, 1.0, { value: v, label: '± CEGUKAN' });
      hicChar(ctx, { ...O12, t: lt, expr: lt > t4 ? 'shock' : 'smile', eyeScale: lt > t4 ? 1.4 : 1, armL: 0.3, armR: 0.3, shadow: false }, lt, 20);
    },
  });

  // ====================================================================== 13
  const O13 = { ...OLD, hat: undefined, x: 340, y: 1780, s: 1.0 };
  S.scenes.push({
    id: 'record', trans: { type: 'pull', dur: 0.3 },
    text: 'Rekor dunia: cegukan terlama.',
    shots: () => [{ t: 0, x: 540, y: 1360, zoom: 1.15, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      FM().studio(ctx, { t: lt, floor: 1300 });
      const q = ease.outBack(seg(lt, sc.wt('rekor') - 0.1, sc.wt('rekor') + 0.3));
      if (q > 0) FM().cert(ctx, 740, 1180, 0.62 * q, { rot: 0.05 });
      hicChar(ctx, { ...O13, t: lt, expr: 'laugh', armR: 1.6, armL: 0.3, look: 1 }, lt, 20);
      if (lt > sc.wt('rekor')) T().emanata(ctx, 740, 920, '✦', { q: seg(lt, sc.wt('rekor'), sc.wt('rekor') + 0.3), t: lt, s: 0.5, color: '#ffd23f' });
    },
  });

  // ====================================================================== 14
  const O14 = { ...OLD, x: 540, y: 1780, s: 1.15 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Lalu tahun 1990, setelah 68 tahun, cegukannya berhenti sendiri. Tanpa *obat*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1180, zoom: 1.0 }, { t: sc.wt('berhenti') - 0.1, ...at(F(O14, 'face')), zoom: 1.55 }, { t: sc.wt('obat') - 0.12, ...at(F(O14, 'bust')), zoom: 1.25, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const ty = sc.wt('1990'), tb = sc.wt('berhenti'), to = sc.wt('obat');
      farm(ctx, lt, { sky: ['#f2b980', '#f7dfb0', '#fbf0d6'], sunX: 860, sunY: 420 });
      const yr = Math.round(lerp(1922, 1990, ease.inOutCubic(seg(lt, 0.1, ty + 0.4))));
      if (lt < tb) FM().calendar(ctx, 540, 820, 0.85, { year: yr, rot: Math.sin(lt * 20) * 0.03 * (yr < 1990 ? 1 : 0) });
      const stopped = lt > tb - 0.05;
      const m = act(lt, [[0, { expr: 'worried', armL: 0.2, armR: 0.2, headScale: 1 }], [tb - 0.05, { expr: 'shock', eyeScale: 1.5, headScale: 1.3, armL: 0.2, armR: 0.2, _d: 0.12 }], [to - 0.12, { expr: 'laugh', laugh: true, armL: 2.8, armR: 2.8, headScale: 1.15, jump: 50, _d: 0.14 }], [to + 0.3, { jump: 0 }]]);
      hicChar(ctx, { ...O14, t: lt, ...m }, lt, stopped ? 0 : 20);
      if (stopped && lt < to - 0.1) T().emanata(ctx, F(O14, 'face')[0] + 190, F(O14, 'face')[1] - 150, '?!', { q: seg(lt, tb, tb + 0.25), t: lt, s: 0.6 });
      if (lt > to - 0.12) T().burst(ctx, 540, F(O14, 'face')[1] - 300, 120, { scale: pop(lt, to - 0.12, 0.2), text: 'SEMBUH!', size: 46, color: '#ffd23f' });
    },
  });

  // hiccup "pops" at the beat times of each hiccuping scene (period 60/n, beats at k·per − PH)
  const beats = (scene, n, from = 0, to = 9, gain = 0.4) => {
    const per = 60 / n, out = [];
    for (let k = 1; k < 12; k++) { const tt = k * per - PH; if (tt >= from && tt <= to) out.push({ scene, at: tt, type: 'pop', gain }); }
    return out;
  };
  S.sfx = [
    ...beats('hook', 40), ...beats('who', 40, 0, 3, 0.3),
    { scene: 'pig', word: 'mengangkat', type: 'thump', gain: 0.7 },
    { scene: 'fall', word: 'jatuh', type: 'boom', gain: 0.6 },
    { scene: 'fall', word: 'cegukan', type: 'boing', gain: 0.6 },
    ...beats('rate', 40, 0, 4, 0.35),
    { scene: 'cures', word: 'kantong', type: 'pop', gain: 0.6 },
    { scene: 'cures', word: 'air', type: 'pop', gain: 0.6 },
    { scene: 'cures', word: 'terbalik', type: 'slideDown', gain: 0.5 },
    { scene: 'letters', at: 0.1, type: 'pops', dur: 1.2, gain: 0.45 },
    { scene: 'doctors', word: 'menyerah', type: 'slideDown', gain: 0.5 },
    { scene: 'twist', word: 'hidupnya', type: 'chime', gain: 0.5 },
    { scene: 'family', word: 'delapan', type: 'pops', dur: 0.8, gain: 0.5 },
    { scene: 'count', at: 0.1, type: 'tick', gain: 0.5 },
    { scene: 'count', word: '430', type: 'pop' },
    { scene: 'record', word: 'rekor', type: 'chime', gain: 0.5 },
    { scene: 'punch', word: 'berhenti', type: 'scratch', gain: 0.6 },
    { scene: 'punch', word: 'obat', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', who: 'light', pig: 'action', fall: 'tense', rate: 'light', cures: 'action', letters: 'light', doctors: 'tense', twist: 'light', family: 'light', quiet: 'calm', count: 'action', record: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
