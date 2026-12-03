/* =========================================================================
 * stories/mold-id.js — "Ilmuwan Jorok yang Menyelamatkan Jutaan Nyawa"
 * Facts: Alexander Fleming (St Mary's Hospital, London) kept a famously
 * cluttered lab. In August 1928 he went on holiday leaving plates of
 * Staphylococcus on his bench. Back on 3 Sept 1928 he saw one plate
 * contaminated by mould, with the bacteria around it killed (clear zone).
 * The mould was Penicillium; he named the substance penicillin and published
 * in 1929, but couldn't purify or produce it and it drew little attention.
 * About a decade later Howard Florey & Ernst Chain's Oxford team purified it
 * and proved it worked (1940–41); it was mass-produced during WWII. Fleming,
 * Florey and Chain shared the 1945 Nobel Prize. (No "That's funny" quote.)
 * Music: house track (STYLE.music.bright). Framing: ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const L = () => root.D.lab, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  /** hand position of D.char (side 1 = right arm), ignoring bob */
  const hand = (o, side, a) => { const s = o.s || 1, d = (o.flip ? -1 : 1) * side; return [o.x + d * s * (48 + Math.sin(a) * 128), o.y - (o.jump || 0) + s * (-225 + Math.cos(a) * 128)]; };

  const FLEM = { robe: '#f2f2ea', trim: '#c8ccd2', glasses: true, tie: '#2f5fa8', seed: 101 };
  const COL = { robe: '#eef0ea', trim: '#b8c0c8', mustache: true, seed: 102 };
  const COL2 = { robe: '#eef0ea', trim: '#b8c0c8', beard: true, glasses: true, seed: 103 };
  const FLOREY = { robe: '#f0f0ea', trim: '#a8b0b8', tie: '#8e2230', seed: 104 };
  const CHAIN = { robe: '#f0f0ea', trim: '#a8b0b8', mustache: true, tie: '#3a7a4a', seed: 105 };
  const NURSE = { robe: '#f4f4f0', trim: '#d8333a', hat: 'bonnet', seed: 106 };

  const S = {
    ...root.STYLE.base(),
    id: 'mold-id', lang: 'id', title: 'Ilmuwan Jorok yang Menyelamatkan Jutaan Nyawa',
    packs: ['light', 'toon', 'lab'], voMode: 'continuous', vo: root.VO && root.VO['mold-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.22, tint: '40,60,60', shade: '#d4e2dc' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.bright };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const lab = (ctx, lt, o = {}) => L().lab(ctx, { t: lt, floor: 1300, ...o });

  // ====================================================================== 1
  const F1 = { ...FLEM, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'hook',
    text: 'Obat yang menyelamatkan jutaan nyawa… ditemukan karena seorang ilmuwan *jorok*.',
    say: 'Obat yang menyelamatkan jutaan nyawa, ditemukan karena seorang ilmuwan jorok.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.2 }, { t: sc.wt('ditemukan') - 0.1, ...at(F(F1, 'bust')), zoom: 1.3 }, { t: sc.wt('jorok') - 0.1, ...at(F(F1, 'face')), zoom: 1.75, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('ditemukan'), tj = sc.wt('jorok');
      lab(ctx, lt, { stink: 1 });
      const m = act(lt, [[0, { expr: 'smile', armL: 0.2, armR: 0.2 }], [tj - 0.1, { expr: 'smug', armR: 2.5, armL: 0.2, headScale: 1.15, squash: 1.06, _d: 0.14 }]]);
      if (lt > td - 0.15) char(ctx, { ...F1, t: lt, ...m });
      if (lt > td - 0.15) L().flies(ctx, F(F1, 'face')[0], F(F1, 'face')[1] - 40, { t: lt, n: 3, r: 120 });
      if (lt > tj) L().stink(ctx, 700, 1300, { t: lt, s: 1.2 });
      if (lt < td) { // the miracle drug hovers first
        const q = pop(lt, 0.05, 0.35);
        L().bottle(ctx, 540, 1080, 1.4 * q, { glow: 1 });
        const q2 = pop(lt, sc.wt('jutaan') - 0.05);
        if (q2 > 0) root.D.label(ctx, 'JUTAAN NYAWA', 540, 740, { size: 80, color: '#ffd23f', scale: q2, alpha: clamp(q2) });
      }
    },
  });

  // ====================================================================== 2
  const F2 = { ...FLEM, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'who', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Namanya Alexander Fleming, peneliti bakteri di London.',
    say: 'Namanya Aleksander Fleming, peneliti bakteri di London.',
    shots: (sc) => [{ t: 0, ...at(F(F2, 'bust')), zoom: 1.35 }, { t: sc.wt('bakteri') - 0.1, ...at(F(F2, 'bust')), zoom: 1.15 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bakteri');
      lab(ctx, lt);
      char(ctx, { ...F2, t: lt, expr: 'laugh', armR: 2.5 + Math.sin(lt * 9) * 0.3, armL: 0.2, look: 0.2 });
      const q = pop(lt, sc.wt('fleming') - 0.1);
      if (q > 0) root.D.label(ctx, 'ALEXANDER FLEMING', 540, F(F2, 'face')[1] - 250, { size: 62, color: '#ffffff', scale: q, alpha: clamp(q) });
      const qb = pop(lt, tb - 0.1);
      if (qb > 0) L().bug(ctx, { x: 790, y: 1400 - Math.abs(Math.sin(lt * 6)) * 20, r: 60 * qb, t: lt, expr: 'smug', look: -1, arms: 1 });
    },
  });

  // ====================================================================== 3
  const C3 = { ...COL, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'messy', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Labnya terkenal berantakan. Rekan-rekannya geleng-geleng kepala.',
    shots: (sc) => [{ t: 0, x: 540, y: 1150, zoom: 0.95 }, { t: sc.wt('rekanrekannya') - 0.1, ...at(F(C3, 'bust')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tg = sc.wt('gelenggeleng');
      lab(ctx, lt, { stink: 1 });
      char(ctx, { ...COL2, x: 180, y: 1700, s: 0.9, t: lt, expr: 'sneer', armR: 2.7, look: 1 });
      const shake = lt > tg - 0.1 ? Math.sin(lt * 16) * 0.22 : 0;
      char(ctx, { ...C3, t: lt, expr: lt > tg - 0.1 ? 'frown' : 'sneer', armR: 2.75, armL: 0.2, tilt: shake, eyeScale: 1.1 });
      L().flies(ctx, 860, 1150, { t: lt, n: 3, r: 100 });
    },
  });

  // ====================================================================== 4
  const F4 = { ...FLEM, robe: '#e8c86a', trim: '#d8433a', hat: 'rider', glasses: true, x: 540, y: 1740, s: 1.1 };
  S.scenes.push({
    id: 'holiday', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Agustus 1928, dia pergi liburan…',
    say: 'Agustus seribu sembilan ratus dua puluh delapan, dia pergi liburan,',
    shots: (sc) => [{ t: 0, ...at(F(F4, 'body')), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tl = sc.wt('liburan');
      L().beach(ctx, { t: lt });
      const m = act(lt, [[0, { expr: 'smile', jump: 0, squash: 1, armL: 0.3, armR: 1.0 }], [tl - 0.1, { expr: 'laugh', jump: 90, squash: 1.12, armL: 2.7, armR: 2.7, _d: 0.14 }], [tl + 0.4, { jump: 0, squash: 0.92 }], [tl + 0.6, { squash: 1 }]]);
      char(ctx, { ...F4, t: lt, ...m });
      const q = pop(lt, sc.wt('agustus') - 0.05);
      if (q > 0) root.D.label(ctx, 'AGUSTUS 1928', 540, 1060, { size: 80, color: '#ffffff', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 5
  S.scenes.push({
    id: 'left', trans: { type: 'cut' },
    text: 'dan meninggalkan cawan-cawan bakteri di meja, tanpa dibereskan.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.0 }, { t: sc.wt('bakteri') - 0.1, x: 540, y: 900, zoom: 1.45 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('bakteri');
      lab(ctx, lt, { night: true });
      L().stack(ctx, 540, 1024, 1.7, 6, 3);
      for (const [k, dx] of [[0, -90], [1, 0], [2, 90]]) {
        const q = pop(lt, tb - 0.1 + k * 0.1);
        if (q > 0) L().bug(ctx, { x: 540 + dx, y: 790 - Math.abs(Math.sin(lt * 7 + k)) * 30, r: 46 * q, t: lt, seed: k, expr: k === 1 ? 'laugh' : 'smug', arms: 1, look: dx / 90 });
      }
      if (lt > tb + 0.3) T().emanata(ctx, 540, 620, '♪', { q: seg(lt, tb + 0.3, tb + 0.5), t: lt, s: 0.6, color: '#f2b63a' });
    },
  });

  // ====================================================================== 6
  const F6 = { ...FLEM, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'back', trans: { type: 'pull', dur: 0.3 },
    text: 'Pulang liburan, salah satu cawan ternyata berjamur.',
    shots: (sc) => [{ t: 0, ...at(F(F6, 'bust')), zoom: 1.3 }, { t: sc.wt('berjamur') - 0.1, x: 540, y: F(F6, 'face')[1] + 90, zoom: 1.55 }],
    draw(ctx, lt, p, sc) {
      const tj = sc.wt('berjamur');
      lab(ctx, lt);
      const m = act(lt, [[0, { expr: 'smile', headScale: 1 }], [tj - 0.05, { expr: 'sneer', headScale: 1.15, eyeScale: 1.2, lean: -0.08, _d: 0.14 }]]);
      char(ctx, { ...F6, t: lt, ...m, armL: 1.25, armR: 1.25 });
      L().dish(ctx, 540, 1545, 150, { t: lt, persp: 0.45, colonies: 26, mould: lt > tj - 0.15 ? { x: 0.15, y: -0.1, r: 0.22 } : null, mouldGrow: pop(lt, tj - 0.15) });
      if (lt > tj) T().emanata(ctx, 760, 1230, '!', { q: seg(lt, tj, tj + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 7
  const F7 = { ...FLEM, x: 440, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'normal', trans: { type: 'cut' },
    text: 'Biasanya, cawan seperti itu langsung dibuang.',
    shots: () => [{ t: 0, x: 600, y: F(F7, 'bust')[1] - 20, zoom: 1.15, creep: 0.04 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('dibuang');
      lab(ctx, lt);
      L().bin(ctx, 830, 1780, 1.2);
      const a = act(lt, [[0, { armR: 1.3 }], [tb - 0.4, { armR: 2.9, _d: 0.25 }]]).armR;
      char(ctx, { ...F7, t: lt, expr: 'sneer', armR: a, armL: 0.3, lean: lt > tb - 0.4 ? -0.06 : 0, look: 1 });
      const [hx, hy] = hand(F7, 1, a);
      L().dish(ctx, hx + 20, hy - 10, 80, { t: lt, persp: 0.45, colonies: 14, mould: { x: 0.15, y: -0.1, r: 0.22 } });
      if (lt > tb) { const q = pop(lt, tb); root.D.label(ctx, 'BUANG!', 830, 1440, { size: 76, color: '#d8333a', scale: q, alpha: clamp(q) }); }
    },
  });

  // ====================================================================== 8
  const F8 = { ...FLEM, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'look', trans: { type: 'push', dur: 0.3, focus: [540, 1200] },
    text: 'Tapi Fleming melihat sesuatu yang aneh:',
    say: 'Tapi Fleming melihat sesuatu yang aneh,',
    shots: (sc) => [{ t: 0, ...at(F(F8, 'bust')), zoom: 1.35 }, { t: sc.wt('aneh') - 0.1, ...at(F(F8, 'face')), zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const ta = sc.wt('aneh');
      lab(ctx, lt);
      const m = act(lt, [[0, { expr: 'sneer', armR: 2.9, eyeScale: 1, lean: 0, headScale: 1 }], [sc.wt('melihat') - 0.1, { expr: 'worried', armR: 2.4, lean: 0.06 }], [ta - 0.1, { expr: 'shock', eyeScale: 1.7, headScale: 1.25, lean: 0.12, armR: 2.0, _d: 0.12 }]]);
      char(ctx, { ...F8, t: lt, ...m, armL: 0.3 });
      const [hx, hy] = hand(F8, 1, m.armR);
      L().dish(ctx, hx - 30, hy - 20, 95, { t: lt, persp: 0.5, colonies: 14, mould: { x: 0.15, y: -0.1, r: 0.22 }, halo: lt > ta ? 0.6 : 0 });
      if (lt > ta) T().emanata(ctx, 380, F(F8, 'face')[1] - 230, '?!', { q: seg(lt, ta, ta + 0.25), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 9
  const BUGS = [[-0.28, -0.05, 'near'], [0.32, 0.12, 'near'], [0.05, 0.34, 'near'], [-0.15, -0.36, 'near'], [-0.62, 0.3, 'far'], [0.6, -0.4, 'far'], [0.66, 0.38, 'far'], [-0.58, -0.45, 'far']];
  S.scenes.push({
    id: 'ring', trans: { type: 'pull', dur: 0.3 },
    text: 'di sekitar jamur itu, bakterinya *mati*.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0 }, { t: sc.wt('mati') - 0.08, x: 540, y: 960, zoom: 1.15, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('mati'), R = 430;
      ctx.fillStyle = '#2a3a44'; ctx.fillRect(-400, -400, 1880, 2700);
      const halo = ease.outCubic(seg(lt, tm - 0.2, tm + 0.4));
      L().dish(ctx, 540, 960, R, { t: lt, colonies: 60, mould: { x: 0, y: 0, r: 0.15 }, halo });
      L().mould(ctx, { x: 540, y: 960, r: 60, t: lt, cape: false, expr: lt > tm ? 'smug' : 'determined' });
      BUGS.forEach(([bx, by, kind], k) => {
        const near = kind === 'near', x = 540 + bx * R, y = 960 + by * R;
        const ex = near ? (lt > tm ? 'dead' : 'smug') : (lt > tm ? 'scared' : 'happy');
        L().bug(ctx, { x, y, r: 52, t: lt, seed: k, expr: ex, shake: !near && lt > tm ? 0.8 : 0, squash: near && lt > tm ? 0.75 : undefined, look: -bx * 2 });
      });
    },
  });

  // ====================================================================== 10
  S.scenes.push({
    id: 'name', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Jamur itu bernama Penicillium. Zatnya dia sebut penisilin.',
    say: 'Jamur itu bernama Penisilium. Zatnya dia sebut penisilin.',
    shots: (sc) => [{ t: 0, x: 540, y: 1000, zoom: 1.05 }, { t: sc.wt('penisilin') - 0.1, x: 600, y: 1000, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tp = sc.wt('penicillium'), tz = sc.wt('penisilin');
      T().sunburst(ctx, 540, 1000, { t: lt, c1: '#8fd8c0', c2: '#6fc4aa', spin: 0.15 });
      const m = act(lt, [[0, { jump: 0, squash: 1 }], [tp - 0.1, { jump: 50, squash: 1.1, _d: 0.14 }], [tp + 0.3, { jump: 0, squash: 0.95 }]]);
      L().mould(ctx, { x: lt > tz - 0.1 ? 460 : 540, y: 1060, r: 230, t: lt, expr: lt > tz ? 'happy' : 'determined', ...m });
      const q = pop(lt, tp - 0.1);
      if (q > 0) root.D.label(ctx, lt > tz - 0.1 ? 'PENISILIN' : 'PENICILLIUM', 540, 700, { size: 92, color: '#1c4a3a', scale: q, alpha: clamp(q) });
      const qb = pop(lt, tz - 0.1);
      if (qb > 0) L().bottle(ctx, 770, 1260, 1.3 * qb, { glow: 1 });
    },
  });

  // ====================================================================== 11
  const F11 = { ...FLEM, x: 540, y: 1760, s: 1.1 };
  S.scenes.push({
    id: 'ignored', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Sayangnya, dia tak bisa memproduksinya, dan dunia tidak terlalu peduli.',
    shots: (sc) => [{ t: 0, ...at(F(F11, 'bust')), zoom: 1.2 }, { t: sc.wt('dunia') - 0.1, x: 540, y: F(F11, 'bust')[1], zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dunia'), tp = sc.wt('peduli');
      lab(ctx, lt, { mess: 0.5 });
      const m = act(lt, [[0, { expr: 'smile', armR: 2.6, squash: 1, headScale: 1 }], [sc.wt('memproduksinya') - 0.1, { expr: 'worried', armR: 2.2 }], [tp - 0.1, { expr: 'cry', armR: 1.2, squash: 0.9, headScale: 1.1, _d: 0.25 }]]);
      char(ctx, { ...F11, t: lt, ...m, armL: 0.2 });
      const [hx, hy] = hand(F11, 1, m.armR);
      L().paper(ctx, hx + 60, hy - 120, 0.45, { rot: 0.1 });
      if (lt > td - 0.1) for (const [o, x, sd] of [[COL, 160, 1], [COL2, 920, -1]]) {
        char(ctx, { ...o, x, y: 1820, s: 0.95, t: lt, expr: 'sleepy', tilt: 0.25 * sd, flip: sd < 0, armL: 0.1, armR: 0.1 });
        root.D.label(ctx, 'Zzz', x + sd * 90, 1300 - Math.sin(lt * 3 + x) * 10, { size: 54, color: '#ffffff' });
      }
    },
  });

  // ====================================================================== 12
  const FL12 = { ...FLOREY, x: 370, y: 1760, s: 1.05 }, CH12 = { ...CHAIN, x: 710, y: 1760, s: 1.05, flip: true };
  S.scenes.push({
    id: 'oxford', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Sepuluh tahun kemudian, tim Florey dan Chain di Oxford berhasil memurnikannya.',
    say: 'Sepuluh tahun kemudian, tim Flori dan Chein di Oksford berhasil memurnikannya.',
    shots: (sc) => [{ t: 0, x: 540, y: F(FL12, 'bust')[1], zoom: 1.15 }, { t: sc.wt('memurnikannya') - 0.1, x: 540, y: F(FL12, 'bust')[1] - 60, zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('memurnikannya');
      L().oxford(ctx, { t: lt, floor: 1300 });
      const win = act(lt, [[0, { jump: 0, squash: 1 }], [tm - 0.1, { jump: 60, squash: 1.12, _d: 0.14 }], [tm + 0.4, { jump: 0, squash: 0.95 }]]);
      const ex = lt > tm ? 'laugh' : 'determined';
      char(ctx, { ...FL12, t: lt, expr: ex, armR: lt > tm ? 2.6 : 1.4, armL: 0.3, ...win });
      char(ctx, { ...CH12, t: lt, expr: ex, armR: lt > tm ? 2.6 : 1.4, armL: 0.3, ...win });
      for (const [o, w, tt] of [[FL12, 'FLOREY', 'florey'], [CH12, 'CHAIN', 'chain']]) {
        const q = pop(lt, sc.wt(tt) - 0.05);
        const fade = 1 - seg(lt, tm - 0.2, tm);
        if (q > 0 && fade > 0) root.D.label(ctx, w, o.x, F(o, 'face')[1] - 220, { size: 58, color: '#ffffff', scale: q, alpha: clamp(q) * fade });
      }
      const qb = pop(lt, tm - 0.1);
      if (qb > 0) L().bottle(ctx, 540, 1250 - (win.jump || 0), 1.1 * qb, { glow: 1 });
    },
  });

  // ====================================================================== 13
  const N13 = { ...NURSE, x: 540, y: 1780, s: 1.1 };
  S.scenes.push({
    id: 'war', trans: { type: 'pull', dur: 0.3 },
    text: 'Saat Perang Dunia Kedua, penisilin diproduksi massal, dan menyelamatkan nyawa tak terhitung.',
    shots: (sc) => [{ t: 0, x: 540, y: 1050, zoom: 0.95 }, { t: sc.wt('menyelamatkan') - 0.1, ...at(F(N13, 'bust')), zoom: 1.25 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('massal'), ts = sc.wt('menyelamatkan');
      L().factory(ctx, { t: lt * (lt > tm ? 3 : 1), floor: 1300 });
      const q = pop(lt, sc.wt('perang') - 0.05);
      if (q > 0) root.D.label(ctx, 'PERANG DUNIA II', 540, 640, { size: 84, color: '#ffffff', scale: q, alpha: clamp(q) });
      const m = act(lt, [[0, { expr: 'smile', armR: 1.0, armL: 0.3, jump: 0 }], [ts - 0.1, { expr: 'laugh', armR: 2.7, armL: 2.7, jump: 50, _d: 0.14 }], [ts + 0.4, { jump: 0 }]]);
      char(ctx, { ...N13, t: lt, ...m });
      if (lt > ts) { const [hx, hy] = hand(N13, 1, m.armR); L().bottle(ctx, hx, hy + 30, 0.7, { glow: 0.8 }); }
    },
  });

  // ====================================================================== 14
  S.scenes.push({
    id: 'nobel', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Tahun 1945, mereka bertiga dapat Hadiah Nobel.',
    shots: () => [{ t: 0, x: 540, y: 1380, zoom: 1.03, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tn = sc.wt('nobel');
      T().sunburst(ctx, 540, 1000, { t: lt, c1: '#ffd36a', c2: '#ffbf3a' });
      const pods = [[540, 1700, 260, FLEM], [275, 1770, 200, FLOREY], [805, 1770, 200, CHAIN]];
      pods.forEach(([x, top, w, o], k) => {
        ctx.beginPath(); ctx.rect(x - w / 2 - 20, top, w + 40, 400); root.D.fs(ctx, '#8a5a32', root.D.INK, 6);
        const co = { ...o, x, y: top, s: 1.05 };
        char(ctx, { ...co, t: lt, expr: lt > tn ? 'laugh' : 'smile', armR: lt > tn ? 2.6 : 0.3, armL: 0.2, jump: lt > tn ? Math.abs(Math.sin(lt * 6 + k)) * 20 : 0 });
        const q = pop(lt, tn - 0.1 + k * 0.08);
        if (q > 0) L().medal(ctx, x, top - 170, 0.6 * q, { t: lt, shine: 1 });
      });
      const q = pop(lt, sc.wt('tahun') - 0.05);
      if (q > 0) root.D.label(ctx, 'NOBEL 1945', 540, 1050, { size: 96, color: '#1c1a20', scale: q, alpha: clamp(q) });
    },
  });

  // ====================================================================== 15
  const F15 = { ...FLEM, x: 540, y: 1760, s: 1.15 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Jadi kalau mejamu berantakan… bilang saja kamu sedang *riset*.',
    say: 'Jadi kalau mejamu berantakan, bilang saja kamu sedang riset.',
    shots: (sc) => [{ t: 0, ...at(F(F15, 'bust')), zoom: 1.2 }, { t: sc.wt('riset') - 0.12, ...at(F(F15, 'face')), zoom: 1.6, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tr = sc.wt('riset');
      lab(ctx, lt, { stink: 1 });
      const m = act(lt, [[0, { expr: 'smile', armR: 1.9, point: 1, look: 1 }], [tr - 0.12, { expr: 'smug', armR: 2.6, look: 0, headScale: 1.15, squash: 1.06, _d: 0.14 }]]);
      char(ctx, { ...F15, t: lt, ...m, armL: 0.2 });
      L().flies(ctx, F(F15, 'face')[0], F(F15, 'face')[1] - 60, { t: lt, n: 3, r: 130 });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'jutaan', type: 'chime', gain: 0.5 },
    { scene: 'hook', word: 'jorok', type: 'boing', gain: 0.6 },
    { scene: 'who', word: 'bakteri', type: 'pop' },
    { scene: 'messy', word: 'gelenggeleng', type: 'tick', gain: 0.5 },
    { scene: 'holiday', word: 'liburan', type: 'slideUp', gain: 0.5 },
    { scene: 'left', word: 'bakteri', type: 'pops', dur: 0.6, gain: 0.5 },
    { scene: 'back', word: 'berjamur', type: 'slideDown', gain: 0.5 },
    { scene: 'normal', word: 'dibuang', type: 'whoosh', gain: 0.5 },
    { scene: 'look', word: 'aneh', type: 'boing', gain: 0.5 },
    { scene: 'ring', word: 'mati', type: 'thump' },
    { scene: 'ring', word: 'mati', type: 'pops', offset: 0.1, dur: 0.5, gain: 0.5 },
    { scene: 'name', word: 'penisilin', type: 'chime', gain: 0.6 },
    { scene: 'ignored', word: 'peduli', type: 'slideDown', gain: 0.5 },
    { scene: 'oxford', word: 'memurnikannya', type: 'chime', gain: 0.6 },
    { scene: 'war', word: 'massal', type: 'pops', dur: 0.8, gain: 0.5 },
    { scene: 'nobel', word: 'nobel', type: 'gong', gain: 0.5 },
    { scene: 'punch', word: 'riset', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', who: 'light', messy: 'light', holiday: 'action', left: 'tense', back: 'light', normal: 'light', look: 'tense', ring: 'action', name: 'light', ignored: 'calm', oxford: 'light', war: 'action', nobel: 'action', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
