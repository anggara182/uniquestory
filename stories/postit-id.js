/* =========================================================================
 * stories/postit-id.js — "Lem Gagal yang Jadi Post-it" (character-driven)
 * Facts: 1968, 3M chemist Spencer Silver tried to make a super-strong adhesive
 * and got a weak, reusable, residue-free one. For years nobody knew what to do
 * with it; Silver kept pitching it internally ("Mr. Persistent"). 1974, his
 * colleague Art Fry, frustrated that paper bookmarks fell out of his choir
 * hymnal, put Silver's glue on them. An early test launch (~1977, "Press 'n
 * Peel") flopped; free samples in Boise, Idaho (1978, the "Boise blitz") won
 * people over; national launch as Post-it Notes in 1980. The canary yellow
 * reportedly came from scrap paper that happened to be on hand (told as "konon").
 * Sticky notes are drawn generic (no logo). Co-star: a sticky note with a face.
 * Music: house track (STYLE.music.bright). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const OF = () => root.D.office, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const BF = (o) => [o.x, o.y - (o.jump || 0) - 180 * (o.s || 1)]; // buddy (sticky note) centre
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  const stamp = (ctx, lt, t0, txt, x, y, rot = -0.15, size = 92) => {
    const k = seg(lt, t0, t0 + 0.2); if (k <= 0) return;
    const s2 = lerp(2.1, 1, ease.outCubic(k));
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s2, s2); ctx.globalAlpha = clamp(k * 2);
    ctx.font = `900 ${size}px Inter, "Arial Black", sans-serif`; const w = ctx.measureText(txt).width + 70;
    ctx.beginPath(); ctx.roundRect(-w / 2, -size * 0.78, w, size * 1.56, 16); ctx.lineWidth = 14; ctx.strokeStyle = '#d8333a'; ctx.stroke();
    root.D.label(ctx, txt, 0, 4, { size, color: '#d8333a', stroke: false }); ctx.restore();
  };

  const SILVER = { robe: '#f2f2ea', trim: '#c8ccd2', glasses: true, tie: '#3f6a8a', seed: 201 };
  const FRY = { robe: '#3a4a6a', trim: '#e8dcc0', tie: '#a8323e', glasses: true, seed: 202 };
  const FRYC = { robe: '#7a2a3a', trim: '#f4f0e6', glasses: true, seed: 202 }; // choir robe
  const SING = (seed, robe) => ({ robe, trim: '#f4f0e6', seed });
  const COL1 = { robe: '#5a6a4a', trim: '#2a2a20', tie: '#c9a227', mustache: true, seed: 203 };
  const COL2 = { robe: '#4a4a5a', trim: '#1c1a20', tie: '#e8c547', glasses: true, seed: 204 };
  const COL3 = { robe: '#a65d6a', trim: '#f4f0e6', seed: 205 };
  const CUST = (seed, robe) => ({ robe, trim: '#2a2a20', seed });

  const S = {
    ...root.STYLE.base(),
    id: 'postit-id', lang: 'id', title: 'Lem Gagal yang Jadi Post-it',
    packs: ['light', 'toon', 'office'], voMode: 'continuous', vo: root.VO && root.VO['postit-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.22,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.22, tint: '50,50,80', shade: '#dfe0ea' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  // ====================================================================== 1
  const B1 = { x: 540, y: 1640, s: 1.3 };
  S.scenes.push({
    id: 'hook',
    text: 'Kertas Post-it di mejamu lahir dari sebuah lem yang *gagal*.',
    shots: (sc) => [{ t: 0, ...at(BF(B1)), zoom: 1.15 }, { t: sc.wt('gagal') - 0.08, x: 540, y: BF(B1)[1] - 40, zoom: 1.35, shake: 0.5 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('gagal');
      OF().office(ctx, { t: lt, floor: 1300 });
      const m = act(lt, [[0, { expr: 'happy', armR: 2.6, armL: 0.3, jump: 0, squash: 1, eyeScale: 1 }], [tg - 0.08, { expr: 'shock', armR: 2.9, armL: 2.9, jump: 60, squash: 1.14, eyeScale: 1.55, _d: 0.12 }], [tg + 0.3, { jump: 0, squash: 0.92 }], [tg + 0.5, { squash: 1 }]]);
      OF().buddy(ctx, { ...B1, t: lt, ...m, armR: lt < tg - 0.1 ? 2.6 + Math.sin(lt * 9) * 0.3 : m.armR, sweat: lt > tg ? 1 : 0 });
      OF().glue(ctx, 790, 1660, 0.85, { t: lt, label: 'LEM', glow: seg(lt, tg - 0.2, tg + 0.1) });
      stamp(ctx, lt, tg - 0.05, 'GAGAL', 740, 1180, -0.18, 66);
      if (lt > tg) T().emanata(ctx, 540, BF(B1)[1] - 290, '!?', { q: seg(lt, tg, tg + 0.25), t: lt, s: 0.8 });
    },
  });

  // ====================================================================== 2
  const S2 = { ...SILVER, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'lab', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1968, Spencer Silver dari 3M mencoba membuat lem super kuat.',
    say: 'Tahun 1968, Spenser Silver dari Tri Em mencoba membuat lem super kuat.',
    shots: (sc) => [{ t: 0, ...at(F(S2, 'body')), zoom: 1.0 }, { t: sc.wt('silver') - 0.1, ...at(F(S2, 'bust')), zoom: 1.3 }, { t: sc.wt('kuat') - 0.1, ...at(F(S2, 'body')), zoom: 1.15, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const ts = sc.wt('silver'), tk = sc.wt('kuat');
      OF().lab(ctx, { t: lt, floor: 1300 });
      const stir = Math.sin(lt * 7);
      const m = act(lt, [[0, { expr: 'determined', armR: 1.5, armL: 1.2, squash: 1, headScale: 1 }], [tk - 0.1, { expr: 'smug', armR: 2.85, armL: 2.85, squash: 1.08, headScale: 1.12, _d: 0.14 }]]);
      char(ctx, { ...S2, t: lt, ...m, armR: lt < tk - 0.1 ? 1.5 + stir * 0.2 : m.armR });
      if (lt < tk - 0.1) OF().glue(ctx, 700, 1540, 0.8, { t: lt, label: 'LEM' });
      else { OF().glue(ctx, 700, 1600, 0.7, { t: lt, label: 'LEM' }); T().burst(ctx, 540, 900, 120, { scale: pop(lt, tk - 0.05, 0.2), text: 'KUAT!', size: 56 }); }
      const q = pop(lt, ts - 0.05);
      if (q > 0 && lt < tk - 0.1) root.D.label(ctx, 'SPENCER SILVER · 3M', 540, F(S2, 'face')[1] - 230, { size: 58, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 3
  const S3 = { ...SILVER, x: 820, y: 1690, s: 0.95, flip: true };
  S.scenes.push({
    id: 'weak', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Hasilnya kebalikan: lemnya lemah, menempel, lalu gampang *lepas*.',
    shots: (sc) => [{ t: 0, x: 600, y: 1340, zoom: 1.0 }, { t: sc.wt('lepas') - 0.1, x: 600, y: 1320, zoom: 1.12, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('lepas'), tw = sc.wt('lemah');
      OF().lab(ctx, { t: lt, floor: 1300, props: false });
      const peel = ease.outBack(seg(lt, tl - 0.15, tl + 0.3));
      OF().strip(ctx, 440, 1200, 1.1, { peel: clamp(peel) });
      if (lt > tw && lt < tl) T().emanata(ctx, 440, 1000, '...', { q: seg(lt, tw, tw + 0.25), t: lt, s: 0.6, color: '#7a8a9a' });
      const m = act(lt, [[0, { expr: 'smile', armL: 1.3, armR: 0.4, eyeScale: 1, headScale: 1 }], [tw, { expr: 'worried' }], [tl - 0.1, { expr: 'shock', eyeScale: 1.6, headScale: 1.25, armL: 2.7, armR: 2.7, _d: 0.12 }]]);
      char(ctx, { ...S3, t: lt, ...m, sweat: lt > tw ? 1 : 0 });
      if (lt > tl) { T().burst(ctx, 330, 1010, 90, { scale: pop(lt, tl, 0.2), text: 'LEPAS!', size: 40, color: '#ffffff', inner: false, textColor: '#c8243c', rot: -0.2 }); }
    },
  });

  // ====================================================================== 4
  S.scenes.push({
    id: 'noone', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Tak ada yang tahu gunanya.',
    shots: () => [{ t: 0, x: 540, y: 1330, zoom: 1.05, creep: 0.05 }],
    draw(ctx, lt) {
      OF().seminar(ctx, { t: lt, floor: 1300, slide: [['LEM LEMAH', 90, '#1c1a20'], ['UNTUK APA?', 70, '#c8243c']] });
      [[COL1, 250], [COL3, 540], [COL2, 830]].forEach(([c, x], i) => {
        const tq = 0.2 + i * 0.15;
        char(ctx, { ...c, x, y: 1740, s: 0.95, t: lt, expr: 'worried', armL: lt > tq ? 1.9 : 0.2, armR: lt > tq ? 1.9 : 0.2, tilt: Math.sin(lt * 2 + i) * 0.08 });
        if (lt > tq) T().emanata(ctx, x, F({ x, y: 1740, s: 0.95 }, 'face')[1] - 170, '?', { q: seg(lt, tq, tq + 0.25), t: lt + i, s: 0.6 });
      });
    },
  });

  // ====================================================================== 5
  const S5 = { ...SILVER, x: 330, y: 1720, s: 1.05 };
  S.scenes.push({
    id: 'persist', trans: { type: 'cut' },
    text: 'Tapi Silver terus mempromosikannya, bertahun-tahun.',
    shots: (sc) => [{ t: 0, ...at(F(S5, 'bust')), zoom: 1.3 }, { t: sc.wt('bertahuntahun') - 0.1, x: 560, y: 1330, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const ty = sc.wt('bertahuntahun');
      OF().seminar(ctx, { t: lt, floor: 1300, slide: [['LEM SAYA', 80, '#1c1a20'], ['BISA DILEPAS!', 76, '#2f6aa8']] });
      const yr = lt < ty ? 1968 : Math.min(1973, 1968 + Math.floor((lt - ty) * 4));
      const pitch = Math.sin(lt * 8);
      char(ctx, { ...S5, t: lt, expr: lt > ty + 0.6 ? 'worried' : 'laugh', armR: 2.5 + pitch * 0.25, armL: 1.6 - pitch * 0.3, point: 1, look: 0.6, sweat: lt > ty ? 1 : 0, jump: Math.abs(pitch) * 14 });
      for (const [c, x] of [[COL1, 690], [COL2, 900]]) { char(ctx, { ...c, x, y: 1780, s: 0.85, t: lt, expr: 'sleepy', tilt: 0.25, armL: 0.1, armR: 0.1 }); if (lt > ty - 0.2) root.D.zzz(ctx, x + 40, F({ x, y: 1780, s: 0.85 }, 'face')[1] - 60, lt); }
      if (lt > ty - 0.1) { const q = pop(lt, ty - 0.1, 0.2); ctx.save(); ctx.translate(795, 985); ctx.scale(q, q);
        ctx.beginPath(); ctx.roundRect(-115, -55, 230, 110, 18); root.D.fs(ctx, '#1c1a20', '#0d0d12', 5);
        root.D.label(ctx, String(yr), 0, 3, { size: 70, color: '#ffd23f', stroke: false, scale: 1 + 0.08 * Math.abs(Math.sin(lt * 12)) }); ctx.restore(); }
      OF().chairs(ctx, 1960, { x0: 60 });
    },
  });

  // ====================================================================== 6
  const F6 = { ...FRYC, x: 540, y: 1720, s: 1.1 };
  S.scenes.push({
    id: 'choir', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1974, rekannya, Art Fry, bernyanyi di paduan suara gereja.',
    say: 'Tahun 1974, rekannya, Art Frai, bernyanyi di paduan suara gereja.',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.0 }, { t: sc.wt('art') - 0.1, ...at(F(F6, 'bust')), zoom: 1.3 }, { t: sc.wt('bernyanyi') - 0.1, x: 540, y: 1340, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('art'), tn = sc.wt('bernyanyi');
      OF().church(ctx, { t: lt, floor: 1300 });
      const singing = lt > tn - 0.1;
      for (const [c, x] of [[SING(211, '#7a2a3a'), 200], [SING(212, '#7a2a3a'), 880]]) char(ctx, { ...c, x, y: 1690, s: 0.9, t: lt, expr: singing ? 'talk' : 'smile', talk: singing, armL: 1.1, armR: 1.1, tilt: singing ? Math.sin(lt * 4 + x) * 0.06 : 0 });
      char(ctx, { ...F6, t: lt, expr: singing ? 'talk' : 'smile', talk: singing, armL: 1.15, armR: 1.15, tilt: singing ? Math.sin(lt * 4) * 0.08 : 0, look: 0 });
      OF().hymnal(ctx, 540, 1500, 0.32, {});
      if (singing) { T().emanata(ctx, 760, 1080, '♪', { q: seg(lt, tn, tn + 0.3), t: lt, s: 0.7, color: '#3f7fc4' }); T().emanata(ctx, 330, 1120, '♫', { q: seg(lt, tn + 0.15, tn + 0.45), t: lt + 1, s: 0.6, color: '#3f7fc4' }); }
      const q = pop(lt, ta - 0.05);
      if (q > 0 && lt < tn - 0.1) root.D.label(ctx, 'ART FRY · 1974', 540, F(F6, 'face')[1] - 230, { size: 60, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 7
  const F7 = { ...FRYC, x: 540, y: 1660, s: 1.0 };
  S.scenes.push({
    id: 'bookmark', trans: { type: 'push', dur: 0.3, focus: [540, 1100] },
    text: 'Pembatas bukunya selalu jatuh dari buku nyanyian.',
    shots: () => [{ t: 0, x: 540, y: 1170, zoom: 1.0, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('jatuh');
      OF().church(ctx, { t: lt, floor: 1300 });
      const m = act(lt, [[0, { expr: 'talk', armL: 1.2, armR: 1.2, eyeScale: 1, headScale: 1 }], [tj - 0.1, { expr: 'panic', armL: 2.6, armR: 2.6, eyeScale: 1.4, headScale: 1.2, _d: 0.12 }]]);
      char(ctx, { ...F7, t: lt, ...m, talk: lt < tj - 0.1, sweat: lt > tj ? 1 : 0, shake: lt > tj ? 0.4 : 0 });
      OF().hymnal(ctx, 540, 840, 0.95, {});
      [['#d8433a', 380, 0], ['#3f7fc4', 540, 0.18], ['#4f9a5a', 690, 0.36]].forEach(([col, x, d], i) => {
        const q = clamp((lt - tj + 0.1 - d) / 1.2);
        const y = 680 + (q > 0 ? q * q * 1000 : 0), rx = x + (q > 0 ? Math.sin(q * 9 + i) * 70 * q : 0), rot = q > 0 ? Math.sin(q * 7 + i) * 0.9 : 0;
        OF().bookmark(ctx, rx, y, 0.9, rot, col);
      });
    },
  });

  // ====================================================================== 8
  const F8 = { ...FRYC, x: 540, y: 1700, s: 1.1 };
  S.scenes.push({
    id: 'idea', trans: { type: 'cut' },
    text: 'Lalu dia ingat lem lemah milik Silver.',
    shots: (sc) => [{ t: 0, ...at(F(F8, 'bust')), zoom: 1.2 }, { t: sc.wt('ingat') - 0.08, x: 540, y: F(F8, 'face')[1] - 140, zoom: 1.1 }],
    draw(ctx, lt, p, sc) {
      const ti = sc.wt('ingat'), tl = sc.wt('lemah');
      OF().church(ctx, { t: lt, floor: 1300 });
      const m = act(lt, [[0, { expr: 'worried', armR: 0.3, armL: 0.3, headScale: 1, eyeScale: 1, jump: 0 }], [ti - 0.08, { expr: 'shock', eyeScale: 1.5, headScale: 1.2, armR: 2.7, point: 1, jump: 40, _d: 0.12 }], [ti + 0.35, { jump: 0, expr: 'smile' }]]);
      char(ctx, { ...F8, t: lt, ...m });
      const [fx, fy] = F(F8, 'face');
      if (lt > ti - 0.05) OF().bulb(ctx, fx, fy - 330, 0.9 * pop(lt, ti - 0.05, 0.2), { on: 1, t: lt });
      if (lt > tl - 0.1) { // thought bubble with the glue pot
        const q = pop(lt, tl - 0.1);
        for (const [bx, by, r] of [[fx + 170, fy - 150, 18], [fx + 220, fy - 220, 28]]) { root.D.ell(ctx, bx, by, r * q, r * q); root.D.fs(ctx, '#ffffff', root.D.INK, 5); }
        ctx.save(); ctx.translate(fx + 330, fy - 400); ctx.scale(q, q); root.D.ell(ctx, 0, 0, 150, 120); root.D.fs(ctx, '#ffffff', root.D.INK, 6); OF().glue(ctx, 0, 70, 0.75, { t: lt, label: 'LEM SILVER', glow: 1 }); ctx.restore();
      }
    },
  });

  // ====================================================================== 9
  const B9 = { x: 860, y: 1700, s: 0.62 };
  S.scenes.push({
    id: 'stick', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Dioleskan ke kertas: menempel, lalu bisa dilepas tanpa *bekas*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1100, zoom: 1.05 }, { t: sc.wt('bekas') - 0.1, x: 600, y: 1260, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('menempel'), td = sc.wt('dilepas'), tb = sc.wt('bekas');
      ctx.fillStyle = '#5e3a2a'; ctx.fillRect(-400, -400, 1880, 2700);
      OF().hymnal(ctx, 540, 1060, 1.25, {});
      // the note: brushed with glue → slaps on the page → lifts off clean
      const slap = ease.outBack(seg(lt, tm - 0.12, tm + 0.12)), lift = ease.outCubic(seg(lt, td - 0.05, td + 0.4));
      const nx = 600, ny = lerp(lerp(500, 980, slap), 700, lift), rot = lerp(lerp(-0.4, 0.06, slap), -0.2, lift);
      if (lt < tm - 0.12) { OF().glue(ctx, 330, 560, 0.8, { t: lt, label: 'LEM' }); root.D.line(ctx, 420, 470, 560, 440, root.D.INK, 14); root.D.line(ctx, 420, 470, 560, 440, '#bfe4ff', 7); }
      OF().note(ctx, nx, ny, 1.1, { rot, peel: lift * 0.5, text: lt > td ? 'HALO!' : null, size: 48 });
      if (lt > tm && lt < td) T().burst(ctx, nx + 160, 860, 60, { scale: pop(lt, tm, 0.15), text: 'TEP!', size: 30, color: '#ffffff', inner: false, textColor: '#1c1a20' });
      if (lt > tb - 0.1) {
        const q = pop(lt, tb - 0.1);
        root.D.label(ctx, 'TANPA BEKAS ✔', 470, 1390, { size: 72, color: '#bdf08e', scale: q, alpha: clamp(q) });
        OF().buddy(ctx, { ...B9, s: B9.s * q, t: lt, expr: 'happy', armL: 2.6, armR: 2.6, jump: Math.abs(Math.sin(lt * 7)) * 20 });
      }
    },
  });

  // ====================================================================== 10
  const B10 = { x: 540, y: 1620, s: 1.0 };
  S.scenes.push({
    id: 'flop', trans: { type: 'pull', dur: 0.3 },
    text: 'Awalnya produk ini gagal di toko.',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.0 }, { t: sc.wt('gagal') - 0.1, ...at(BF(B10)), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('gagal');
      OF().shop(ctx, { t: lt, floor: 1300, notes: true });
      const w = lt * 150;
      char(ctx, { ...CUST(221, '#c9733a'), x: -100 + w, y: 1760, s: 0.95, t: lt, walk: true, expr: 'neutral', look: 1 });
      const m = act(lt, [[0, { expr: 'happy', armL: 2.4, armR: 2.4, squash: 1 }], [tg - 0.1, { expr: 'cry', armL: 0.2, armR: 0.2, squash: 0.88, _d: 0.25 }]]);
      OF().buddy(ctx, { ...B10, t: lt, ...m, armL: lt < tg - 0.1 ? 2.4 + Math.sin(lt * 9) * 0.3 : m.armL });
      if (lt > tg) root.D.label(ctx, 'TIDAK LAKU', 540, 1060, { size: 80, color: '#c8243c', scale: pop(lt, tg, 0.2), alpha: 1 });
    },
  });

  // ====================================================================== 11
  const B11 = { x: 540, y: 1700, s: 0.75 };
  S.scenes.push({
    id: 'samples', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Sampai sampel gratis dibagikan di satu kota, dan orang-orang ketagihan.',
    shots: (sc) => [{ t: 0, x: 540, y: 1320, zoom: 1.05 }, { t: sc.wt('ketagihan') - 0.1, x: 540, y: 1300, zoom: 0.95, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kota'), tg = sc.wt('ketagihan');
      OF().town(ctx, { t: lt, ground: 1250, banner: lt > tk - 0.1 ? 'BOISE, IDAHO' : null });
      const hooked = lt > tg - 0.1;
      char(ctx, { ...FRY, x: 320, y: 1760, s: 0.95, t: lt, expr: 'laugh', armR: 1.9 + Math.sin(lt * 6) * 0.3, armL: 0.4 });
      OF().box(ctx, 540, 1680, 0.9, {});
      [[CUST(222, '#4a7ac8'), 780, 0], [CUST(223, '#a65d8f'), 960, 1], [CUST(224, '#5a7a6a'), 150, 2]].forEach(([c, x, i]) => {
        char(ctx, { ...c, x, y: 1780 - i * 20, s: 0.88, t: lt + i, expr: hooked ? 'laugh' : 'smile', laugh: hooked, armL: hooked ? 2.6 : 0.4, armR: hooked ? 2.6 : 1.2, jump: hooked ? Math.abs(Math.sin(lt * 8 + i)) * 40 : 0 });
        if (hooked) OF().note(ctx, x + 20, F({ x, y: 1780 - i * 20, s: 0.88 }, 'face')[1] - 10, 0.28, { rot: -0.2 + i * 0.2, color: OF().NOTE_COLORS[i + 1], lines: false, shadow: false }); // note stuck on the forehead
      });
      if (hooked) for (let k = 0; k < 10; k++) { const q = (lt * 0.9 + k / 10) % 1; OF().note(ctx, 100 + k * 95 + Math.sin(q * 6 + k) * 40, 700 + q * 700, 0.32, { rot: q * 6 + k, color: OF().NOTE_COLORS[k % 6], lines: false, shadow: false }); }
      if (hooked) OF().buddy(ctx, { ...B11, x: 540, y: 1420, t: lt, expr: 'laugh', armL: 2.7, armR: 2.7, jump: Math.abs(Math.sin(lt * 9)) * 50, s: 0.6 * pop(lt, tg - 0.1) });
    },
  });

  // ====================================================================== 12
  const B12 = { x: 540, y: 1700, s: 1.1 };
  S.scenes.push({
    id: 'launch', trans: { type: 'pull', dur: 0.3 },
    text: 'Tahun 1980, Post-it dijual ke seluruh Amerika.',
    shots: (sc) => [{ t: 0, ...at(BF(B12)), zoom: 1.15 }, { t: sc.wt('amerika') - 0.1, x: 540, y: 1180, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('amerika');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#ffe14a', c2: '#ffd02a' });
      for (let k = 0; k < 16; k++) { const q = (lt * 0.6 + k / 16) % 1; OF().note(ctx, ((k * 137) % 1160) - 40 + Math.sin(q * 5 + k) * 50, -150 + q * 2100, 0.4, { rot: q * 5 + k, color: OF().NOTE_COLORS[k % 6], lines: false }); }
      const m = act(lt, [[0, { expr: 'smug', armL: 0.3, armR: 2.7, squash: 1, jump: 0 }], [ta - 0.1, { expr: 'laugh', armL: 2.8, armR: 2.8, squash: 1.1, jump: 60, _d: 0.12 }], [ta + 0.35, { jump: 0, squash: 0.94 }]]);
      OF().buddy(ctx, { ...B12, t: lt, ...m });
      root.D.label(ctx, '1980', 540, 1060, { size: 130, color: '#ffffff', scale: pop(lt, 0.1), alpha: 1 });
      if (lt > ta) root.D.label(ctx, 'SELURUH AMERIKA', 540, 1180, { size: 72, color: '#c8243c', scale: pop(lt, ta, 0.2), alpha: 1 });
    },
  });

  // ====================================================================== 13
  const S13 = { ...SILVER, x: 360, y: 1720, s: 1.05 };
  S.scenes.push({
    id: 'yellow', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Warnanya kuning? Konon, kertas bekas di lab kebetulan kuning.',
    shots: (sc) => [{ t: 0, x: 540, y: 1320, zoom: 1.05 }, { t: sc.wt('kertas') - 0.1, x: 600, y: 1330, zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('konon'), tb = sc.wt('kertas');
      OF().lab(ctx, { t: lt, floor: 1300, scrap: true, props: false });
      const m = act(lt, [[0, { expr: 'worried', armL: 0.3, armR: 0.3, tilt: 0.12 }], [tb - 0.1, { expr: 'smile', armL: 2.0, armR: 2.3, tilt: -0.08, _d: 0.14 }]]);
      char(ctx, { ...S13, t: lt, ...m });
      if (lt < tb - 0.1) T().emanata(ctx, 360, F(S13, 'face')[1] - 170, '?', { q: seg(lt, 0.1, 0.35), t: lt, s: 0.7 });
      // a pile of yellow scrap sheets with the buddy peeking out
      for (let k = 0; k < 7; k++) OF().note(ctx, 720 + (k % 3) * 90 + (k > 2 ? 40 : 0), 1700 - Math.floor(k / 3) * 70, 0.85, { rot: (k % 3 - 1) * 0.25, color: k % 2 ? '#fff2a0' : '#ffe14a', lines: false });
      const pk = ease.outBack(seg(lt, tb, tb + 0.35));
      if (pk > 0) OF().buddy(ctx, { x: 820, y: 1600 + (1 - pk) * 160, s: 0.7, t: lt, expr: 'smug', armL: 0.3, armR: 2.6 });
      stamp(ctx, lt, tk - 0.05, 'KONON', 600, 960, -0.14, 84);
    },
  });

  // ====================================================================== 14
  const B14 = { x: 600, y: 1500, s: 1.0 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Lem yang gagal karena kurang lengket, justru sukses karena gampang *lepas*.',
    shots: (sc) => [{ t: 0, x: 560, y: 1250, zoom: 1.0 }, { t: sc.wt('lepas') - 0.12, ...at(BF(B14)), zoom: 1.35, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('gagal'), ts = sc.wt('sukses'), tl = sc.wt('lepas');
      OF().office(ctx, { t: lt, floor: 1300, hole: [600, 640, 230], n: 26 });
      char(ctx, { ...SILVER, x: 200, y: 1780, s: 0.92, t: lt, expr: lt > ts ? 'laugh' : 'smile', laugh: lt > ts, armL: 0.3, armR: 1.6 });
      char(ctx, { ...FRY, x: 960, y: 1780, s: 0.92, t: lt, expr: lt > ts ? 'laugh' : 'smile', laugh: lt > ts, armL: 1.6, armR: 0.3, flip: true });
      const peel = ease.outBack(seg(lt, tl - 0.12, tl + 0.2));
      const m = act(lt, [[0, { expr: 'sad', armL: 0.2, armR: 0.2 }], [ts - 0.1, { expr: 'smug', armL: 0.3, armR: 2.6, _d: 0.14 }], [tl - 0.12, { expr: 'laugh', armL: 2.8, armR: 2.8, _d: 0.12 }]]);
      OF().buddy(ctx, { ...B14, t: lt, ...m, peel: clamp(peel) * 0.9, lean: -clamp(peel) * 0.18, jump: clamp(peel) * 50 });
      if (lt > tg && lt < ts) T().emanata(ctx, 600, BF(B14)[1] - 270, '...', { q: seg(lt, tg, tg + 0.25), t: lt, s: 0.6, color: '#7a8a9a' });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'gagal', type: 'thump' },
    { scene: 'hook', word: 'gagal', type: 'slideDown', offset: 0.2, gain: 0.5 },
    { scene: 'lab', at: 0.1, type: 'pour', dur: 0.8, gain: 0.5 },
    { scene: 'lab', word: 'kuat', type: 'boing', gain: 0.5 },
    { scene: 'weak', word: 'lepas', type: 'zip', gain: 0.8 },
    { scene: 'noone', at: 0.2, type: 'pop', gain: 0.5 },
    { scene: 'persist', word: 'bertahuntahun', type: 'tick', gain: 0.6 },
    { scene: 'choir', word: 'bernyanyi', type: 'chime', gain: 0.5 },
    { scene: 'bookmark', word: 'jatuh', type: 'slideDown', gain: 0.6 },
    { scene: 'idea', word: 'ingat', type: 'chime', gain: 0.6 },
    { scene: 'stick', word: 'menempel', type: 'thump', gain: 0.6 },
    { scene: 'stick', word: 'dilepas', type: 'zip', gain: 0.7 },
    { scene: 'stick', word: 'bekas', type: 'pop' },
    { scene: 'flop', word: 'gagal', type: 'slideDown', gain: 0.6 },
    { scene: 'samples', word: 'ketagihan', type: 'pops', dur: 0.9, gain: 0.5 },
    { scene: 'samples', word: 'ketagihan', type: 'chatter', dur: 1.0, gain: 0.4 },
    { scene: 'launch', word: 'amerika', type: 'chime', gain: 0.6 },
    { scene: 'yellow', word: 'konon', type: 'thump', gain: 0.7 },
    { scene: 'punch', word: 'lepas', type: 'zip', gain: 0.8 },
  ];
  S.music.mood = { hook: 'light', lab: 'light', weak: 'tense', noone: 'calm', persist: 'light', choir: 'calm', bookmark: 'tense', idea: 'light', stick: 'action', flop: 'calm', samples: 'action', launch: 'action', yellow: 'calm', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
