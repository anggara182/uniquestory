/* =========================================================================
 * stories/gelitik-id.js — "Kenapa Nggak Bisa Gelitikin Diri Sendiri" (3D, ~90 s) · set gang
 * Facts: you can't tickle yourself because the cerebellum predicts the sensory consequences of your own movements and
 * the somatosensory response is damped (Blakemore, Wolpert & Frith, 1998/2000, University College London). With a robot
 * the subject moved a lever and a robot arm stroked their palm with foam: self-produced = less ticklish; adding a delay of
 * about 0.1-0.3 s (or changing the direction) made it feel more ticklish, because the prediction no longer matched.
 * The same mechanism helps tell your own touch from someone else's (e.g. an insect on your arm).
 * Sources: Blakemore et al., Nature Neuroscience 1998; NeuroReport 2000; UCL news; Scientific American.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'gelitik-id', lang: 'id', title: 'Kenapa Nggak Bisa Gelitikin Diri Sendiri',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['gelitik-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#gelitik', '#faktaunik', '#sains', '#otak', '#psikologi'],
      caption: 'Coba gelitikin diri sendiri. Nggak geli kan? 😑 Otak kecil kamu udah nebak duluan rasanya.\n\nDi London, Sarah-Jayne Blakemore ngetes pake robot penggelitik: kalau kamu yang gerakin sendiri, biasa aja. Tapi pas robotnya dibikin telat sepersekian detik, langsung makin geli! 🤖🪶\n\nKamu paling nggak tahan digelitikin di mana? 👇\n\n#gelitik #faktaunik #sains #otak #psikologi #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.bright }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });

  // ---- shared helpers (week batch, Dec 2026): in-world boards, pops, chapter cards, TAMAT gag ----
  const hsh = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  const pop = (sc, lt, w, d = 0.05, f = 0.25, n) => { const a = clamp((lt - sc.wt(w, n) + d) / f); return a <= 0 ? 0.001 : a < 1 ? 1 + Math.sin(a * Math.PI) * 0.25 : 1; };
  const popT = (lt, t0, f = 0.25) => { const a = clamp((lt - t0) / f); return a <= 0 ? 0.001 : a < 1 ? 1 + Math.sin(a * Math.PI) * 0.25 : 1; };
  const out = (sc, lt, w, f = 0.2, n) => 1 - clamp((lt - sc.wt(w, n)) / f) * 0.999;
  const at = (sc, lt, w, d = 0.1, f = 0.35) => ease((lt - sc.wt(w) + d) / f);
  const chapter = (ctx, lt, kick, title, dur = 1.4) => { const a = ease(lt / 0.25) * (1 - ease((lt - dur) / 0.25)); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 30); root.C3D.panel(ctx, 160, 760, 760, 220, { a }); ctx.globalAlpha = a; root.C3D.kicker(ctx, 540, 830, kick, 'gold', 'center'); ctx.font = '800 72px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(title, 540, 925); ctx.restore(); };
  const flash = (ctx, lt, t0, col = '255,244,214') => { const e = lt - t0; if (e < 0 || e > 0.6) return; ctx.save(); ctx.fillStyle = `rgba(${col},${0.85 * (1 - e / 0.6)})`; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); };
  const stampT = (ctx, x, y, t, a, s = 1, col = '#ff6b6b') => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.translate(x, y); ctx.rotate(-0.16); const kk = (1.5 - Math.min(1, a) * 0.5) * s; ctx.scale(kk, kk); ctx.font = '900 110px Inter, sans-serif'; const w = ctx.measureText(t).width + 60; ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 140, 18); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 0, 8); ctx.restore(); };
  const board = (W, key, text, pos, s, o = {}) => W.prop(key, (L) => L.R.papan(text, { w: o.w || 1.7, h: o.h || 0.46, posts: false, bg: o.bg || '#f2ecd8', fg: o.fg || '#2a2622', font: o.font || 'bold 56px Georgia, serif' }), { pos, rot: [0, o.ry || 0, o.rz || 0], scale: s });
  const YEL = { bg: '#f2d24a', fg: '#1a1a20', font: 'bold 60px Arial' }, RED = { bg: '#c8242a', fg: '#ffffff', font: 'bold 60px Arial' }, NAVY = { bg: '#1a2a4a', fg: '#f2d24a', font: 'bold 60px Georgia, serif' }, GRN = { bg: '#1a8a3a', fg: '#ffffff', font: 'bold 60px Arial' }, WHT = { bg: '#f4f2ea', fg: '#1a1a20', font: 'bold 60px Arial' };
  // TAMAT gag: a black board drops in on "Tamat", tips over and falls on "belum"
  const tamat = (W, sc, lt, pos, ry = 0, w2 = 'belum') => { const tb = Math.max(0, lt - sc.wt(w2)); W.prop('tamat', (L) => L.R.papan('TAMAT', { w: 2.6, h: 0.8, posts: false, bg: '#141418', fg: '#f2d24a', font: 'bold 120px Georgia, serif' }), { pos: [pos[0], pos[1] - (1 - ease((lt - sc.wt('Tamat')) / 0.35)) * 5 - tb * tb * 9, pos[2]], rot: [0, ry, tb * 2.5], scale: lt < sc.wt('Tamat') - 0.05 ? 0.001 : 1 }); };
  const holdMove = (W, cam, lt, sc, A, B, tm, size0, size1) => W.cam(cam, [W.shot({ t: 0, ...A, ...(size0 ? { size: size0 } : {}) }), W.shot({ t: Math.max(0.3, tm - 0.9), ...A }), W.shot({ t: tm + 0.6, ...B }), W.shot({ t: sc.dur, ...B, ...(size1 ? { size: size1 } : {}) })], lt);
  const hold = (W, cam, lt, sc, A, s1) => W.cam(cam, [W.shot({ t: 0, ...A }), W.shot({ t: sc.dur, ...A, size: s1 || A.size * 0.92 })], lt);
  const steam = (W, x, y, z, k = 1, n = 40) => W.fx((fx, t, hh) => { for (let i = 0; i < n; i++) { const q = (t * 0.45 + hh(i)) % 1; fx.put(x + (hh(i * 3) - 0.5) * 0.25 * k + Math.sin(t * 2 + i) * 0.05 * k, y + q * 0.9 * k, z + (hh(i * 7) - 0.5) * 0.2 * k, (0.08 + q * 0.18) * k, (1 - q) * 0.35, '#f6f2ea'); } });
  const puff = (W, x, y, z, t0, lt, col = '#6a6a6a', n = 50, r = 0.8) => { const e = lt - t0; if (e < 0 || e > 1.4) return; W.fx((fx, t, hh) => { for (let i = 0; i < n; i++) { const a = hh(i) * 6.283, q = e / 1.4, rr = r * (0.2 + q) * (0.5 + hh(i * 3)); fx.put(x + Math.cos(a) * rr, y + q * 0.8 + hh(i * 5) * 0.4, z + Math.sin(a) * rr * 0.6, 0.25 + q * 0.4, (1 - q) * 0.7, col); } }); };
  const confetti = (W, x, y, z, t0, lt, n = 120) => { const e = lt - t0; if (e < 0 || e > 3) return; W.fx((fx, t, hh) => { for (let i = 0; i < n; i++) { const q = e / 3, a = hh(i) * 6.283, rr = 0.4 + hh(i * 3) * 1.8; fx.put(x + Math.cos(a) * rr * Math.min(1, e * 2), y + 1.2 * Math.min(1, e * 3) - q * q * 3 + hh(i * 5), z + Math.sin(a) * rr * 0.5, 0.05, 1 - q, ['#ff6b6b', '#ffd166', '#5ec8ff', '#7ae582', '#ff8fc8'][i % 5]); } }); };
  const rame = (W, o = {}) => { W.light({ sun: o.sun || 4.2, sunCol: '#ffcf8a', hemi: o.hemi || 0.5 }); W.grade({ sat: 1.3, warm: 0.1, vig: 0.3, grain: 0.015, lift: 0 }); };
  // ---- week-2 additions (Dec 2026): composition-v3 camera sugar. sh(t, o) = W.shot({ t, ...o }); o.who names the actor(s).
  // hm(W, cam, lt, sc, A, B, tm): hold A, one smooth move (≈1.5 s) to B around time tm, hold B (reference camera rule).
  const sh = (W, t, o) => W.shot({ t, ...o });
  const hm = (W, cam, lt, sc, A, B, tm, A0, B1) => W.cam(cam, [sh(W, 0, { ...A, ...(A0 || {}) }), sh(W, Math.max(0.3, tm - 0.8), A), sh(W, Math.min(sc.dur - 0.05, tm + 0.8), B), sh(W, sc.dur, { ...B, ...(B1 || {}) })], lt);
  const hd = (W, cam, lt, sc, A, A1) => W.cam(cam, [sh(W, 0, A), sh(W, sc.dur, { ...A, ...(A1 || {}) })], lt);
  const rig = (W, key, mk, pos, s = 1, ry = 0, set) => { const m = W.prop(key, mk, { pos, rot: [0, ry, 0], scale: s }); if (set && m.userData.set) m.userData.set(set); return m; };
  // ---- week-3 additions (Dec 2026): screen-space staging. mkPT(X, Z, A) → PT(r, d, y): r = metres to screen-right,
  // d = metres away from the camera, for a camera at azimuth A (deg) around (X, Z). RYA(A) = rotation that makes a +z-facing
  // prop face that camera; FC(A, turn) = actor dir toward the camera, turned by `turn` (−1 left … 1 right).
  const mkPT = (X, Z, A) => { const a = A * Math.PI / 180, rx = Math.cos(a), rz = -Math.sin(a), dx = -Math.sin(a), dz = -Math.cos(a); return (r, d = 0, y = 0.04) => [X + r * rx + d * dx, y, Z + r * rz + d * dz]; };
  const RYA = (A) => A * Math.PI / 180;
  const FC = (A, turn = 0) => { const a = A * Math.PI / 180 + turn * 0.8; return [Math.sin(a), Math.cos(a)]; };
  const act = (W, id, look, p, o, h = 1.55, dir) => W.actor(id, look, p[0], p[2], o, { h, dir, y: p[1] > 0.1 ? p[1] : 0.02 });
  const extra = (W, id, look, p, o, dir) => W.actor(id, look, p[0], p[2], o, { h: 1.5, res: 320, step: 12, dir, y: p[1] > 0.1 ? p[1] : 0.02 });

  const LK = {
    KAMU: { robe: '#2ab07a', outfit: 'tee', hair: 'tuft', hairColor: '#2a1a14', bottom: '#2a2a3a' },
    TEMEN: { robe: '#ff7a3a', outfit: 'shirt', hair: 'mop', hairColor: '#3a2218', bottom: '#3a3a52' },
    DOK: { robe: '#f4f4f0', outfit: 'shirt', hair: 'bun', hairColor: '#8a4a2a', bottom: '#3a3a44', glasses: true },
    OJOL: { robe: '#2a9a4a', outfit: 'shirt', hat: 'helm', bottom: '#2a2a30' },
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12); };
  const kamu = (W, o, r = -0.7, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.5, FC(A, turn));
  const temen = (W, o, r = 0.6, d = 0.5, turn = -0.4) => act(W, 'temen', LK.TEMEN, PT(r, d), o, 1.6, FC(A, turn));
  const dok = (W, o, r = -0.8, d = 0.3, turn = 0.5) => act(W, 'dok', LK.DOK, PT(r, d), o, 1.6, FC(A, turn));
  const otak = (W, set, p = PT(0.7, 0.8), s = 1.1) => rig(W, 'ot', (L) => L.M3.otak(), p, s, RY, set);
  const robo = (W, set, p = PT(0.6, 0.6), s = 1.0) => rig(W, 'rb', (L) => L.M3.robot(), p, s, RY, set);
  const bulu = (W, p, s = 1, rz = 0.4) => W.prop('bu', (L) => L.M3.bulu(), { pos: p, rot: [0, RY, rz], scale: s });
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const BP = PT(0.2, 0.9, 3.05), BL = PT(0.1, 0.9, 2.45);


  sc3({ id: 'hook', text: 'Coba gelitikin ketek kamu sendiri. Sekarang. Nggak geli, kan? Otak kamu udah *spoiler* duluan.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); kamu(W, { expr: lt > sc.wt('spoiler') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'scratchHead' }, { t: sc.wt('Nggak'), a: 'shrug' }, { t: sc.wt('spoiler'), a: 'armsCrossed' }] }, -0.2, 0.2, 0.1);bulu(W, PT(0.9, 0.6, 0.6), pop(sc, lt, 'ketek', 0.05, 0.3) * 0.9, 0.5);bd(W, 'h_kt', 'GELITIKIN KETEK SENDIRI 🪶', BL, pop(sc, lt, 'ketek') * out(sc, lt, 'Nggak'), { ...YEL, w: 2.5, font: 'bold 48px Arial' }); bd(W, 'h_ng', 'NGGAK GELI 😑', BL, pop(sc, lt, 'Nggak') * out(sc, lt, 'spoiler'), { ...WHT, w: 1.8 });bd(W, 'h_sp', 'OTAK: SPOILER! 🙄', BL, pop(sc, lt, 'spoiler'), { ...RED, w: 2.0 });hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'bu', size: 'fs', az: A - 4 }, sc.wt('spoiler')); } });
  sc3({ id: 'temen', text: 'Tapi pas temen kamu yang gelitikin? Belum nyentuh aja kamu udah *teriak*. Udah *kejang*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const tc = lt > sc.wt('Belum');kamu(W, { expr: lt > sc.wt('kejang') ? 'laugh' : tc ? 'panic' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Belum'), a: 'panic' }, { t: sc.wt('kejang'), a: 'laughBig' }], say: lt > sc.wt('teriak') && lt < sc.wt('kejang') ? 'AAAAA!' : undefined }, -0.6, 0.0, 0.3);temen(W, { expr: 'smirk', anim: [{ t: 0, a: 'sneak' }, { t: sc.wt('Belum'), a: 'rubHands' }] }, 0.5 - Math.min(1, lt / 2) * 0.3, 0.6);bd(W, 't_bl', 'BELUM NYENTUH 😱', BL, pop(sc, lt, 'Belum') * out(sc, lt, 'kejang'), { ...WHT, w: 2.0 }); bd(W, 't_kj', 'UDAH KEJANG 🤣', BL, pop(sc, lt, 'kejang'), { ...YEL, w: 1.9 });hd(W, cam, lt, sc, { who: ['kamu', 'temen'], size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'kecil', text: 'Pelakunya bagian belakang otak kamu. Namanya *otak* kecil. Kerjanya ngatur gerakan, sama satu lagi: *nebak*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); otak(W, { glow: lt > sc.wt('kecil') ? 0.6 + Math.sin(lt * 6) * 0.4 : 0, look: -0.4, brow: lt > sc.wt('nebak') ? 1 : 0 }, PT(0.7, 0.8), pop(sc, lt, 'Pelakunya', 0.05, 0.3) * 1.1);dok(W, { expr: 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('kecil'), a: 'point' }, { t: sc.wt('nebak'), a: 'pointUp' }] }, -0.7, 0.3);bd(W, 'k_ok', 'OTAK KECIL (SEREBELUM)', BP, pop(sc, lt, 'kecil') * out(sc, lt, 'nebak'), { ...NAVY, w: 2.5, font: 'bold 46px Arial' }); bd(W, 'k_nb', 'TUGAS: GERAK + NEBAK 🔮', BP, pop(sc, lt, 'nebak'), { ...YEL, w: 2.4, font: 'bold 48px Arial' });hd(W, cam, lt, sc, { who: 'dok', prop: 'ot', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'tebak', text: 'Tiap kamu gerak, otak kecil udah ngitung duluan rasanya kayak apa. Jadi pas jari kamu nyentuh, otak bilang: oh, udah tau. *Biasa* aja.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); otak(W, { glow: 0.5, look: 0.4, brow: lt > sc.wt('Biasa') ? -1 : 0 }, PT(0.8, 0.9), 1.0);kamu(W, { expr: lt > sc.wt('Biasa') ? 'calm' : 'smile', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('nyentuh'), a: 'scratchHead' }, { t: sc.wt('Biasa'), a: 'shrug' }] }, -0.6, 0.1);bd(W, 'e_pr', 'PREDIKSI DULUAN 🧮', BP, pop(sc, lt, 'ngitung') * out(sc, lt, 'nyentuh'), { ...WHT, w: 2.0 }); bd(W, 'e_tau', 'OTAK: "UDAH TAU."', BP, pop(sc, lt, 'nyentuh') * out(sc, lt, 'Biasa'), { ...NAVY, w: 2.2 });bd(W, 'e_bs', 'BIASA AJA 😑', BP, pop(sc, lt, 'Biasa'), { ...YEL, w: 1.8 });hd(W, cam, lt, sc, { who: 'kamu', prop: 'ot', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'film', text: 'Kayak nonton film horor, tapi temen sebelah kamu udah ngasih tau kapan setannya *nongol*. Kaget? *Nggak*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); W.prop('mj', (L) => L.R.mejaPenuh(3), { pos: PT(1.3, 1.3, 0.02), rot: [0, RY, 0] });kamu(W, { expr: lt > sc.wt('Nggak') ? 'calm' : 'worried', anim: [{ t: 0, a: 'nervous' }, { t: sc.wt('Kaget'), a: 'shrug' }, { t: sc.wt('Nggak'), a: 'armsCrossed' }] }, -0.6, 0.1, 0.2);temen(W, { expr: 'smirk', anim: [{ t: 0, a: 'shush' }, { t: sc.wt('nongol'), a: 'point' }], say: lt > sc.wt('setannya') && lt < sc.wt('Kaget') ? 'Bentar lagi nongol' : undefined }, 0.4, 0.5);bd(W, 'f_hr', 'FILM HOROR 👻', BP, pop(sc, lt, 'horor') * out(sc, lt, 'Kaget'), { ...RED, w: 1.9 }); bd(W, 'f_sp', 'UDAH DI-SPOILER 🙄', BP, pop(sc, lt, 'Kaget'), { ...WHT, w: 2.1 });hd(W, cam, lt, sc, { who: ['kamu', 'temen'], size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'lab', text: 'Ini beneran diteliti. Di London, ilmuwan Sarah-Jayne Blakemore ngetes orang pake *robot* penggelitik.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); robo(W, { arm: 0.5 + Math.sin(lt * 4) * 0.5, look: -0.5 }, PT(0.7, 0.7), pop(sc, lt, 'robot', 0.05, 0.3) * 1.0);dok(W, { expr: 'smile', anim: [{ t: 0, a: 'wave' }, { t: sc.wt('ngetes'), a: 'explain' }, { t: sc.wt('robot'), a: 'present' }] }, -0.6, 0.3);bd(W, 'l_ld', 'LONDON 🇬🇧 ILMUWAN BENERAN', BP, pop(sc, lt, 'London') * out(sc, lt, 'robot'), { ...WHT, w: 2.5, font: 'bold 46px Arial' }); bd(W, 'l_rb', 'ROBOT PENGGELITIK 🤖', BP, pop(sc, lt, 'robot'), { ...YEL, w: 2.3 });hd(W, cam, lt, sc, { who: 'dok', prop: 'rb', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'robot', text: 'Orang gerakin tuasnya sendiri, robotnya gelitikin telapak tangan. Rasanya? *Biasa*. Soalnya otaknya tau.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); robo(W, { arm: 0.5 + Math.sin(lt * 5) * 0.5, look: 0.5 }, PT(-0.6, 0.6), 1.2);kamu(W, { expr: lt > sc.wt('Biasa') ? 'calm' : 'smile', anim: [{ t: 0, a: 'push' }, { t: sc.wt('Rasanya'), a: 'shrug' }, { t: sc.wt('otaknya'), a: 'pointUp' }] }, 0.95, 0.4, -0.5);bd(W, 'r_ts', 'KAMU GERAKIN SENDIRI 🕹️', BP, pop(sc, lt, 'tuasnya') * out(sc, lt, 'Rasanya'), { ...WHT, w: 2.4, font: 'bold 48px Arial' }); bd(W, 'r_bs', 'RASANYA: BIASA 😑', BP, pop(sc, lt, 'Rasanya'), { ...YEL, w: 2.1 });hd(W, cam, lt, sc, { who: 'kamu', prop: 'rb', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'telat', text: 'Nah, ini gilanya. Robotnya dibikin telat. Cuma sepersekian detik. Dan tiba-tiba… makin *geli*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const lg = lt > sc.wt('telat'); robo(W, { arm: 0.5 + Math.sin((lt - (lg ? 0.25 : 0)) * 5) * 0.5, lag: lg ? 0.6 + Math.sin(lt * 10) * 0.4 : 0, look: 0.5, brow: lg ? 1 : 0 }, PT(-0.6, 0.6), 1.2);kamu(W, { expr: lt > sc.wt('geli') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'push' }, { t: sc.wt('geli'), a: 'laughBig' }], say: lt > sc.wt('geli') ? 'HAHAHA!' : undefined }, 0.95, 0.4, -0.5);bd(W, 'l_gl', 'NAH, INI GILANYA', BP, pop(sc, lt, 'gilanya') * out(sc, lt, 'telat'), { ...YEL, w: 2.0 }); bd(W, 'l_dl', 'DELAY ⏱️ SEPERSEKIAN DETIK', BP, pop(sc, lt, 'telat') * out(sc, lt, 'geli'), { ...RED, w: 2.5, font: 'bold 46px Arial' });bd(W, 'l_mk', 'MAKIN GELI 🤣', BP, pop(sc, lt, 'geli'), { ...WHT, w: 1.9 });hm(W, cam, lt, sc, { who: 'kamu', prop: 'rb', size: 'fs', az: A + 6 }, { who: 'kamu', size: 'fs', az: A - 4 }, sc.wt('geli')); } });
  sc3({ id: 'kenapa', text: 'Soalnya tebakan otak kamu meleset. Yang nggak bisa ditebak, rasanya makin *kenceng*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); otak(W, { glow: lt > sc.wt('meleset') ? 1 : 0.3, look: -0.3, brow: lt > sc.wt('meleset') ? 1 : 0 }, PT(0.7, 0.8), 1.1);W.fx((fx, t, hh) => { if (lt < sc.wt('meleset')) return; const p = PT(0.7, 0.8); for (let i = 0; i < 24; i++) { const q = (t * 1.5 + hh(i)) % 1; fx.put(p[0] + (hh(i * 5) - 0.5) * 2, 1.0 + q * 1.4, p[2] + 0.3, 0.05, 0.9 * (1 - q), i % 2 ? '#ffd23a' : '#ff6b6b'); } });dok(W, { expr: lt > sc.wt('meleset') ? 'shock' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('meleset'), a: 'startle' }, { t: sc.wt('kenceng'), a: 'count' }] }, -0.7, 0.3);bd(W, 'n_ml', 'TEBAKAN MELESET ❌', BP, pop(sc, lt, 'meleset') * out(sc, lt, 'kenceng'), { ...RED, w: 2.2 }); bd(W, 'n_kc', 'NGGAK KETEBAK = MAKIN GELI', BP, pop(sc, lt, 'kenceng'), { ...YEL, w: 2.5, font: 'bold 46px Arial' });hd(W, cam, lt, sc, { who: 'dok', prop: 'ot', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'guna', text: 'Ini juga yang bikin kamu bisa bedain sentuhan sendiri sama sentuhan orang lain. Misalnya ada *semut*. Atau *tangan* asing.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const sm = lt > sc.wt('semut');W.fx((fx, t, hh) => { if (!sm) return; const p = PT(-0.5, 0.1); for (let i = 0; i < 6; i++) { const q = (t * 0.4 + i / 6) % 1; fx.put(p[0] - 0.25 + q * 0.5, 0.9 + q * 0.2, p[2] + 0.2, 0.025, 1, '#1a1210'); } });kamu(W, { expr: sm ? 'shock' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('semut'), a: 'startle' }, { t: sc.wt('tangan'), a: 'recoil' }] }, -0.5, 0.1, 0.2);temen(W, { expr: 'smirk', anim: [{ t: 0, a: 'sneak' }, { t: sc.wt('tangan'), a: 'beckon' }] }, 0.5, 0.6);bd(W, 'g_bd', 'SENTUHAN SENDIRI VS ORANG LAIN', BP, pop(sc, lt, 'bedain') * out(sc, lt, 'semut'), { ...WHT, w: 2.5, font: 'bold 44px Arial' }); bd(W, 'g_sm', 'SEMUT? 🐜', BP, pop(sc, lt, 'semut') * out(sc, lt, 'tangan'), { ...YEL, w: 1.6 });bd(W, 'g_tg', 'TANGAN ASING? 🖐️', BP, pop(sc, lt, 'tangan'), { ...RED, w: 2.0 });hd(W, cam, lt, sc, { who: ['kamu', 'temen'], size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'akhir', text: 'Jadi kalau mau geli, kamu butuh orang lain. Atau robot yang *telat*. Kayak ojol kamu.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); robo(W, { arm: 0.5 + Math.sin((lt - 0.25) * 5) * 0.5, lag: 0.8, look: 0.4 }, PT(-1.0, 0.9), 1.1);kamu(W, { expr: lt > sc.wt('ojol') ? 'smirk' : 'laugh', anim: [{ t: 0, a: 'laughBig' }, { t: sc.wt('robot'), a: 'point' }, { t: sc.wt('ojol'), a: 'armsCrossed' }] }, 0.3, 0.6, -0.3);act(W, 'ojol', LK.OJOL, PT(1.1, 0.1), { expr: 'smile', anim: [{ t: 0, a: 'hurry' }, { t: sc.wt('ojol'), a: 'wave' }], say: lt > sc.wt('ojol') ? 'Maaf telat, Kak' : undefined }, 1.6, FC(A, -0.3));bd(W, 'z_bt', 'BUTUH ORANG LAIN 🤝', BP, pop(sc, lt, 'butuh') * out(sc, lt, 'robot'), { ...WHT, w: 2.1 }); bd(W, 'z_rt', 'ATAU ROBOT YANG TELAT 🤖', BP, pop(sc, lt, 'robot') * out(sc, lt, 'ojol'), { ...YEL, w: 2.4, font: 'bold 48px Arial' });bd(W, 'z_oj', 'KAYAK OJOL KAMU ⏱️', BP, pop(sc, lt, 'ojol') * 0.95, { ...RED, w: 2.1 });hm(W, cam, lt, sc, { who: 'kamu', prop: 'rb', size: 'fs', az: A + 6 }, { who: ['kamu', 'ojol'], size: 'fs', az: A - 4 }, sc.wt('ojol')); } });

  S.sfx = [{ scene: 'hook', word: 'Nggak', type: 'scratch', gain: 0.45 }, { scene: 'hook', word: 'spoiler', type: 'boing', gain: 0.5 },
    { scene: 'temen', word: 'teriak', type: 'bang', gain: 0.45 }, { scene: 'temen', word: 'kejang', type: 'chatter', gain: 0.45 },
    { scene: 'kecil', word: 'kecil', type: 'pop', gain: 0.45 }, { scene: 'kecil', word: 'nebak', type: 'slideUp', gain: 0.4 },
    { scene: 'tebak', word: 'Biasa', type: 'thump', gain: 0.45 },
    { scene: 'film', word: 'nongol', type: 'scratch', gain: 0.45 },
    { scene: 'lab', word: 'robot', type: 'clang', gain: 0.45 },
    { scene: 'robot', word: 'Biasa', type: 'thump', gain: 0.4 },
    { scene: 'telat', word: 'gilanya', type: 'bang', gain: 0.45 }, { scene: 'telat', word: 'telat', type: 'slideDown', gain: 0.4 }, { scene: 'telat', word: 'geli', type: 'chatter', gain: 0.5 },
    { scene: 'kenapa', word: 'meleset', type: 'boing', gain: 0.45 },
    { scene: 'guna', word: 'semut', type: 'pop', gain: 0.45 }, { scene: 'guna', word: 'tangan', type: 'whoosh', gain: 0.45 },
    { scene: 'akhir', word: 'ojol', type: 'boing', gain: 0.55 }];
  S.music.mood = { hook: 'tense', temen: 'light', kecil: 'calm', tebak: 'calm', film: 'tense', lab: 'calm', robot: 'calm', telat: 'light', kenapa: 'calm', guna: 'light', akhir: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
