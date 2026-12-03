/* =========================================================================
 * stories/coffee-id.js — "Webcam Pertama di Dunia Cuma Buat Ngintip Kopi"
 * Facts (Trojan Room coffee pot, University of Cambridge Computer Laboratory):
 * 1991, one coffee pot in the "Trojan Room" served researchers on several
 * floors, who often walked there to find it empty. Quentin Stafford-Fraser and
 * Paul Jardetzky aimed a camera at it and wrote software (XCoffee) so anyone on
 * the lab network saw a small greyscale picture of the pot (refreshed about
 * three times a minute). In 1993 the image went onto the World Wide Web (Daniel
 * Gordon & Martyn Johnson) and is often called the first webcam; people around
 * the world watched it and the lab drew curious visitors. In 2001 the camera
 * was switched off and the pot sold in an online auction for about £3,350 to a
 * German magazine (no brands named here).
 * Character-driven: the pot is the co-star. Framing via ENG.focus, --guides QA.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, lerp, seg, ease, act } = root.ENG;
  const N = () => root.D.net, T = () => root.D.toon;
  const char = (ctx, o) => root.D.char(ctx, o);
  const F = (o, part) => root.ENG.focus(o, part);
  const PF = (o, part = 'body') => { const s = o.s || 1, y = o.y - (o.jump || 0); return part === 'face' ? [o.x, y - 150 * s] : [o.x, y - 170 * s]; }; // pot centre (pack-free)
  const at = (p) => ({ x: p[0], y: p[1] });
  const pop = (lt, t0, d = 0.25) => ease.outBack(seg(lt, t0, t0 + d));
  const pot = (ctx, o) => N().pot(ctx, o);

  const QUENTIN = { robe: '#4a6a8a', trim: '#2a3a4a', glasses: true, beard: true, seed: 101 };
  const PAUL = { robe: '#8a5a3a', trim: '#3a2a1a', mustache: true, seed: 102 };
  const RES1 = { robe: '#5a7a5a', trim: '#2a3a2a', hat: 'beanie', seed: 103 };
  const RES2 = { robe: '#7a4a6a', trim: '#3a2a3a', glasses: true, seed: 104 };
  const TOUR1 = { robe: '#e0803a', trim: '#ffffff', hat: 'cap90', seed: 105 };
  const TOUR2 = { robe: '#3fb8c8', trim: '#ffffff', hat: 'cap90', seed: 106 };

  const S = {
    ...root.STYLE.base(),
    id: 'coffee-id', lang: 'id', title: 'Webcam Pertama di Dunia Cuma Buat Ngintip Kopi',
    packs: ['light', 'toon', 'net'], voMode: 'continuous', vo: root.VO && root.VO['coffee-id'],
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'fade', dur: 0.2 }, shotOpts: { creep: 0.035, hop: 0.5 }, autoWhoosh: true,
    fadeIn: 0.12, fadeOut: 0, vignette: 0.24,
    pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.35 },
    light: { dx: 1, len: 0.5, alpha: 0.22, tint: '40,50,60', shade: '#d6dccf' },
  };
  S.voice = { ...S.voice, speed: 1.2 };
  S.hype = { ...root.STYLE.hype }; // fast tempo x1.12, characters gesture/react on every word
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0.22 };

  const LAB_FLOOR = 1300, DESK = 1260, KF = 1500;
  const feed = (level, extra = {}) => (c, w, h, t) => N().feed(c, 0, 0, w, h, { t, level, ...extra });
  const kitchen = (ctx, lt, o = {}) => { const k = N().kitchen(ctx, { floor: KF, sign: 'TROJAN ROOM', ...o }); return N().machine(ctx, 540, k.top, 1.2, {}); };

  // ====================================================================== 1
  const P1 = { x: 770, y: DESK + 2, s: 0.9 };
  S.scenes.push({
    id: 'hook',
    text: 'Webcam pertama di dunia dibuat cuma buat ngintip *teko kopi*.',
    say: 'Webkem pertama di dunia dibuat, cuma buat ngintip teko kopi.',
    shots: (sc) => [{ t: 0, x: 420, y: 1120, zoom: 1.65 }, { t: sc.wt('teko') - 0.1, x: 590, y: 1090, zoom: 1.3, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('teko');
      N().lab(ctx, { t: lt, floor: LAB_FLOOR });
      N().pc(ctx, 400, DESK, 1.0, { t: lt, draw: feed(0.7) });
      const q = pop(lt, tt - 0.15, 0.3);
      if (q > 0) pot(ctx, { ...P1, x: lerp(1250, P1.x, q), t: lt, level: 0.75, expr: lt > tt + 0.2 ? 'smug' : 'happy', jump: (1 - q) * 60, armR: lt > tt + 0.2 ? 2.4 : 0.4 });
      if (lt > tt + 0.1) T().emanata(ctx, P1.x + 90, 880, '!', { q: seg(lt, tt + 0.1, tt + 0.35), t: lt, s: 0.6 });
    },
  });

  // ====================================================================== 2
  const Q2 = { ...QUENTIN, x: 540, y: 1720, s: 1.0 };
  S.scenes.push({
    id: 'lab', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Tahun 1991, di laboratorium komputer Universitas Cambridge,',
    say: 'Tahun 1991, di laboratorium komputer Universitas Kembrij,',
    shots: (sc) => [{ t: 0, ...at(F(Q2, 'bust')), zoom: 1.3 }, { t: sc.wt('cambridge') - 0.1, x: 540, y: F(Q2, 'bust')[1] - 60, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tc = sc.wt('cambridge');
      N().lab(ctx, { t: lt, floor: LAB_FLOOR });
      for (const x of [270, 810]) N().pc(ctx, x, DESK, 0.75, { t: lt + x });
      const typing = (k) => 1.25 + Math.abs(Math.sin(lt * 14 + k)) * 0.25;
      char(ctx, { ...RES1, x: 290, y: 1680, s: 0.88, t: lt, expr: 'smile', armL: typing(0), armR: typing(1), look: -0.3 });
      char(ctx, { ...RES2, x: 790, y: 1680, s: 0.88, t: lt, expr: 'smirk', armL: typing(2), armR: typing(3), look: 0.3 });
      char(ctx, { ...Q2, t: lt, expr: lt > tc ? 'smile' : 'neutral', armR: lt > tc ? 2.3 : 0.3 });
      const a = pop(lt, tc - 0.05);
      if (a > 0) root.D.label(ctx, 'CAMBRIDGE · 1991', 540, F(Q2, 'face')[1] - 240, { size: 70, color: '#ffffff', scale: a, alpha: clamp(a) });
    },
  });

  // ====================================================================== 3
  S.scenes.push({
    id: 'pot', trans: { type: 'push', dur: 0.3, focus: [540, 1100] },
    text: 'cuma ada satu teko kopi untuk banyak peneliti.',
    shots: (sc) => [{ t: 0, x: 500, y: 960, zoom: 1.55 }, { t: sc.wt('banyak') - 0.1, x: 530, y: 1180, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const tb = sc.wt('banyak');
      const [px, py] = kitchen(ctx, lt);
      const po = { x: px, y: py, s: 0.9 };
      pot(ctx, { ...po, t: lt, level: 0.85, expr: lt > tb ? 'shock' : 'smug', feet: false, shake: lt > tb ? 0.4 : 0 });
      const a1 = pop(lt, 0.15);
      if (a1 > 0) root.D.label(ctx, '1 TEKO', px, 660, { size: 74, color: '#ffd23f', scale: a1, alpha: clamp(a1) });
      // a crowd of thirsty researchers squeezes in from both sides
      const crowd = [[RES1, 160, 1700, -1], [RES2, 340, 1740, -1], [QUENTIN, 740, 1740, 1], [PAUL, 920, 1700, 1]];
      crowd.forEach(([c, x, y, sd], i) => {
        const q = pop(lt, tb - 0.1 + i * 0.07, 0.3); if (q <= 0) return;
        char(ctx, { ...c, x: x + sd * (1 - q) * 500, y, s: 0.9, t: lt, expr: 'worried', armL: sd < 0 ? 2.2 : 0.3, armR: sd > 0 ? 2.2 : 0.3, look: -sd * 0.8, flip: sd > 0 });
      });
    },
  });

  // ====================================================================== 4
  const Q4 = { ...QUENTIN, x: 540, y: 1740, s: 1.05 };
  S.scenes.push({
    id: 'walk', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Mereka harus jalan jauh, naik turun tangga,',
    shots: (sc) => [{ t: 0, x: 540, y: 1300, zoom: 1.1 }, { t: sc.wt('tangga') - 0.1, ...at(F(Q4, 'bust')), zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('tangga');
      N().corridor(ctx, { t: lt, sign: 'TROJAN ROOM →' });
      const k = ease.inOut(seg(lt, 0, sc.dur || 3)), s = lerp(0.75, Q4.s, k), y = lerp(1540, Q4.y, k);
      char(ctx, { ...Q4, s, y, t: lt * 1.3, walk: true, expr: lt > tt ? 'panic' : 'worried', sweat: 1, lean: 0.06, armR: 1.1, squash: 1 + Math.sin(lt * 18) * 0.03 });
      // mug in hand
      const [fx, fy] = F({ ...Q4, s, y }, 'face');
      ctx.beginPath(); ctx.roundRect(fx + 120 * s, fy + 150 * s, 50 * s, 60 * s, 6); root.D.fs(ctx, '#f4f4ee', root.D.INK, 4);
      if (lt > tt) T().spray(ctx, fx, fy - 30 * s, { t: lt, s: s * 1.1 });
    },
  });

  // ====================================================================== 5
  S.scenes.push({
    id: 'empty', trans: { type: 'cut' },
    text: 'dan sering sampai di sana, tekonya *kosong*.',
    shots: (sc) => [{ t: 0, x: 600, y: 1180, zoom: 0.95 }, { t: sc.wt('kosong') - 0.1, x: 492, y: 930, zoom: 1.9, shake: 0.3 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kosong');
      const [px, py] = kitchen(ctx, lt);
      pot(ctx, { x: px, y: py, s: 0.9, t: lt, level: 0, steam: 0, expr: lt > tk - 0.1 ? 'sad' : 'worried', feet: false });
      const q = ease.outCubic(seg(lt, 0, 0.8));
      const m = act(lt, [[0, { expr: 'smile', armR: 1.4, headScale: 1, eyeScale: 1 }], [tk - 0.1, { expr: 'shock', armR: 2.6, headScale: 1.3, eyeScale: 1.5, _d: 0.12 }]]);
      char(ctx, { ...RES1, x: lerp(-250, 900, q), y: 1720, s: 0.95, t: lt, walk: q < 1, flip: true, look: -1, ...m });
      if (lt > tk + 0.1) T().emanata(ctx, px + 40, 760, '...', { q: seg(lt, tk + 0.1, tk + 0.35), t: lt, s: 0.6, color: '#ffffff' });
    },
  });

  // ====================================================================== 6
  const Q6 = { ...QUENTIN, x: 360, y: 1740, s: 1.0 }, P6 = { ...PAUL, x: 720, y: 1740, s: 1.0 };
  S.scenes.push({
    id: 'idea', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Akhirnya dua peneliti, Quentin dan Paul, punya ide.',
    say: 'Akhirnya dua peneliti, Kwentin dan Pol, punya ide.',
    shots: (sc) => [{ t: 0, x: 540, y: F(Q6, 'bust')[1], zoom: 1.15 }, { t: sc.wt('ide') - 0.1, x: 540, y: F(Q6, 'face')[1] + 20, zoom: 1.35 }],
    draw(ctx, lt, p, sc) {
      const ti = sc.wt('ide'), tq = sc.wt('quentin'), tp = sc.wt('paul');
      N().lab(ctx, { t: lt, floor: LAB_FLOOR });
      const jump = (t0) => (lt > t0 ? Math.max(0, Math.sin((lt - t0) * 9)) * 60 * Math.exp(-(lt - t0) * 2) : 0);
      const e = lt > ti - 0.05 ? 'laugh' : 'determined';
      char(ctx, { ...Q6, t: lt, expr: e, armR: lt > ti ? 2.8 : 0.4, point: lt > ti ? 1 : 0, jump: jump(ti), look: 0.5 });
      char(ctx, { ...P6, t: lt, expr: e, armL: lt > ti ? 2.8 : 0.4, jump: jump(ti + 0.08), look: -0.5, flip: true });
      const a = pop(lt, tq - 0.05), b = pop(lt, tp - 0.05);
      if (a > 0) root.D.label(ctx, 'QUENTIN', Q6.x, F(Q6, 'face')[1] - 190, { size: 56, color: '#ffffff', scale: a, alpha: clamp(a) });
      if (b > 0) root.D.label(ctx, 'PAUL', P6.x, F(P6, 'face')[1] - 190, { size: 56, color: '#ffffff', scale: b, alpha: clamp(b) });
      const c = pop(lt, ti - 0.05, 0.3);
      if (c > 0) { // light bulb between them
        const bx = 540, by = F(Q6, 'face')[1] - 280;
        ctx.save(); ctx.translate(bx, by); ctx.scale(c, c);
        const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 160); g.addColorStop(0, 'rgba(255,230,120,.7)'); g.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = g; ctx.fillRect(-160, -160, 320, 320);
        root.D.ell(ctx, 0, 0, 52, 58); root.D.fs(ctx, '#ffe26a', root.D.INK, 6);
        ctx.beginPath(); ctx.rect(-26, 50, 52, 36); root.D.fs(ctx, '#9a9a9a', root.D.INK, 5);
        ctx.restore();
      }
    },
  });

  // ====================================================================== 7
  S.scenes.push({
    id: 'cam', trans: { type: 'whipLeft', dur: 0.3 },
    text: 'Mereka mengarahkan kamera ke teko itu,',
    shots: (sc) => [{ t: 0, x: 380, y: 1000, zoom: 1.2 }, { t: sc.wt('teko') - 0.1, x: 480, y: 950, zoom: 1.6 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('kamera'), tt = sc.wt('teko');
      const [px, py] = kitchen(ctx, lt);
      const cq = pop(lt, tk - 0.15, 0.3);
      if (cq > 0) N().cam(ctx, 210, 1142, 1.1 * cq, { t: lt, ang: 0.12 });
      const m = act(lt, [[0, { expr: 'neutral', armL: 0.3, armR: 0.3, squash: 1 }], [tt - 0.1, { expr: 'smug', armL: 2.6, armR: 0.3, squash: 1.06, _d: 0.15 }]]);
      pot(ctx, { x: px, y: py, s: 0.9, t: lt, level: 0.8, feet: false, blush: lt > tt, look: -0.9, ...m });
      if (lt > tt) T().emanata(ctx, px + 110, 760, '✦', { q: seg(lt, tt, tt + 0.25), t: lt, s: 0.5, color: '#ffd23f' });
    },
  });

  // ====================================================================== 8
  const Q8 = { ...QUENTIN, x: 330, y: 1700, s: 1.0 };
  S.scenes.push({
    id: 'screen', trans: { type: 'pull', dur: 0.3 },
    text: 'lalu gambarnya bisa dilihat dari komputer mereka.',
    shots: (sc) => [{ t: 0, x: 490, y: 1210, zoom: 1.2 }, { t: sc.wt('komputer') - 0.1, x: 500, y: 1220, zoom: 1.0 }],
    draw(ctx, lt, p, sc) {
      const tk = sc.wt('komputer');
      N().lab(ctx, { t: lt, floor: LAB_FLOOR, desks: true });
      N().pc(ctx, 600, DESK, 1.15, { t: lt, draw: feed(0.8) });
      const m = act(lt, [[0, { expr: 'neutral', headScale: 1, armR: 0.3 }], [tk - 0.1, { expr: 'laugh', headScale: 1.15, armR: 2.5, _d: 0.14 }]]);
      char(ctx, { ...Q8, t: lt, look: 0.9, ...m });
      if (lt > tk) T().emanata(ctx, 600, 820, '!', { q: seg(lt, tk, tk + 0.25), t: lt, s: 0.6, color: '#5fd35f' });
    },
  });

  // ====================================================================== 9
  S.scenes.push({
    id: 'grainy', trans: { type: 'push', dur: 0.3, focus: [540, 960] },
    text: 'Gambarnya hitam putih dan buram, tapi cukup untuk tahu: masih ada kopi atau tidak.',
    shots: () => [{ t: 0, x: 540, y: 1000, zoom: 1.0, creep: 0.05 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('masih'), tt = sc.wt('tidak');
      ctx.fillStyle = '#2c3330'; ctx.fillRect(-400, -400, 1880, 2700);
      const level = lt < tm - 0.1 ? 0.6 : lt < tt - 0.1 ? 0.85 : 0;
      N().crt(ctx, 540, 1400, 2.6, { t: lt, draw: feed(level, { refresh: 0.6 }) });
      const a = pop(lt, tm - 0.1), b = pop(lt, tt - 0.1);
      if (a > 0 && lt < tt - 0.1) root.D.label(ctx, 'ADA ✔', 540, 500, { size: 96, color: '#5fd35f', scale: a, alpha: clamp(a) });
      if (b > 0) root.D.label(ctx, 'HABIS ✗', 540, 500, { size: 96, color: '#ff5a5a', scale: b, alpha: clamp(b) });
    },
  });

  // ====================================================================== 10
  const P10 = { x: 540, y: 1560, s: 1.0 };
  S.scenes.push({
    id: 'web', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Ternyata, tahun 1993 gambar itu dipasang di internet.',
    shots: (sc) => [{ t: 0, ...at(PF(P10)), zoom: 1.2 }, { t: sc.wt('internet') - 0.1, x: 540, y: 1180, zoom: 0.95, shake: 0.4 }],
    draw(ctx, lt, p, sc) {
      const ti = sc.wt('internet');
      T().sunburst(ctx, 540, 1200, { t: lt, c1: '#8fd0ff', c2: '#6fb8f0' });
      const q = pop(lt, ti - 0.1, 0.35);
      if (q > 0) { // little globe with links bursting out
        ctx.save(); ctx.translate(540, 760); ctx.scale(q, q);
        root.D.ell(ctx, 0, 0, 150, 150); root.D.fs(ctx, '#2f6fd6', root.D.INK, 7);
        for (const a of [-0.6, 0, 0.6]) { ctx.beginPath(); ctx.ellipse(0, 0, 150 * Math.cos(a) || 1, 150, 0, 0, Math.PI * 2); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke(); }
        for (const yy of [-75, 0, 75]) root.D.line(ctx, -140, yy, 140, yy, 'rgba(255,255,255,.6)', 4);
        root.D.label(ctx, 'WWW', 0, 4, { size: 70, color: '#ffffff' });
        ctx.restore();
      }
      const a = pop(lt, sc.wt('1993') - 0.05);
      if (a > 0) root.D.label(ctx, '1993', 540, 1080, { size: 90, color: '#ffd23f', scale: a, alpha: clamp(a) });
      const m = act(lt, [[0, { expr: 'neutral', jump: 0, squash: 1, armL: 0.3, armR: 0.3 }], [ti - 0.1, { expr: 'shock', jump: 70, squash: 1.12, armL: 2.8, armR: 2.8, _d: 0.12 }], [ti + 0.35, { jump: 0, squash: 0.94 }], [ti + 0.5, { squash: 1, expr: 'happy' }]]);
      pot(ctx, { ...P10, t: lt, level: 0.8, ...m });
    },
  });

  // ====================================================================== 11
  const P11 = { x: 540, y: 1640, s: 1.0 };
  S.scenes.push({
    id: 'world', trans: { type: 'pull', dur: 0.3 },
    text: 'Orang di seluruh dunia ikut menonton… sebuah teko kopi.',
    say: 'Orang di seluruh dunia ikut menonton, sebuah teko kopi.',
    shots: (sc) => [{ t: 0, x: 540, y: 960, zoom: 1.0 }, { t: sc.wt('teko') - 0.12, ...at(PF(P11)), zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tt = sc.wt('teko');
      N().world(ctx, { t: lt, p: seg(lt, 0.1, tt) });
      const q = pop(lt, tt - 0.15, 0.3);
      if (q > 0) {
        ctx.save(); ctx.globalAlpha = clamp(q);
        const g = ctx.createRadialGradient(540, 1470, 30, 540, 1470, 420); g.addColorStop(0, 'rgba(255,220,120,.55)'); g.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = g; ctx.fillRect(100, 1050, 880, 840);
        ctx.restore();
        pot(ctx, { ...P11, s: P11.s * q, t: lt, level: 0.8, expr: 'smug', armR: 2.6, armL: 0.4, blush: true });
      }
    },
  });

  // ====================================================================== 12
  const P12 = { x: 492, y: 1090, s: 0.9 };
  S.scenes.push({
    id: 'famous', trans: { type: 'whipRight', dur: 0.3 },
    text: 'Lab itu jadi tujuan wisata.',
    shots: (sc) => [{ t: 0, x: 520, y: 1250, zoom: 0.95 }, { t: sc.wt('wisata') - 0.1, x: 492, y: 900, zoom: 1.9 }],
    draw(ctx, lt, p, sc) {
      const tw = sc.wt('wisata');
      const [px, py] = kitchen(ctx, lt);
      pot(ctx, { x: px, y: py, s: 0.9, t: lt, level: 0.85, feet: false, expr: lt > tw ? 'smug' : 'happy', blush: true, armR: 2.5 });
      [[TOUR1, 230, 1800, -1], [TOUR2, 850, 1800, 1]].forEach(([c, x, y, sd], i) => {
        const q = pop(lt, 0.05 + i * 0.12, 0.35);
        char(ctx, { ...c, x: x + sd * (1 - q) * 500, y, s: 0.92, t: lt, expr: 'laugh', armL: 2.3, armR: 2.3, look: -sd * 0.7, flip: sd > 0 });
        const f = Math.floor((lt + i * 0.37) * 2.2) % 3 === 0 && q >= 1 && lt < tw - 0.1; // camera flashes (wide shot only)
        if (f) T().burst(ctx, x - sd * 70, y - 420, 70, { color: '#ffffff', inner: '#fffbe0', n: 10 });
      });
    },
  });

  // ====================================================================== 13
  const P13 = { x: 540, y: 1560, s: 0.95 };
  S.scenes.push({
    id: 'auction', trans: { type: 'push', dur: 0.3, focus: [540, 1300] },
    text: 'Tahun 2001 kameranya dimatikan, dan tekonya laku dilelang lebih dari tiga ribu pound.',
    shots: (sc) => [{ t: 0, x: 520, y: 1200, zoom: 1.2 }, { t: sc.wt('dilelang') - 0.1, x: 540, y: 1240, zoom: 0.95 }],
    draw(ctx, lt, p, sc) {
      const td = sc.wt('dimatikan'), tl = sc.wt('dilelang');
      T().sunburst(ctx, 540, 1300, { t: lt, c1: lt > tl ? '#ffd36a' : '#9aa6b8', c2: lt > tl ? '#ffbf3a' : '#8a96a8', spin: 0.15 });
      if (lt < tl - 0.1) {
        N().cam(ctx, 760, 1420, 1.0, { t: lt, ang: lt > td ? 0.7 : 0.2, rec: lt < td });
        if (lt > td) T().smoke(ctx, 840, 1180, { t: lt, s: 0.6, n: 3, alpha: 0.5 });
      } else {
        const hit = clamp(Math.sin(seg(lt, tl - 0.1, tl + 0.5) * Math.PI * 3));
        N().gavel(ctx, 230, 1520, 1.1, { hit });
        const q = pop(lt, tl + 0.2, 0.3);
        if (q > 0) N().tag(ctx, 720, 960, 0.95 * q, '£3.350', { t: lt });
      }
      const m = act(lt, [[0, { expr: 'happy' }], [td - 0.05, { expr: 'sad', squash: 0.94, _d: 0.25 }], [tl - 0.1, { expr: 'shock', squash: 1.1, jump: 50, _d: 0.12 }], [tl + 0.4, { expr: 'smug', jump: 0, squash: 1 }]]);
      pot(ctx, { ...P13, x: lt < tl - 0.1 ? 420 : P13.x, t: lt, level: 0.6, steam: 0, ...m, blush: lt > tl + 0.4 });
    },
  });

  // ====================================================================== 14
  const Q14 = { ...QUENTIN, x: 400, y: 1740, s: 1.05 }, P14 = { x: 790, y: DESK + 2, s: 0.7 };
  S.scenes.push({
    id: 'punch', trans: { type: 'whipDown', dur: 0.3 },
    text: 'Salah satu penemuan besar internet berawal dari rasa malas jalan ke *dapur*.',
    shots: (sc) => [{ t: 0, x: 540, y: 1250, zoom: 1.0 }, { t: sc.wt('malas') - 0.1, x: 560, y: 1200, zoom: 1.3 }],
    draw(ctx, lt, p, sc) {
      const tm = sc.wt('malas'), td = sc.wt('dapur');
      N().lab(ctx, { t: lt, floor: LAB_FLOOR });
      N().pc(ctx, 470, DESK, 0.9, { t: lt, draw: feed(0.75) });
      const m = act(lt, [[0, { expr: 'smirk', lean: 0, armR: 0.3 }], [tm - 0.1, { expr: 'sleepy', lean: -0.12, armL: 2.9, armR: 2.9, _d: 0.3 }], [td - 0.1, { expr: 'smug', lean: -0.08, armR: 2.4, point: 1, _d: 0.14 }]]);
      char(ctx, { ...Q14, t: lt, ...m });
      if (lt > tm && lt < td - 0.1) root.D.zzz(ctx, 470, 1260, lt);
      pot(ctx, { ...P14, t: lt, level: 0.8, expr: lt > td - 0.1 ? 'laugh' : 'happy', armL: lt > td - 0.1 ? 2.6 : 0.4 });
    },
  });

  S.sfx = [
    { scene: 'hook', word: 'teko', type: 'pop' },
    { scene: 'lab', word: 'cambridge', type: 'chime', gain: 0.5 },
    { scene: 'pot', word: 'banyak', type: 'pops', dur: 0.6, gain: 0.5 },
    { scene: 'walk', at: 0.05, type: 'steps', sceneDur: true, gain: 0.6 },
    { scene: 'empty', word: 'kosong', type: 'slideDown', gain: 0.6 },
    { scene: 'idea', word: 'ide', type: 'chime', gain: 0.6 },
    { scene: 'cam', word: 'kamera', type: 'click' },
    { scene: 'screen', word: 'komputer', type: 'pop' },
    { scene: 'grainy', word: 'masih', type: 'tick' },
    { scene: 'grainy', word: 'tidak', type: 'boing', gain: 0.5 },
    { scene: 'web', word: 'internet', type: 'slideUp', gain: 0.6 },
    { scene: 'world', at: 0.1, type: 'pops', dur: 1.2, gain: 0.4 },
    { scene: 'famous', at: 0.3, type: 'click', gain: 0.6 },
    { scene: 'auction', word: 'dimatikan', type: 'powerdown', gain: 0.6 },
    { scene: 'auction', word: 'dilelang', type: 'thump' },
    { scene: 'punch', word: 'dapur', type: 'pop' },
  ];
  S.music.mood = { hook: 'light', lab: 'light', pot: 'light', walk: 'tense', empty: 'calm', idea: 'light', cam: 'light', screen: 'light', grainy: 'calm', web: 'action', world: 'action', famous: 'light', auction: 'tense', punch: 'light' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
