/* =========================================================================
 * stories/cow-id.js — "Sapi yang Difitnah Membakar Chicago" (character-driven)
 * Facts: the Great Chicago Fire began on 8 Oct 1871 in or near the barn of
 * Patrick & Catherine O'Leary (DeKoven Street); it burned ~2 days and left
 * ~100,000 people homeless. Newspapers blamed Mrs O'Leary's cow (kicking over a
 * lantern during milking); she became a national scapegoat and said she was
 * already in bed. In 1893 reporter Michael Ahern admitted he and other
 * reporters had made the cow story up because it made colourful copy. In 1997
 * the Chicago City Council officially exonerated Mrs O'Leary and her cow. The
 * real cause is unknown. Fire kept comic-safe; nobody is shown hurt.
 * Music: house track (STYLE.music.curious). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const K = () => root.D.chicago, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const cow = (ctx, o) => K().cow(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  // same geometry as D.chicago.focus, but usable in shots (packs aren't loaded when the timeline is built)
  const CF = (o, part = 'body') => { const s = o.s || 1, d = o.flip ? -1 : 1, y = o.y - (o.jump || 0); return part === 'head' ? [o.x + d * 200 * s, y - 360 * s] : [o.x + d * 40 * s, y - 280 * s]; };
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const MRS = { robe: '#3f6a4a', trim: '#e8dcc0', hat: 'bonnet', seed: 61 };
  const REPORTER = { robe: '#4a4a5a', trim: '#2a2a30', hat: 'bowler', mustache: true, seed: 62 };
  const REPORTER2 = { robe: '#5a4a3a', trim: '#2a1a10', hat: 'bowler', beard: true, seed: 63 };
  const AHERN = { robe: '#3a3a4a', trim: '#1c1a20', hat: 'bowler', glasses: true, mustache: true, tie: '#8a2a2a', seed: 64 };
  const FIREMAN = { robe: '#2a3a6a', trim: '#e8c547', hat: 'fireman', mustache: true, seed: 65 };
  const NEWSBOY = { robe: '#6a5a3a', trim: '#3a2a1a', hat: 'worker', seed: 66 };
  const ALDER = { robe: '#2f3a4a', trim: '#1c1a20', tie: '#a8323e', glasses: true, seed: 67 };

  const S = {
    ...root.STYLE.base(),
    id: 'cow-id', lang: 'id', title: 'Sapi yang Difitnah Membakar Chicago',
    packs: ['light', 'toon', 'chicago'], voMode: 'continuous', vo: root.VO && root.VO['cow-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '60,40,40', shade: '#e4d4cc' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const street = (ctx, lt, o = {}) => K().street(ctx, { t: lt, ground: GY, ...o });

  // ====================================================================== 1
  const C1 = { x: 470, y: 1640, s: 1.0 };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1871, seekor sapi dituduh membakar sebuah kota.',
    shots: (sc) => [{ t: 0, ...at(CF(C1, 'head')), zoom: 1.5 }, { t: sc.wt('membakar') - 0.1, ...at(CF(C1, 'body')), zoom: 1.05, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('membakar'), td = sc.wt('dituduh');
      const fire = ease.outCubic(seg(lt, tm - 0.1, tm + 0.8));
      street(ctx, lt, { night: true, fire });
      const c = act(lt, [[0, { expr: 'innocent', squash: 1, jump: 0 }], [td - 0.05, { expr: 'shock', squash: 1.1, jump: 40, _d: 0.12 }], [td + 0.3, { jump: 0, squash: 0.96 }]]);
      cow(ctx, { ...C1, t: lt, ...c, look: lt > tm ? -0.8 : 0.3 });
      if (lt > td) T().emanata(ctx, CF(C1, 'head')[0] + 40, CF(C1, 'head')[1] - 190, '?!', { q: seg(lt, td, td + 0.25), t: lt, s: 0.7 });
    },
  });

  // ====================================================================== 2
  const FM = { ...FIREMAN, x: 540, y: 1740, s: 1.1 };
  S.scenes.push({
    id: 'fire', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Kebakaran Besar Chicago menyala dua hari,',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.0 }, { t: sc.wt('dua') - 0.1, ...at(F(FM, 'bust')), zoom: 1.35, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dua');
      street(ctx, lt, { night: true, fire: 1, scroll: lt * 60 });
      const run = lt > td - 0.1;
      char(ctx, { ...FM, t: lt * 1.4, walk: true, expr: run ? 'scream' : 'panic', jaw: 1.6, eyeScale: 1.4, armL: 2.7, armR: 2.7, jump: Math.abs(Math.sin(lt * 9)) * 30, sweat: 1, headScale: run ? 1.2 : 1 });
      const q = pop(lt, td - 0.05);
      if (q > 0) root.D.label(ctx, '2 HARI', 540, F(FM, 'face')[1] - 280, { size: 90, color: '#ffd23f', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 3
  const FAM = [{ robe: '#6a5a4a', trim: '#3a2a1a', hat: 'worker', beard: true, seed: 71, x: 320, y: 1760, s: 0.95 }, { robe: '#8a4a5a', trim: '#e8dcc0', hat: 'bonnet', seed: 72, x: 560, y: 1780, s: 0.92 }, { robe: '#4a6a8a', trim: '#e8c547', hat: 'worker', seed: 73, x: 770, y: 1800, s: 0.7 }];
  S.scenes.push({
    id: 'homeless', trans: { type: 'cut' },
    text: 'dan sekitar seratus ribu orang kehilangan rumah.',
    shots: (sc) => [{ t: 0, x: 560, y: F(FAM[1], 'bust')[1] + 20, zoom: 1.4 }, { t: sc.wt('kehilangan') - 0.1, x: 560, y: F(FAM[1], 'bust')[1], zoom: 1.55 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('seratus'), tk = sc.wt('kehilangan');
      street(ctx, lt, { fire: 0.25, sky: undefined });
      ctx.fillStyle = 'rgba(80,60,60,.35)'; ctx.fillRect(-400, -400, 1880, 2700);
      FAM.forEach((f, i) => {
        const sad = lt > tk - 0.1;
        char(ctx, { ...f, t: lt + i, expr: sad ? 'cry' : 'worried', armL: 0.6, armR: 0.6, squash: sad ? 0.94 : 1, tilt: sad ? 0.12 : 0 });
        // bundle on a stick
        const [hx, hy] = F(f, 'face'); root.D.line(ctx, f.x + 50 * f.s, hy + 120 * f.s, f.x + 140 * f.s, hy - 40 * f.s, root.D.INK, 8 * f.s);
        root.D.ell(ctx, f.x + 150 * f.s, hy - 40 * f.s, 46 * f.s, 38 * f.s); root.D.fs(ctx, ['#c94a3a', '#3a7ac4', '#e8c547'][i], root.D.INK, 5);
      });
      const q = pop(lt, tr - 0.05);
      if (q > 0) root.D.label(ctx, '± 100.000 ORANG', 560, F(FAM[1], 'face')[1] - 230, { size: 56, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 4
  const M4 = { ...MRS, x: 300, y: 1780, s: 1.0 };
  S.scenes.push({
    id: 'barn', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Apinya diduga berawal dari kandang keluarga O’Leary.',
    say: 'Apinya diduga berawal dari kandang keluarga O’Liri.',
    shots: (sc) => [{ t: 0, x: 600, y: 1150, zoom: 0.95 }, { t: sc.wt('keluarga') - 0.1, x: 470, y: F(M4, 'bust')[1] - 80, zoom: 1.2 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kandang'), tf = sc.wt('keluarga');
      street(ctx, lt, { night: true });
      K().barn(ctx, { x: 640, base: 1500, s: 1.15, t: lt, fire: ease.outCubic(seg(lt, tk - 0.2, tk + 0.8)) * 0.8 });
      const m = act(lt, [[0, { expr: 'worried', armL: 0.3, armR: 0.3 }], [tf - 0.1, { expr: 'shock', armL: 2.6, armR: 2.6, eyeScale: 1.5, headScale: 1.2, jump: 40, _d: 0.12 }], [tf + 0.3, { jump: 0 }]]);
      const slide = ease.outBack(seg(lt, tf - 0.5, tf - 0.1));
      if (slide > 0) char(ctx, { ...M4, x: lerp(-200, M4.x, slide), t: lt, ...m, look: 1 });
      const q = pop(lt, tf - 0.05);
      if (q > 0) root.D.label(ctx, 'KANDANG O’LEARY', 520, 760, { size: 64, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 5
  const NB = { ...NEWSBOY, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'blame', trans: { type: 'pull', dur: 0.3 },
    text: 'Koran-koran langsung menunjuk satu tersangka:',
    shots: (sc) => [{ t: 0, ...at(F(NB, 'bust')), zoom: 1.3 }, { t: sc.wt('tersangka') - 0.1, ...at(F(NB, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menunjuk');
      street(ctx, lt, { fire: 0 });
      const m = act(lt, [[0, { expr: 'scream', jaw: 1.6, armL: 2.4, armR: 0.4 }], [tm - 0.1, { expr: 'scream', armR: 2.0, point: 1, armL: 2.4, headScale: 1.15, _d: 0.12 }]]);
      char(ctx, { ...NB, t: lt, ...m, jump: Math.abs(Math.sin(lt * 7)) * 20 });
      K().paper(ctx, { x: NB.x - 150, y: NB.y - 400, s: 0.32, rot: -0.2, headline: 'API!', masthead: 'CHICAGO' });
      if (lt > tm) T().emanata(ctx, NB.x + 200, F(NB, 'face')[1] - 120, '!!', { q: seg(lt, tm, tm + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 6
  const C6 = { x: 470, y: 1660, s: 1.0 };
  S.scenes.push({
    id: 'cow', trans: { type: 'cut' },
    text: 'sapi milik Nyonya O’Leary.',
    say: 'sapi milik Nyonya O’Liri.',
    shots: () => [{ t: 0, x: 560, y: CF(C6, 'body')[1] - 60, zoom: 1.45, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      // police line-up wall
      ctx.fillStyle = '#8a8f96'; ctx.fillRect(-400, -400, 1880, 2700);
      for (let k = 0; k < 10; k++) { const y = 1660 - k * 70; root.D.line(ctx, -400, y, 1480, y, 'rgba(30,30,40,.5)', 4); root.D.label(ctx, `${k * 50}`, 60, y - 16, { size: 22, color: '#2a2a30', stroke: false }); }
      ctx.fillStyle = '#5a5f66'; ctx.fillRect(-400, 1660, 1880, 900);
      cow(ctx, { ...C6, t: lt, expr: lt > 0.6 ? 'shock' : 'innocent', look: 0, shake: lt > 0.6 ? 0.3 : 0 });
      // placard
      ctx.beginPath(); ctx.rect(560, 1290, 260, 120); root.D.fs(ctx, '#1c1a20', '#f4f0e6', 6); root.D.label(ctx, 'NO. 1871', 690, 1350, { size: 40, color: '#f4f0e6', stroke: false });
      const q = pop(lt, 0.05);
      if (q > 0) root.D.label(ctx, 'TERSANGKA', 560, 1040, { size: 96, color: '#d8333a', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 7
  const M7 = { ...MRS, x: 300, y: 1760, s: 0.95 }, C7 = { x: 600, y: 1700, s: 0.9 };
  S.scenes.push({
    id: 'story', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Katanya, saat diperah, sapi itu menendang lentera.',
    shots: (sc) => [{ t: 0, x: 500, y: 1500, zoom: 1.35 }, { t: sc.wt('menendang') - 0.1, x: 490, y: 1520, zoom: 1.32, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('menendang'), tl = sc.wt('lentera');
      K().barn(ctx, { interior: true, night: true, floor: 1300, t: lt, glow: [200, 1500] });
      ctx.fillStyle = 'rgba(160,110,60,.18)'; ctx.fillRect(-400, -400, 1880, 2700); // "katanya" sepia tint
      const kick = Math.max(0, Math.sin(Math.PI * seg(lt, tk - 0.1, tk + 0.35)));
      const tip = ease.outCubic(seg(lt, tk + 0.05, tk + 0.4)) * 1.4;
      cow(ctx, { ...C7, t: lt, expr: lt > tk - 0.1 ? 'smug' : 'neutral', kick, look: -0.6, flip: false });
      K().lantern(ctx, 180, 1720, 0.8, { t: lt, tip: -tip });
      char(ctx, { ...M7, t: lt, expr: lt > tl ? 'shock' : 'smile', eyeScale: lt > tl ? 1.5 : 1, armL: 1.2, armR: 1.4, noLegs: true });
      ctx.beginPath(); ctx.rect(M7.x - 50, M7.y - 40, 100, 30); root.D.fs(ctx, '#7a5a3a', root.D.INK, 5); // stool
      if (tip > 0.5) K().flames(ctx, 120, 1730, 160, 140 * clamp(tip - 0.4), lt);
      root.D.label(ctx, 'VERSI KORAN', 500, 1210, { size: 56, color: '#f2e6c8', stroke: true, alpha: seg(lt, 0, 0.3) });
    },
  });

  // ====================================================================== 8
  const M8 = { ...MRS, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'scape', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Nyonya O’Leary dicaci satu negeri.',
    say: 'Nyonya O’Liri dicaci satu negeri.',
    shots: (sc) => [{ t: 0, ...at(F(M8, 'bust')), zoom: 1.25 }, { t: sc.wt('dicaci') - 0.1, ...at(F(M8, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tc = sc.wt('dicaci');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#5a4a5a', c2: '#4a3a4a', spin: 0.1 });
      // fingers point in from every side + flying papers
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + 0.3, q = ease.outBack(seg(lt, tc - 0.1 + k * 0.05, tc + 0.2 + k * 0.05));
        if (q <= 0) continue;
        const r0 = lerp(700, 330, q), fy = F(M8, 'face')[1], x = 540 + Math.cos(a) * r0, y = fy + 60 + Math.sin(a) * r0 * 1.25;
        ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI);
        root.D.line(ctx, -200, 0, 0, 0, root.D.INK, 46); root.D.line(ctx, -200, 0, 0, 0, '#4a4a5a', 34);
        root.D.ell(ctx, 14, 0, 20, 20); root.D.fs(ctx, '#fbf8f0', root.D.INK, 5); root.D.line(ctx, 20, 0, 60, 0, root.D.INK, 14); root.D.line(ctx, 20, 0, 60, 0, '#fbf8f0', 6);
        ctx.restore();
      }
      const m = act(lt, [[0, { expr: 'worried', squash: 1, armL: 0.3, armR: 0.3 }], [tc - 0.1, { expr: 'cry', squash: 0.9, armL: 2.4, armR: 2.4, headScale: 1.15, _d: 0.2 }]]);
      char(ctx, { ...M8, t: lt, ...m, shake: lt > tc ? 0.3 : 0, shadow: false });
    },
  });

  // ====================================================================== 9
  const M9 = { ...MRS, hat: 'bonnet', x: 540, y: 1600, s: 1.0 };
  S.scenes.push({
    id: 'bed', trans: { type: 'pull', dur: 0.3 },
    text: 'Padahal dia bilang, malam itu dia sudah tidur.',
    shots: (sc) => [{ t: 0, x: 520, y: 1250, zoom: 1.3 }, { t: sc.wt('tidur') - 0.1, x: 520, y: 1120, zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tidur');
      ctx.fillStyle = '#3a3a5a'; ctx.fillRect(-400, -400, 1880, 2700);
      ctx.beginPath(); ctx.rect(430, 700, 260, 240); root.D.fs(ctx, '#1e2550', root.D.INK, 8); root.D.ell(ctx, 640, 750, 22, 22); ctx.fillStyle = '#f4f1dc'; ctx.fill();
      root.D.line(ctx, 560, 700, 560, 940, root.D.INK, 6); root.D.line(ctx, 430, 820, 690, 820, root.D.INK, 6);
      ctx.fillStyle = '#4a3a2a'; ctx.fillRect(-400, 1500, 1880, 1200);
      // bed
      ctx.beginPath(); ctx.rect(200, 1280, 660, 260); root.D.fs(ctx, '#8a5a32', root.D.INK, 6);
      ctx.beginPath(); ctx.rect(180, 1100, 60, 440); root.D.fs(ctx, '#7a4a28', root.D.INK, 6);
      char(ctx, { ...M9, x: 380, y: 1430, s: 0.85, t: lt, expr: 'sleepy', noLegs: true, tilt: -1.35, shadow: false, armL: 0, armR: 0 });
      ctx.beginPath(); ctx.roundRect(300, 1200, 540, 200, 40); root.D.fs(ctx, '#e8dcc0', root.D.INK, 6); // blanket over the body
      for (let k = 0; k < 4; k++) root.D.line(ctx, 340 + k * 120, 1210, 380 + k * 120, 1390, 'rgba(160,60,60,.35)', 10);
      T().emanata(ctx, 460, 1060, 'Zzz', { q: seg(lt, 0.1, 0.4), t: lt, s: 0.45, color: '#ffffff' });
      // the cow peeks through the window, innocent
      const pk = ease.outBack(seg(lt, tt - 0.3, tt + 0.1));
      if (pk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(430, 700, 260, 240); ctx.clip(); cow(ctx, { x: 410, y: lerp(1400, 1140, pk), s: 0.75, t: lt, expr: 'innocent', look: -0.5, shadow: false }); ctx.restore(); }
    },
  });

  // ====================================================================== 10
  const AH = { ...AHERN, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'confess', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Dua puluh dua tahun kemudian, wartawan Michael Ahern mengaku:',
    say: 'Dua puluh dua tahun kemudian, wartawan Maikel Ahern mengaku:',
    shots: (sc) => [{ t: 0, x: 540, y: F(AH, 'bust')[1] - 60, zoom: 1.3 }, { t: sc.wt('mengaku') - 0.1, ...at(F(AH, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('michael'), tg = sc.wt('mengaku');
      K().newsroom(ctx, { floor: 1300 });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.3, armR: 0.3 }], [tg - 0.1, { expr: 'worried', armR: 2.6, headScale: 1.15, tilt: 0.1, _d: 0.14 }]]);
      char(ctx, { ...AH, t: lt, ...m, sweat: lt > tg ? 1 : 0 });
      const q1 = pop(lt, 0.1), q2 = pop(lt, tm - 0.05);
      if (q1 > 0) root.D.label(ctx, '1893', 540, F(AH, 'face')[1] - 380, { size: 84, color: '#ffd23f', scale: q1, alpha: clamp(q1) });
      if (q2 > 0) root.D.label(ctx, 'MICHAEL AHERN', 540, F(AH, 'face')[1] - 250, { size: 62, color: '#ffffff', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 11
  const R1 = { ...REPORTER, x: 330, y: 1740, s: 1.0 }, R2 = { ...REPORTER2, x: 760, y: 1740, s: 1.0, flip: true };
  S.scenes.push({
    id: 'madeup', trans: { type: 'cut' },
    text: 'cerita sapi itu dikarang para wartawan.',
    shots: (sc) => [{ t: 0, x: 540, y: F(R1, 'bust')[1] - 60, zoom: 1.15 }, { t: sc.wt('wartawan') - 0.1, x: 540, y: F(R1, 'bust')[1] - 230, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('dikarang'), tw = sc.wt('wartawan');
      K().newsroom(ctx, { floor: 1300, desk: [540, 1560] });
      // the cow glares in through the window
      const pk = ease.outBack(seg(lt, tw - 0.3, tw + 0.1));
      if (pk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(330, 320, 420, 520); ctx.clip(); cow(ctx, { x: 420, y: lerp(1300, 1020, pk), s: 0.85, t: lt, expr: 'angry', look: 0, shadow: false }); ctx.restore(); }
      for (const [o, sd] of [[R1, 1], [R2, -1]]) char(ctx, { ...o, t: lt + sd, expr: lt > tk - 0.1 ? 'laugh' : 'smirk', laugh: lt > tk - 0.1, armR: 1.4, armL: 0.3, look: sd });
      const q = pop(lt, tk - 0.05);
      if (q > 0) root.D.label(ctx, 'DIKARANG!', 540, 1060, { size: 90, color: '#d8333a', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 12
  const R12 = { ...REPORTER, x: 380, y: 1800, s: 1.1 };
  S.scenes.push({
    id: 'why', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Ternyata, alasannya sederhana: cerita sapi bikin berita lebih seru.',
    shots: () => [{ t: 0, x: 560, y: 1330, zoom: 1.05, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('seru'), tb = sc.wt('bikin');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const q = ease.outBack(seg(lt, 0.05, 0.45));
      K().paper(ctx, { x: 720, y: 1000, s: 0.62 * q, rot: 0.06, masthead: 'CHICAGO TIMES', headline: 'SAPI BIKIN ONAR!', picture: (c) => cow(c, { x: -60, y: 120, s: 0.5, t: lt, expr: 'smug', shadow: false }) });
      char(ctx, { ...R12, t: lt, expr: lt > ts - 0.1 ? 'laugh' : 'smug', laugh: lt > ts - 0.1, armR: 2.2, point: 1, look: 0.8, headScale: 1.1, shadow: false });
      if (lt > tb) for (let k = 0; k < 3; k++) T().emanata(ctx, 820 + k * 70, 560 - k * 30, '$', { q: seg(lt, tb + k * 0.1, tb + 0.25 + k * 0.1), t: lt + k, s: 0.45, color: '#3fae4a' });
    },
  });

  // ====================================================================== 13
  const C13 = { x: 470, y: 1700, s: 0.95 };
  S.scenes.push({
    id: 'unknown', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Penyebab asli kebakarannya sampai sekarang tidak diketahui.',
    shots: (sc) => [{ t: 0, ...at(CF(C13, 'body')), zoom: 1.25 }, { t: sc.wt('tidak') - 0.1, x: CF(C13, 'body')[0], y: CF(C13, 'body')[1] - 120, zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tidak');
      street(ctx, lt, { fire: 0, sky: ['#9aa4ae', '#c8c8c0', '#e8dcc8'] });
      ctx.fillStyle = 'rgba(60,50,50,.3)'; ctx.fillRect(-400, -400, 1880, 2700);
      cow(ctx, { ...C13, t: lt, expr: lt > tt ? 'neutral' : 'innocent', look: 0.4, tilt: lt > tt ? Math.sin(lt * 3) * 0.12 : 0 });
      const q = pop(lt, tt - 0.05);
      if (q > 0) root.D.label(ctx, '?', CF(C13, 'head')[0], CF(C13, 'head')[1] - 260, { size: 240, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 14
  const AL = { ...ALDER, x: 280, y: 1760, s: 1.05 }, C14 = { x: 860, y: 1800, s: 0.8, flip: true };
  S.scenes.push({
    id: 'council', trans: { type: 'pull', dur: 0.3 },
    text: 'Tahun 1997, dewan kota Chicago resmi menyatakan Nyonya O’Leary dan sapinya tidak bersalah.',
    say: 'Tahun 1997, dewan kota Chicago resmi menyatakan Nyonya O’Liri dan sapinya tidak bersalah.',
    shots: (sc) => [{ t: 0, x: 500, y: 1330, zoom: 1.1 }, { t: sc.wt('tidak') - 0.1, x: 580, y: F(AL, 'bust')[1] - 60, zoom: 1.1, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tidak'), tb = sc.wt('bersalah');
      K().council(ctx, { floor: 1300 });
      const hit = Math.max(0, Math.sin(Math.PI * seg(lt, tb - 0.15, tb + 0.15)));
      const m = act(lt, [[0, { expr: 'calm', armR: 1.2 }], [tt - 0.1, { expr: 'smile', armR: 2.3, headScale: 1.1, _d: 0.14 }]]);
      char(ctx, { ...AL, t: lt, ...m });
      ctx.beginPath(); ctx.rect(AL.x + 140, AL.y - 300, 200, 300); root.D.fs(ctx, '#5a3a22', root.D.INK, 6); // lectern
      K().gavel(ctx, AL.x + 230, AL.y - 330, 0.9, { hit });
      const cin = ease.outBack(seg(lt, tt - 0.4, tt));
      if (cin > 0) cow(ctx, { ...C14, x: lerp(1400, C14.x, cin), t: lt, expr: lt > tb ? 'innocent' : 'neutral', halo: seg(lt, tb, tb + 0.3), blush: lt > tb ? 1 : 0 });
      const q1 = pop(lt, 0.1), q2 = pop(lt, tb - 0.05);
      if (q1 > 0) root.D.label(ctx, '1997', 540, 880, { size: 84, color: '#ffd23f', scale: q1, alpha: clamp(q1) });
      if (q2 > 0) root.D.label(ctx, 'TIDAK BERSALAH', 540, 1000, { size: 80, color: '#3fae4a', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 15
  const C15 = { x: 470, y: 1700, s: 1.05 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Butuh seratus dua puluh enam tahun untuk membersihkan nama seekor *sapi*.',
    shots: (sc) => [{ t: 0, ...at(CF(C15, 'body')), zoom: 1.1 }, { t: sc.wt('sapi') - 0.12, ...at(CF(C15, 'head')), zoom: 1.5, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('sapi'), tb = sc.wt('seratus');
      T().sunburst(ctx, 540, 1100, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const c = act(lt, [[0, { expr: 'neutral', squash: 1, jump: 0 }], [ts - 0.15, { expr: 'smug', squash: 1.1, jump: 40, _d: 0.12 }], [ts + 0.2, { jump: 0, squash: 0.96 }]]);
      cow(ctx, { ...C15, t: lt, ...c, halo: 1, look: 0.1 });
      const q = pop(lt, tb - 0.05);
      if (q > 0) root.D.label(ctx, '126 TAHUN', CF(C15, 'head')[0] - 60, CF(C15, 'head')[1] - 300, { size: 84, color: '#1c1a20', scale: q, alpha: clamp(q) });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'dituduh', type: 'slideUp', gain: 0.6 },
    { scene: 'hook', word: 'membakar', type: 'boom', gain: 0.5 },
    { scene: 'fire', at: 0, type: 'rumble', sceneDur: true, gain: 0.4 },
    { scene: 'homeless', word: 'seratus', type: 'pop', gain: 0.7 },
    { scene: 'barn', word: 'keluarga', type: 'pop' },
    { scene: 'blame', word: 'menunjuk', type: 'pop' },
    { scene: 'cow', at: 0.05, type: 'click', gain: 0.9 },
    { scene: 'cow', at: 0.6, type: 'boing', gain: 0.5 },
    { scene: 'story', word: 'menendang', type: 'clang', gain: 0.5 },
    { scene: 'scape', word: 'dicaci', type: 'chatter', dur: 1.0, gain: 0.5 },
    { scene: 'bed', word: 'tidur', type: 'slideDown', gain: 0.4 },
    { scene: 'confess', word: 'mengaku', type: 'slideDown', gain: 0.5 },
    { scene: 'madeup', word: 'dikarang', type: 'chatter', dur: 0.9, gain: 0.5 },
    { scene: 'why', word: 'seru', type: 'chime', gain: 0.5 },
    { scene: 'unknown', word: 'tidak', type: 'boing', gain: 0.4 },
    { scene: 'council', word: 'bersalah', type: 'thump' },
    { scene: 'council', word: 'bersalah', type: 'chime', offset: 0.1, gain: 0.5 },
    { scene: 'punch', word: 'sapi', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', fire: 'action', homeless: 'calm', barn: 'tense', blame: 'action', cow: 'tense', story: 'light', scape: 'tense', bed: 'calm', confess: 'tense', madeup: 'light', why: 'light', unknown: 'calm', council: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
