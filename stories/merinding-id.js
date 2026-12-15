/* =========================================================================
 * stories/merinding-id.js — "Kenapa Kita Merinding" (3D, ~90 s) · set gang
 * Facts: goosebumps happen when the tiny arrector pili muscle at each hair follicle contracts and pulls the hair upright,
 * raising the skin around it. In furry animals this fluffs the coat: it traps warm air and makes the animal look bigger
 * (a startled cat). Humans have little body hair, so the reflex is largely vestigial. Triggers: cold, fear (adrenaline)
 * and strong emotion (music, a big moment). In 2020 a Harvard team led by Ya-Chieh Hsu (Cell) showed in mice that the
 * muscle and its sympathetic nerve also form a niche that activates hair-follicle stem cells (cold → new hair growth).
 * Sources: Cell 2020 (Shwartz et al.); Harvard Gazette; Science News; Salon.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'merinding-id', lang: 'id', title: 'Kenapa Kita Merinding',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['merinding-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#merinding', '#faktaunik', '#sains', '#tubuh', '#evolusi'],
      caption: 'Merinding pas dengerin lagu galau? Itu badan kamu lagi nyoba ngembangin bulu… yang udah nggak ada 🐔\n\nTiap bulu punya otot mini yang narik dia berdiri. Di kucing, bulunya ngembang biar keliatan gede & anget. Di manusia? Sisa evolusi. Tapi riset Harvard 2020 nemu: sistem ini juga bantu rambut tumbuh (di tikus).\n\nKamu paling sering merinding pas apa? 👇\n\n#merinding #faktaunik #sains #tubuh #evolusi #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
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
    KAMU: { robe: '#3a6ab8', outfit: 'tee', hair: 'bob', hairColor: '#2a1a14', bottom: '#2a2a3a', phones: true, phonesCol: '#f4f4f0' },
    DOK: { robe: '#f4f4f0', outfit: 'shirt', hair: 'bun', hairColor: '#2a2022', bottom: '#3a3a44', glasses: true },
    BAPAK: { robe: '#c83a3a', outfit: 'tee', hat: 'peci', bottom: '#2a2a30', mustache: true },
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg, night = false) => { W.buckets(false); W.time(night ? 'night' : 'day'); W.preset('warga', lt, tg, { skip: SKIPK }); if (!night) rame(W); W.focus(X, Z, 12); };
  const kamu = (W, o, r = -0.8, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.5, FC(A, turn));
  const kulit = (W, set, p = PT(0.6, 0.8, 0.9), s = 0.8) => rig(W, 'kl', (L) => L.M3.kulit(), p, s, RY, set);
  const kc = (W, set, p = PT(0.6, 0.6), s = 1.3) => rig(W, 'kc', (L) => L.M3.kucing(), p, s, RY + 0.4, set);
  const meja = (W, p) => W.prop('mj', (L) => L.R.mejaPenuh(2), { pos: p, rot: [0, RY, 0] });
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const upAt = (sc, lt, w, f = 0.6, n) => ease((lt - sc.wt(w, n)) / f);
  const breath = (W, p, on) => W.fx((fx, t, hh) => { if (!on) return; for (let i = 0; i < 20; i++) { const q = (t * 0.8 + hh(i)) % 1; fx.put(p[0] + q * 0.3, p[1] + q * 0.2, p[2] + 0.2, 0.06 + q * 0.12, 0.5 * (1 - q), '#eef6ff'); } });


  sc3({ id: 'hook', text: 'Kamu merinding denger lagu galau? Itu badan kamu lagi nyoba ngembangin *bulu*. Bulu yang udah *nggak* ada.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg, true); meja(W, PT(0.6, 0.9, 0.02)); kulit(W, { up: upAt(sc, lt, 'bulu') }, PT(0.6, 0.9, 0.82), pop(sc, lt, 'merinding', 0.05, 0.3) * 0.55);kamu(W, { expr: lt > sc.wt('nggak') ? 'shock' : 'cry', anim: [{ t: 0, a: 'groove' }, { t: sc.wt('merinding'), a: 'shiver' }, { t: sc.wt('nggak'), a: 'startle' }] });bd(W, 'h_gl', 'LAGU GALAU 🎧', PT(0.2, 0.9, 2.6), pop(sc, lt, 'galau') * out(sc, lt, 'bulu'), { ...NAVY, w: 1.8 }); bd(W, 'h_bl', 'NGEMBANGIN BULU 🐔', PT(0.2, 0.9, 2.6), pop(sc, lt, 'bulu') * out(sc, lt, 'nggak'), { ...YEL, w: 2.1 });bd(W, 'h_ng', 'BULUNYA? UDAH NGGAK ADA', PT(0.2, 0.9, 2.6), pop(sc, lt, 'nggak'), { ...RED, w: 2.4, font: 'bold 50px Arial' });hm(W, cam, lt, sc, { who: 'kamu', size: 'ms', az: A + 6 }, { who: 'kamu', prop: 'kl', size: 'fs', az: A - 4 }, sc.wt('bulu')); } });
  sc3({ id: 'otot', text: 'Tiap helai bulu di kulit kamu punya otot mini. Otot ini narik bulunya sampai *berdiri*. Kulitnya ikut nyembul. Jadilah kulit *ayam*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); kulit(W, { up: upAt(sc, lt, 'berdiri') }, PT(0.1, 0.9, 0.04), 1.0);rig(W, 'ay', (L) => L.M2.ayam({ col: '#f4f0e6', lobe: '#d8302a' }), PT(1.3, 1.2), pop(sc, lt, 'ayam', 0.05, 0.3) * 1.2, RY, { look: -0.4, brow: 1 });kamu(W, { expr: lt > sc.wt('ayam') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('berdiri'), a: 'pointUp' }, { t: sc.wt('ayam'), a: 'laughBig' }] }, -1.1, 0.2);bd(W, 'o_zm', 'KULIT KAMU, DI-ZOOM 🔍', PT(0.1, 1.0, 2.6), (lt < 0.15 ? popT(lt, 0) : 1) * out(sc, lt, 'otot'), { ...NAVY, w: 2.3 }); bd(W, 'o_ot', 'OTOT MINI 💪', PT(0.1, 1.0, 2.6), pop(sc, lt, 'otot') * out(sc, lt, 'ayam'), { ...WHT, w: 1.6 }); bd(W, 'o_ay', 'KULIT AYAM 🐔', PT(0.1, 1.0, 2.6), pop(sc, lt, 'ayam'), { ...YEL, w: 1.7 });hd(W, cam, lt, sc, { who: [], prop: 'kl', size: 3.6, az: A + 6, el: 22 }, { az: A - 4, size: 3.8 }); } });
  sc3({ id: 'kucing', text: 'Coba liat kucing yang kaget. Bulunya ngembang. Badannya keliatan dua kali lebih *gede*. Musuh mikir dua *kali*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const pf = upAt(sc, lt, 'ngembang', 0.4); kc(W, { puff: pf, look: 0.6, brow: pf > 0.5 ? -1 : 0 }, PT(0.4, 0.6), 1.3 + upAt(sc, lt, 'gede', 0.4) * 0.5);W.actor('bp', LK.BAPAK, ...[PT(-0.9, 0.4)[0], PT(-0.9, 0.4)[2]], { expr: lt > sc.wt('mikir') ? 'shock' : 'calm', anim: [{ t: 0, a: 'sweep' }, { t: sc.wt('kaget'), a: 'startle' }, { t: sc.wt('mikir'), a: 'recoil' }] }, { h: 1.62, dir: FC(A, 0.8) });bd(W, 'c_gd', '2× LEBIH GEDE', PT(0.3, 0.9, 2.6), pop(sc, lt, 'gede') * out(sc, lt, 'mikir'), { ...WHT, w: 1.7 }); bd(W, 'c_mk', 'MUSUH MIKIR DUA KALI 🤔', PT(0.3, 0.9, 2.6), pop(sc, lt, 'mikir'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });hd(W, cam, lt, sc, { who: 'bp', prop: 'kc', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'dingin', text: 'Pas kedinginan juga sama. Bulu berdiri, nangkep udara anget di sela-selanya. Kayak pake *jaket* bawaan.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); kc(W, { puff: 1, look: -0.3, eyes: 0.4 }, PT(0.8, 0.6), 1.4); breath(W, PT(-0.5, 0.0, 1.3), true);kamu(W, { expr: lt > sc.wt('jaket') ? 'smile' : 'worried', anim: [{ t: 0, a: 'shiver' }, { t: sc.wt('jaket'), a: 'rubHands' }] }, -0.6, 0.0);bd(W, 'd_ud', 'NANGKEP UDARA ANGET', PT(0.3, 0.9, 2.6), pop(sc, lt, 'udara') * out(sc, lt, 'jaket'), { ...WHT, w: 2.3 }); bd(W, 'd_jk', 'JAKET BAWAAN 🧥', PT(0.3, 0.9, 2.6), pop(sc, lt, 'jaket'), { ...YEL, w: 1.9 });hd(W, cam, lt, sc, { who: 'kamu', prop: 'kc', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'manusia', text: 'Masalahnya, manusia udah nggak punya bulu tebel. Jadi pas merinding, yang ngembang… *nggak* ada. Nakutin musuh? *Nggak*. Anget? Juga *nggak*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); kulit(W, { up: upAt(sc, lt, 'merinding') * 0.6 }, PT(0.7, 0.9, 0.04), 0.8); kc(W, { puff: 1, look: -0.5, brow: 1 }, PT(1.4, 1.4), 0.9);kamu(W, { expr: lt > sc.wt('Anget') ? 'laugh' : 'worried', anim: [{ t: 0, a: 'shrug' }, { t: sc.wt('Nakutin'), a: 'headShake' }, { t: sc.wt('Anget'), a: 'facepalm' }] }, -0.8, 0.1);bd(W, 'm_ng', 'YANG NGEMBANG: NGGAK ADA', PT(0.3, 0.9, 2.6), pop(sc, lt, 'merinding') * out(sc, lt, 'Nakutin'), { ...WHT, w: 2.4, font: 'bold 48px Arial' });bd(W, 'm_nk', 'NAKUTIN MUSUH? ❌', PT(-0.3, 0.9, 2.3), pop(sc, lt, 'Nakutin') * 0.8, { ...RED, w: 1.9 }); bd(W, 'm_an', 'ANGET? ❌', PT(0.8, 1.0, 2.75), pop(sc, lt, 'Anget') * 0.8, { ...RED, w: 1.3 });hd(W, cam, lt, sc, { who: 'kamu', prop: 'kl', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'sisa', text: 'Ilmuwan nyebutnya sisa evolusi. Fitur lama yang masih *nyala*. Kayak aplikasi bawaan yang nggak bisa kamu *hapus*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); W.prop('hp', (L) => L.WK.hpJam('MERINDING', 'Aplikasi bawaan · tidak bisa dihapus'), { pos: PT(0.7, 0.8), rot: [0, RY, 0], scale: pop(sc, lt, 'aplikasi', 0.05, 0.3) * 0.8 });W.actor('dok', LK.DOK, ...[PT(-0.5, 0.3)[0], PT(-0.5, 0.3)[2]], { expr: lt > sc.wt('hapus') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('nyala'), a: 'pointUp' }, { t: sc.wt('hapus'), a: 'shrug' }] }, { h: 1.6, dir: FC(A, 0.5) });bd(W, 's_ev', 'SISA EVOLUSI 🦴', PT(0.2, 0.9, 2.95), pop(sc, lt, 'evolusi') * out(sc, lt, 'aplikasi'), { ...NAVY, w: 1.9 }); bd(W, 's_hp', 'NGGAK BISA DIHAPUS 📱', PT(0.2, 0.9, 2.95), pop(sc, lt, 'hapus'), { ...RED, w: 2.3 });hm(W, cam, lt, sc, { who: 'dok', size: 'fs', az: A + 6 }, { who: 'dok', prop: 'hp', size: 'fs', az: A - 4 }, sc.wt('aplikasi')); } });
  sc3({ id: 'pemicu', text: 'Pemicunya tiga. *Dingin*. *Takut*. Sama perasaan campur aduk. Pas lagu galau, pas nonton timnas cetak *gol*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const gl = lt > sc.wt('gol'); kulit(W, { up: gl ? 1 : upAt(sc, lt, 'Dingin') * 0.7 }, PT(0.8, 1.0, 0.04), 0.7);kamu(W, { expr: gl ? 'laugh' : lt > sc.wt('campur') ? 'cry' : lt > sc.wt('Takut') ? 'scream' : 'worried', anim: [{ t: 0, a: 'shiver' }, { t: sc.wt('Takut'), a: 'panic' }, { t: sc.wt('campur'), a: 'cry' }, { t: sc.wt('gol'), a: 'cheer' }] }, -0.6, 0.0);W.actor('bp', LK.BAPAK, ...[PT(-1.5, 0.6)[0], PT(-1.5, 0.6)[2]], { expr: gl ? 'laugh' : 'calm', anim: gl ? 'victory' : 'idle' }, { h: 1.62, dir: FC(A, 0.9) }); confetti(W, X, 1.0, Z, sc.wt('gol'), lt, 80);[['Dingin', 'DINGIN 🥶'], ['Takut', 'TAKUT 😱'], ['campur', 'CAMPUR ADUK 🥹']].forEach(([w, t], i) => bd(W, 'p_' + i, t, PT(-0.9 + i * 1.0, 0.9, [2.2, 2.85, 2.2][i]), pop(sc, lt, w) * 0.7, { ...WHT, w: i === 2 ? 1.8 : 1.3 }));bd(W, 'p_gl', 'TIMNAS GOL ⚽', PT(0.2, 0.9, 3.15), pop(sc, lt, 'gol'), { ...GRN, w: 1.8 });hd(W, cam, lt, sc, { who: ['bp', 'kamu'], size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'plot', text: 'Plot twist. Tahun dua ribu dua puluh, peneliti Harvard nemu sesuatu. Fitur ini nggak sepenuhnya *nganggur*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); W.prop('lab', (L) => L.MG.gudang('LAB HARVARD'), { pos: PT(0.3, 4.2, 0.02), rot: [0, RY, 0], scale: 0.7 });W.actor('dok', LK.DOK, ...[PT(-0.3, 0.4)[0], PT(-0.3, 0.4)[2]], { expr: lt > sc.wt('nganggur') ? 'shock' : 'calm', anim: [{ t: 0, a: 'read' }, { t: sc.wt('nemu'), a: 'startle' }, { t: sc.wt('nganggur'), a: 'pointUp' }], hold: 'paper' }, { h: 1.6, dir: FC(A, 0.3) });bd(W, 'x_hv', 'HARVARD · 2020 🔬', PT(0.2, 0.9, 2.95), pop(sc, lt, 'Harvard') * out(sc, lt, 'nganggur'), { ...NAVY, w: 2.0 }); bd(W, 'x_ng', 'NGGAK NGANGGUR 😮', PT(0.2, 0.9, 2.95), pop(sc, lt, 'nganggur'), { ...YEL, w: 2.0 });hm(W, cam, lt, sc, { who: 'dok', prop: 'lab', size: 'ws', az: A + 4 }, { who: 'dok', size: 'fs', az: A - 4 }, sc.wt('Harvard')); },
    overlay(ctx, lt, p, sc) { chapter(ctx, lt, 'PLOT TWIST', 'Harvard, 2020', 1.2); } });
  sc3({ id: 'rambut', text: 'Di tikus, otot dan saraf yang bikin merinding itu ternyata juga ngebangunin sel punca *rambut*. Bantu rambut *tumbuh*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const p = PT(0.3, 0.9, 0.04); kulit(W, { up: 0.8 + 0.2 * Math.sin(lt * 3) }, p, 1.0);W.fx((fx, t, hh) => { if (lt < sc.wt('punca')) return; for (let i = 0; i < 60; i++) { const q = (t * 0.9 + hh(i)) % 1, k = i % 7; fx.put(p[0] - 0.95 + k * 0.317, 0.45 + q * 0.6, p[2] + (hh(i * 3) - 0.5) * 0.3, 0.04, 0.9 * (1 - q), '#ffe27a'); } });W.actor('dok', LK.DOK, ...[PT(-1.2, 0.3)[0], PT(-1.2, 0.3)[2]], { expr: 'smile', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('rambut'), a: 'present' }, { t: sc.wt('tumbuh'), a: 'thumbsUp' }] }, { h: 1.6, dir: FC(A, 0.6) });bd(W, 'r_tk', 'DI TIKUS 🐭', PT(0.2, 1.0, 2.6), pop(sc, lt, 'tikus') * out(sc, lt, 'punca'), { ...WHT, w: 1.5 }); bd(W, 'r_sp', 'NGEBANGUNIN SEL PUNCA ✨', PT(0.2, 1.0, 2.6), pop(sc, lt, 'punca') * out(sc, lt, 'tumbuh'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });bd(W, 'r_tb', 'BANTU RAMBUT TUMBUH 💇', PT(0.2, 1.0, 2.6), pop(sc, lt, 'tumbuh'), { ...GRN, w: 2.4, font: 'bold 50px Arial' });hd(W, cam, lt, sc, { who: 'dok', prop: 'kl', size: 'fs', az: A + 6, el: 18 }, { az: A - 4 }); } });
  sc3({ id: 'jadi', text: 'Jadi merinding itu bukan cuma sisa. Itu juga *bengkel* rambut kecil di bawah kulit kamu.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); kulit(W, { up: 1 }, PT(0.6, 0.9, 0.04), 0.8); W.prop('bk', (L) => L.KR.bengkel('BENGKEL RAMBUT', 'DI BAWAH KULIT 24 JAM'), { pos: PT(0.3, 3.4, 0.02), rot: [0, RY, 0], scale: pop(sc, lt, 'bengkel', 0.05, 0.3) * 0.6 });kamu(W, { expr: lt > sc.wt('bengkel') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('bengkel'), a: 'present' }] }, -0.9, 0.1);bd(W, 'j_ss', 'BUKAN CUMA SISA', PT(0.2, 0.9, 2.6), pop(sc, lt, 'sisa') * out(sc, lt, 'bengkel'), { ...WHT, w: 2.1 });hm(W, cam, lt, sc, { who: 'kamu', prop: 'kl', size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'bk', size: 'ws', az: A - 2 }, sc.wt('bengkel')); } });
  sc3({ id: 'akhir', text: 'Jadi lain kali merinding pas nonton film horor, nggak usah malu. Bilang aja: lagi *perawatan* rambut.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg, true); W.prop('tv', (L) => L.WK.hpJam('FILM HOROR', '👻 23:59'), { pos: PT(0.9, 0.9), rot: [0, RY - 0.3, 0], scale: 0.6 }); kulit(W, { up: upAt(sc, lt, 'horor') }, PT(0.1, 1.1, 0.04), 0.5);kamu(W, { expr: lt > sc.wt('perawatan') ? 'smirk' : lt > sc.wt('horor') ? 'scream' : 'worried', anim: [{ t: 0, a: 'sitThink' }, { t: sc.wt('horor'), a: 'panic' }, { t: sc.wt('Bilang'), a: 'shrug' }], say: lt > sc.wt('perawatan') ? 'Lagi perawatan.' : undefined }, -0.6, 0.1);bd(W, 'a_pr', 'PERAWATAN RAMBUT 💆', PT(0.2, 0.9, 2.95), pop(sc, lt, 'perawatan'), { ...YEL, w: 2.2 });hm(W, cam, lt, sc, { who: 'kamu', prop: 'tv', size: 'fs', az: A + 6 }, { who: 'kamu', size: 'ms', az: A - 2 }, sc.wt('Bilang')); } });

  S.sfx = [{ scene: 'hook', word: 'merinding', type: 'swell', gain: 0.4 }, { scene: 'hook', word: 'bulu', type: 'pops', gain: 0.45 }, { scene: 'hook', word: 'nggak', type: 'scratch', gain: 0.5 },
    { scene: 'otot', word: 'berdiri', type: 'pops', gain: 0.45 }, { scene: 'otot', word: 'ayam', type: 'boing', gain: 0.5 },
    { scene: 'kucing', word: 'ngembang', type: 'slideUp', gain: 0.5 }, { scene: 'kucing', word: 'mikir', type: 'pop', gain: 0.45 },
    { scene: 'dingin', word: 'jaket', type: 'zip', gain: 0.55 },
    { scene: 'manusia', word: 'Nakutin', type: 'boing', gain: 0.45 }, { scene: 'manusia', word: 'Anget', type: 'boing', gain: 0.45 },
    { scene: 'sisa', word: 'evolusi', type: 'whoosh', gain: 0.4 }, { scene: 'sisa', word: 'hapus', type: 'click', gain: 0.55 },
    { scene: 'pemicu', word: 'Dingin', type: 'pop', gain: 0.4 }, { scene: 'pemicu', word: 'Takut', type: 'pop', gain: 0.4 }, { scene: 'pemicu', word: 'gol', type: 'chatter', gain: 0.5 },
    { scene: 'plot', word: 'Plot', type: 'scratch', gain: 0.55 }, { scene: 'plot', word: 'nganggur', type: 'pop', gain: 0.45 },
    { scene: 'rambut', word: 'punca', type: 'chime', gain: 0.5 }, { scene: 'rambut', word: 'tumbuh', type: 'slideUp', gain: 0.45 },
    { scene: 'jadi', word: 'bengkel', type: 'clang', gain: 0.45 },
    { scene: 'akhir', word: 'horor', type: 'creak', gain: 0.5 }, { scene: 'akhir', word: 'perawatan', type: 'chime', gain: 0.5 }];
  S.music.mood = { hook: 'tense', otot: 'light', kucing: 'light', dingin: 'calm', manusia: 'light', sisa: 'calm', pemicu: 'light', plot: 'tense', rambut: 'calm', jadi: 'light', akhir: 'tense' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
