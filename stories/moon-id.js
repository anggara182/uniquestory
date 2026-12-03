/* =========================================================================
 * stories/moon-id.js — "Koran yang Menemukan Manusia Kelelawar di Bulan"
 * Facts (the Great Moon Hoax, New York, late August 1835): The Sun ran six
 * articles, supposedly reprinted from the (already defunct) Edinburgh Journal
 * of Science, claiming Sir John Herschel had seen life on the Moon through a
 * giant new telescope at the Cape of Good Hope: forests, bison-like animals,
 * blue one-horned goats, beavers walking on two legs and winged humanoids
 * ("man-bats", Vespertilio-homo). Many readers believed it; The Sun's sales
 * jumped and it became one of the best-selling papers of its day. Herschel
 * knew nothing; he reportedly found it amusing at first, later tiresome. The
 * author was most likely reporter Richard Adams Locke. No formal retraction.
 * Music: house track (STYLE.music.mystery). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const LU = () => root.D.lunar, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));

  const NEWSBOY = { robe: '#6a4a3a', trim: '#3a2a1a', hat: 'newsboy', seed: 101 };
  const EDITOR = { robe: '#2a2a3a', trim: '#c9a227', hat: 'tophat', mustache: true, wide: true, tie: '#a8323e', seed: 102 };
  const LOCKE = { robe: '#3a3040', trim: '#1c1a20', tie: '#2f6a4a', seed: 103 };
  const HERSCHEL = { robe: '#2f3a4a', trim: '#c9a227', beard: true, seed: 104 };
  const GENT = { robe: '#3a4a5a', trim: '#1c1a20', hat: 'tophat', mustache: true, seed: 105 };
  const LADY = { robe: '#8a4a6a', trim: '#f2e6c8', hat: 'bonnet', seed: 106 };
  const MANBAT = { robe: '#7a5a48', trim: '#563c2e', hat: 'batears', seed: 107 };

  const S = {
    ...root.STYLE.base(),
    id: 'moon-id', lang: 'id', title: 'Koran yang Menemukan Manusia Kelelawar di Bulan',
    packs: ['light', 'toon', 'lunar'], voMode: 'continuous', vo: root.VO && root.VO['moon-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.24, tint: '40,40,80', shade: '#d4d8ec' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.mystery };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const GY = 1250;
  const street = (ctx, lt, o = {}) => LU().street(ctx, { t: lt, ground: GY, ...o });
  /** print-shop interior: brick wall, window with the moon, plank floor */
  const shop = (ctx, lt, o = {}) => {
    const fy = o.floor ?? 1300;
    ctx.fillStyle = '#8a3e32'; ctx.fillRect(-500, -500, 2080, fy + 500);
    for (let y = -480; y < fy; y += 44) for (let x = -500 + ((y / 44) % 2) * 50; x < 1600; x += 100) { ctx.strokeStyle = 'rgba(40,10,10,.35)'; ctx.lineWidth = 3; ctx.strokeRect(x, y, 100, 44); }
    ctx.beginPath(); ctx.rect(700, fy - 860, 300, 380); root.D.fs(ctx, '#1d2346', root.D.INK, 8);
    root.D.moon(ctx, 850, fy - 700, 60);
    root.D.line(ctx, 850, fy - 860, 850, fy - 480, '#efe6d2', 8); root.D.line(ctx, 700, fy - 670, 1000, fy - 670, '#efe6d2', 8);
    const g = ctx.createLinearGradient(0, fy, 0, 2400); g.addColorStop(0, '#7a5434'); g.addColorStop(1, '#4a3220'); ctx.fillStyle = g; ctx.fillRect(-500, fy, 2080, 2600);
    for (let k = -10; k < 12; k++) root.D.line(ctx, 540 + k * 50, fy, 540 + k * 240, 2400, 'rgba(30,15,5,.3)', 4);
    root.D.line(ctx, -500, fy, 1580, fy, root.D.INK, 6);
  };
  /** small newspaper held in a character's hands (overhead or reading) */
  const heldPaper = (ctx, o, mode, s2 = 0.28) => {
    const s = o.s || 1, y = o.y - (o.jump || 0);
    if (mode === 'up') LU().paper(ctx, { x: o.x, y: y - 560 * s, s: s2 * s, headline: 'MANUSIA KELELAWAR!', rot: Math.sin((o.t || 0) * 8) * 0.06 });
    else LU().paper(ctx, { x: o.x, y: y - 140 * s, s: s2 * s, headline: 'KEHIDUPAN DI BULAN', rot: 0.02 });
  };
  const manbat = (ctx, o) => { LU().wings(ctx, o.x, o.y - (o.jump || 0), o.s, { t: o.t, flap: o.flap ?? 1 }); char(ctx, { ...MANBAT, ...o }); };

  // ====================================================================== 1
  const NB1 = { ...NEWSBOY, x: 540, y: 1720, s: 1.05 };
  S.scenes.push({
    id: 'hook',
    text: 'Tahun 1835, sebuah koran mengumumkan: ada *manusia kelelawar* di Bulan.',
    shots: (sc) => [{ t: 0, ...at(F(NB1, 'bust')), zoom: 1.35 }, { t: sc.wt('manusia') - 0.1, x: 540, y: 560, zoom: 1.2, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('manusia');
      street(ctx, lt, { night: true, moon: [540, 520, 170] });
      const fly = seg(lt, tm - 0.25, tm + 1.6);
      if (fly > 0 && fly < 1) manbat(ctx, { x: lerp(160, 940, fly), y: 640 + Math.sin(fly * Math.PI * 2) * 40, s: 0.42, t: lt, expr: 'smug', noLegs: true, shadow: false });
      const m = act(lt, [[0, { expr: 'laugh', armL: 2.7, armR: 2.7, jump: 0, headScale: 1 }], [tm - 0.1, { expr: 'scream', jaw: 1.8, eyeScale: 1.5, headScale: 1.2, jump: 40, _d: 0.12 }]]);
      const o = { ...NB1, t: lt, ...m, jump: (m.jump || 0) + Math.abs(Math.sin(lt * 7)) * 18 };
      char(ctx, o); heldPaper(ctx, o, 'up');
    },
  });

  // ====================================================================== 2
  const PM = { ...NEWSBOY, hat: 'worker', robe: '#4a5a6a', x: 900, y: 1720, s: 0.95, flip: true, seed: 108 };
  S.scenes.push({
    id: 'paper', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Koran The Sun di New York memuat enam artikel berturut-turut.',
    say: 'Koran De San di Nyu York memuat enam artikel berturut-turut.',
    shots: (sc) => [{ t: 0, x: 600, y: 1330, zoom: 1.0 }, { t: sc.wt('enam') - 0.1, x: 620, y: 1260, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const te = sc.wt('enam');
      shop(ctx, lt);
      LU().press(ctx, 520, 1680, 1.0, { t: lt, speed: 1.4 });
      const crank = Math.sin(lt * 8.4);
      char(ctx, { ...PM, t: lt, expr: 'laugh', armL: 1.6 + crank * 0.5, armR: 1.4 - crank * 0.4 });
      const n = Math.min(6, Math.floor(seg(lt, te - 0.05, te + 0.9) * 6) + (lt > te - 0.05 ? 1 : 0));
      if (n > 0) { const q = pop(lt, te - 0.05); root.D.label(ctx, `ARTIKEL #${n}`, 600, 880, { size: 84, color: '#ffd23f', scale: q, alpha: clamp(q) }); }
      const qq = pop(lt, 0.1);
      if (qq > 0) root.D.label(ctx, 'THE SUN · NEW YORK', 600, 760, { size: 56, color: '#ffffff', scale: qq, alpha: clamp(qq) });
    },
  });

  // ====================================================================== 3
  const ED3 = { ...EDITOR, x: 540, y: 1780, s: 1.1 };
  S.scenes.push({
    id: 'source', trans: { type: 'cut' },
    text: 'Katanya, dikutip dari jurnal sains di Edinburgh.',
    say: 'Katanya, dikutip dari jurnal sains di Edinbra.',
    shots: (sc) => [{ t: 0, ...at(F(ED3, 'bust')), zoom: 1.3 }, { t: sc.wt('jurnal') - 0.1, x: 540, y: 1150, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jurnal');
      shop(ctx, lt);
      const m = act(lt, [[0, { expr: 'smirk', armR: 1.2, armL: 1.2, tilt: 0 }], [tj - 0.1, { expr: 'smug', armR: 2.6, armL: 1.2, point: 1, tilt: -0.1, headScale: 1.1, _d: 0.14 }]]);
      const o = { ...ED3, t: lt, ...m };
      char(ctx, o);
      const q = pop(lt, tj - 0.1);
      if (q > 0) LU().journal(ctx, 540, 860, 0.62 * q, { rot: Math.sin(lt * 2) * 0.05 });
    },
  });

  // ====================================================================== 4
  const HE4 = { ...HERSCHEL, x: 330, y: 1720, s: 1.05 };
  S.scenes.push({
    id: 'herschel', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Sumbernya astronom ternama, Sir John Herschel, dengan teleskop raksasa di Afrika Selatan.',
    say: 'Sumbernya astronom ternama, Ser Jon Hersyel, dengan teleskop raksasa di Afrika Selatan.',
    shots: (sc) => [{ t: 0, ...at(F(HE4, 'bust')), zoom: 1.4 }, { t: sc.wt('raksasa') - 0.1, x: 560, y: 1180, zoom: 0.85 }],
    draw(ctx, lt, p, sc) {
      const th = sc.wt('herschel'), tr = sc.wt('raksasa'), ta = sc.wt('afrika');
      LU().cape(ctx, { t: lt, ground: 1350, scopeX: 640, scopeS: 0.95, moonX: 860, moonY: 360 });
      const m = act(lt, [[0, { expr: 'smile', armR: 0.3, armL: 0.2 }], [th - 0.1, { expr: 'calm', armR: 2.3, point: 1, look: 1, _d: 0.14 }]]);
      char(ctx, { ...HE4, t: lt, ...m });
      const q = pop(lt, th - 0.05);
      if (q > 0 && lt < tr - 0.1) root.D.label(ctx, 'SIR JOHN HERSCHEL', 360, F(HE4, 'face')[1] - 230, { size: 56, color: '#ffffff', scale: q, alpha: clamp(q) });
      const q2 = pop(lt, ta - 0.05);
      if (q2 > 0) root.D.label(ctx, 'AFRIKA SELATAN', 560, 640, { size: 72, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 5
  S.scenes.push({
    id: 'saw', trans: { type: 'push', dur: 0.32, focus: [540, 960] },
    text: 'Lewat teleskop itu, terlihat hutan, bison, kambing biru bertanduk satu,',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0, creep: 0.04 }, { t: sc.wt('kambing') - 0.1, x: 600, y: 1130, zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bison'), tk = sc.wt('kambing');
      LU().scope(ctx, { t: lt, draw: (c) => {
        const qb = pop(lt, tb - 0.1);
        if (qb > 0) LU().bison(c, 330, 1250, 0.9 * qb, { t: lt });
        const qk = pop(lt, tk - 0.1);
        if (qk > 0) LU().unicorn(c, 640, 1290, 1.0 * qk, { t: lt });
      } });
    },
  });

  // ====================================================================== 6
  S.scenes.push({
    id: 'beaver', trans: { type: 'cut' },
    text: 'berang-berang yang berjalan dengan dua kaki,',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0 }, { t: sc.wt('dua') - 0.1, x: 540, y: 1110, zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dua');
      LU().scope(ctx, { t: lt, draw: (c) => {
        const walkIn = ease.outCubic(seg(lt, 0, td));
        LU().beaver(c, 280, 1280, 0.75, { t: lt + 0.4, walk: 1 });
        LU().beaver(c, lerp(200, 540, walkIn), 1330, 1.05, { t: lt, walk: lt < td ? 1 : 0, wave: lt > td, hat: lt > td ? 'tophat' : null });
        if (lt > td) T().emanata(c, 640, 960, '!', { q: seg(lt, td, td + 0.25), t: lt, s: 0.5 });
      } });
    },
  });

  // ====================================================================== 7
  const MB7 = { x: 540, y: 1340, s: 0.75 };
  S.scenes.push({
    id: 'manbat', trans: { type: 'cut' },
    text: 'dan makhluk bersayap mirip manusia: *manusia kelelawar*.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0 }, { t: sc.wt('manusia', 1) - 0.1, ...at(F(MB7, 'bust')), zoom: 1.6, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('makhluk'), tm = sc.wt('manusia', 1);
      LU().scope(ctx, { t: lt, draw: (c) => {
        for (const [k, x0, y0, x1, y1] of [[0, -100, 600, 300, 1240], [1, 1180, 640, 790, 1250]]) {
          const q = ease.outCubic(seg(lt, tk - 0.1 + k * 0.15, tk + 0.8 + k * 0.15));
          if (q > 0) manbat(c, { x: lerp(x0, x1, q), y: lerp(y0, y1, q), s: 0.55, t: lt + k, expr: 'laugh', noLegs: q < 1, flap: q < 1 ? 1 : 0.2, shadow: false });
        }
        const q = ease.outCubic(seg(lt, tk, tk + 0.9));
        if (q > 0) {
          const m = act(lt, [[0, { expr: 'smile', armR: 2.4, armL: 0.4 }], [tm - 0.1, { expr: 'smug', armR: 2.9, headScale: 1.2, _d: 0.14 }]]);
          manbat(c, { ...MB7, y: lerp(500, MB7.y, q), t: lt, ...m, noLegs: q < 1, flap: q < 1 ? 1 : 0.25, shadow: false });
        }
      } });
    },
  });

  // ====================================================================== 8
  const G8 = { ...GENT, x: 350, y: 1740, s: 1.0 }, L8 = { ...LADY, x: 740, y: 1740, s: 1.0, flip: true };
  S.scenes.push({
    id: 'believe', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Pembaca percaya. Kota heboh.',
    shots: (sc) => [{ t: 0, x: 540, y: F(G8, 'bust')[1], zoom: 1.15 }, { t: sc.wt('heboh') - 0.1, x: 540, y: F(G8, 'bust')[1] + 20, zoom: 1.0, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('percaya'), th = sc.wt('heboh');
      street(ctx, lt);
      const g = act(lt, [[0, { expr: 'neutral', armL: 1.2, armR: 1.2 }], [tp - 0.1, { expr: 'shock', eyeScale: 1.6, headScale: 1.2, jaw: 1.5, _d: 0.12 }]]);
      const og = { ...G8, t: lt, ...g };
      char(ctx, og); heldPaper(ctx, og, 'read', 0.24);
      const l = act(lt, [[0, { expr: 'smile', armL: 1.2, armR: 1.2, lean: 0 }], [th - 0.1, { expr: 'dizzy', lean: 0.45, squash: 0.92, armL: 2.6, armR: 0.3, _d: 0.25 }]]);
      const ol = { ...L8, t: lt, ...l };
      char(ctx, ol); if (lt < th - 0.1) heldPaper(ctx, ol, 'read', 0.24);
      if (lt > th) { T().dizzy(ctx, 700, 1300, { t: lt, r: 90 }); T().emanata(ctx, 350, 1230, '!!', { q: seg(lt, th, th + 0.25), t: lt, s: 0.7 }); }
    },
  });

  // ====================================================================== 9
  const NB9 = { ...NEWSBOY, x: 540, y: 1760, s: 1.05 };
  S.scenes.push({
    id: 'sales', trans: { type: 'pull', dur: 0.3 },
    text: 'Penjualan The Sun meroket, jadi salah satu koran terlaris di zamannya.',
    say: 'Penjualan De San meroket, jadi salah satu koran terlaris di zamannya.',
    shots: (sc) => [{ t: 0, ...at(F(NB9, 'bust')), zoom: 1.3 }, { t: sc.wt('meroket') - 0.1, x: 540, y: 1250, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('meroket'), tl = sc.wt('terlaris');
      street(ctx, lt);
      for (let k = 0; k < 8; k++) { // papers flying off to buyers
        const q = (lt * 1.8 + k / 8) % 1, side = k % 2 ? 1 : -1;
        LU().paper(ctx, { x: 540 + side * (60 + q * 420), y: 1400 - Math.sin(q * Math.PI) * 360, s: 0.14, rot: q * 4 * side, headline: 'BULAN!' });
      }
      const b = Math.abs(Math.sin(lt * 9));
      char(ctx, { ...NB9, t: lt, expr: 'laugh', armL: 2.4 + Math.sin(lt * 9) * 0.4, armR: 2.4 - Math.sin(lt * 9) * 0.4, jump: b * 40 });
      const q = pop(lt, tm - 0.1);
      if (q > 0) LU().chart(ctx, 540, 900, 0.75 * q, { p: seg(lt, tm - 0.1, tm + 0.6) });
      const q2 = pop(lt, tl - 0.1);
      if (q2 > 0) root.D.label(ctx, 'TERLARIS!', 540, 560, { size: 100, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
    },
  });

  // ====================================================================== 10
  const HE10 = { ...HERSCHEL, x: 400, y: 1560, s: 1.0 };
  S.scenes.push({
    id: 'twist', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Masalahnya, Herschel sendiri tidak tahu apa-apa.',
    say: 'Masalahnya, Hersyel sendiri tidak tahu apa-apa.',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 1.0 }, { t: sc.wt('tidak') - 0.1, ...at(F(HE10, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tidak');
      LU().cape(ctx, { t: lt, ground: 1350, scopeX: 640, scopeS: 1.0, moonX: 900, moonY: 330, dome: false });
      const m = act(lt, [[0, { expr: 'calm', look: 1, tilt: 0.25, armR: 1.4, armL: 0.2 }], [tt - 0.1, { expr: 'neutral', look: 0, tilt: 0, eyeScale: 1.3, armR: 0.4, headScale: 1.15, _d: 0.14 }]]);
      char(ctx, { ...HE10, t: lt, ...m });
      if (lt > tt) T().emanata(ctx, 400, F(HE10, 'face')[1] - 170, '?', { q: seg(lt, tt, tt + 0.25), t: lt, s: 0.65 });
    },
  });

  // ====================================================================== 11
  const LO11 = { ...LOCKE, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'truth', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Ternyata, semuanya karangan. Penulisnya diduga wartawan Richard Adams Locke.',
    say: 'Ternyata, semuanya karangan. Penulisnya diduga wartawan Ricard Edams Lok.',
    shots: (sc) => [{ t: 0, ...at(F(LO11, 'bust')), zoom: 1.3 }, { t: sc.wt('penulisnya') - 0.1, ...at(F(LO11, 'bust')), zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('karangan'), tr = sc.wt('richard');
      shop(ctx, lt);
      const scrib = Math.sin(lt * 14) * 0.15;
      const m = act(lt, [[0, { expr: 'smirk', armR: 1.3 + scrib, look: 0.4 }], [tk - 0.1, { expr: 'smug', armR: 2.6, point: 1, look: 0, headScale: 1.12, _d: 0.14 }]]);
      char(ctx, { ...LO11, t: lt, ...m });
      ctx.beginPath(); ctx.rect(220, 1560, 640, 60); root.D.fs(ctx, '#7a5434', root.D.INK, 6); // desk
      ctx.beginPath(); ctx.rect(250, 1620, 580, 320); root.D.fs(ctx, '#5e3e24', root.D.INK, 6);
      ctx.beginPath(); ctx.rect(560, 1520, 160, 46); root.D.fs(ctx, '#f4efe2', root.D.INK, 3);
      if (lt > tk - 0.1) { // stamp
        const k = seg(lt, tk - 0.1, tk + 0.1), s2 = lerp(2, 1, ease.outCubic(k));
        ctx.save(); ctx.translate(540, 1000); ctx.rotate(-0.15); ctx.scale(s2, s2); ctx.globalAlpha = clamp(k * 2) * (lt > tr - 0.1 ? 0.35 : 1);
        ctx.beginPath(); ctx.roundRect(-290, -70, 580, 140, 16); ctx.lineWidth = 14; ctx.strokeStyle = '#e8343c'; ctx.stroke();
        root.D.label(ctx, 'KARANGAN!', 0, 4, { size: 92, color: '#e8343c', stroke: false }); ctx.restore();
      }
      const q = pop(lt, tr - 0.05);
      if (q > 0) root.D.label(ctx, 'RICHARD ADAMS LOCKE', 540, F(LO11, 'face')[1] - 250, { size: 56, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 12
  S.scenes.push({
    id: 'journal', trans: { type: 'cut' },
    text: 'Jurnal Edinburgh itu bahkan sudah lama tutup.',
    say: 'Jurnal Edinbra itu bahkan sudah lama tutup.',
    shots: () => [{ t: 0, x: 540, y: 980, zoom: 1.0, creep: 0.06 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tutup');
      ctx.fillStyle = '#2a2230'; ctx.fillRect(-400, -400, 1880, 2700);
      const g = ctx.createRadialGradient(540, 960, 40, 540, 960, 700); g.addColorStop(0, 'rgba(255,220,160,.25)'); g.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1880, 2700);
      LU().journal(ctx, 540, 960, 1.1, { web: 1, closed: seg(lt, tt - 0.12, tt + 0.1), rot: -0.04 });
      for (let k = 0; k < 10; k++) { const q = (lt * 0.3 + k / 10) % 1; root.D.ell(ctx, 300 + k * 50, 1300 - q * 600, 4, 4); ctx.fillStyle = `rgba(255,240,210,${0.6 * (1 - q)})`; ctx.fill(); }
    },
  });

  // ====================================================================== 13
  const HE13 = { ...HERSCHEL, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'react', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Herschel konon awalnya tertawa… lalu lama-lama kesal.',
    say: 'Hersyel konon awalnya tertawa, lalu lama-lama kesal.',
    shots: (sc) => [{ t: 0, ...at(F(HE13, 'bust')), zoom: 1.3 }, { t: sc.wt('kesal') - 0.1, ...at(F(HE13, 'face')), zoom: 1.65 }],
    draw(ctx, lt, p, sc) {
      const tw = sc.wt('tertawa'), tk = sc.wt('kesal');
      LU().cape(ctx, { t: lt, ground: 1350, scope: false, dome: false, moonX: 820, moonY: 360 });
      const m = act(lt, [[0, { expr: 'neutral', armL: 1.2, armR: 1.2 }], [tw - 0.1, { expr: 'laugh', laugh: true, _d: 0.14 }], [tk - 0.1, { expr: 'angry', laugh: false, flush: 0.8, fume: 1, headScale: 1.15, shake: 0.4, _d: 0.14 }]]);
      const o = { ...HE13, t: lt, ...m };
      char(ctx, o);
      if (lt < tk - 0.1) heldPaper(ctx, o, 'read', 0.24);
      else LU().paper(ctx, { x: 780, y: 1640, s: 0.22, rot: 0.6, headline: 'KEHIDUPAN DI BULAN' }); // tossed aside
    },
  });

  // ====================================================================== 14
  const ED14 = { ...EDITOR, x: 540, y: 1760, s: 1.1 }, NB14 = { ...NEWSBOY, x: 860, y: 1800, s: 0.85, flip: true };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Dan korannya? Tidak pernah minta maaf, malah makin *laris*.',
    shots: (sc) => [{ t: 0, ...at(F(ED14, 'bust')), zoom: 1.3 }, { t: sc.wt('laris') - 0.12, x: 600, y: 1250, zoom: 1.05, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('maaf'), tl = sc.wt('laris');
      shop(ctx, lt);
      for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.rect(130 + k * 12, 1700 - k * 46, 200, 46); root.D.fs(ctx, '#f4efe2', root.D.INK, 4); } // stack of papers
      const m = act(lt, [[0, { expr: 'smirk', armR: 0.6, armL: 0.6 }], [tm - 0.1, { expr: 'smug', armR: -0.4, armL: -0.4, tilt: -0.1, _d: 0.14 }], [tl - 0.12, { expr: 'laugh', laugh: true, armR: 2.7, armL: 2.7, jump: 40, squash: 1.08, _d: 0.12 }]]);
      char(ctx, { ...ED14, t: lt, ...m });
      char(ctx, { ...NB14, t: lt, expr: lt > tl - 0.12 ? 'laugh' : 'smile', armL: 2.5, armR: 2.5, jump: lt > tl - 0.12 ? Math.abs(Math.sin(lt * 9)) * 40 : 0 });
      const q = pop(lt, tl - 0.12, 0.2);
      if (q > 0) {
        LU().chart(ctx, 600, 820, 0.7 * q, { p: 1 });
        root.D.label(ctx, 'LARIS!', 600, 1010, { size: 110, color: '#ffd23f', scale: q, alpha: clamp(q) });
      }
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'manusia', type: 'slideUp', gain: 0.6 },
    { scene: 'hook', word: 'kelelawar', type: 'whoosh', gain: 0.5 },
    { scene: 'paper', at: 0.05, type: 'clacks', sceneDur: true, gain: 0.35 },
    { scene: 'paper', word: 'enam', type: 'pops', dur: 0.9, gain: 0.5 },
    { scene: 'source', word: 'jurnal', type: 'pop' },
    { scene: 'herschel', word: 'herschel', type: 'chime', gain: 0.5 },
    { scene: 'herschel', word: 'raksasa', type: 'thump' },
    { scene: 'saw', word: 'bison', type: 'pop' },
    { scene: 'saw', word: 'kambing', type: 'boing', gain: 0.5 },
    { scene: 'beaver', word: 'dua', type: 'pop' },
    { scene: 'manbat', word: 'makhluk', type: 'whoosh', gain: 0.5 },
    { scene: 'manbat', word: 'manusia', n: 1, type: 'chime', gain: 0.5 },
    { scene: 'believe', word: 'heboh', type: 'slideDown', gain: 0.5 },
    { scene: 'sales', word: 'meroket', type: 'zip' },
    { scene: 'sales', word: 'terlaris', type: 'pop' },
    { scene: 'twist', word: 'tidak', type: 'tick' },
    { scene: 'truth', word: 'karangan', type: 'thump' },
    { scene: 'journal', word: 'tutup', type: 'thump' },
    { scene: 'react', word: 'tertawa', type: 'chatter', dur: 0.8, gain: 0.4 },
    { scene: 'react', word: 'kesal', type: 'boing', gain: 0.4 },
    { scene: 'punch', word: 'laris', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', paper: 'action', source: 'light', herschel: 'calm', saw: 'calm', beaver: 'light', manbat: 'light', believe: 'action', sales: 'action', twist: 'tense', truth: 'tense', journal: 'tense', react: 'light', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
