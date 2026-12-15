/* =========================================================================
 * stories/helium-id.js — "Suara Helium Itu Tipuan" (3D, ~90 s) · set gang
 * Facts: helium does not make the vocal folds vibrate faster: the fundamental pitch stays about the same. Sound travels
 * much faster in helium (~927 m/s vs ~344 m/s in air, almost three times), so the resonances (formants) of the throat and
 * mouth shift up and the voice's timbre turns squeaky. A heavy gas such as sulfur hexafluoride (SF6) does the opposite and
 * makes the voice sound deep. Inhaling helium straight from a pressurised tank is dangerous: it contains no oxygen.
 * Sources: Mental Floss; Gizmodo; Michigan Tech physics demo 3B30.50; Clemson physics demos.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'helium-id', lang: 'id', title: 'Suara Helium Itu Tipuan',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['helium-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#helium', '#faktaunik', '#sains', '#fisika', '#suara'],
      caption: 'Hirup helium, suara jadi cempreng kayak tupai… tapi pita suara kamu getarannya SAMA 🎈🐿️\n\nDi helium, suara ngebut hampir 3× lebih cepet, jadi pantulan di mulut & tenggorokan geser ke nada tinggi. Gas berat (SF6) malah bikin suara ngebass. PENTING: jangan hirup helium langsung dari tabung, nggak ada oksigennya!\n\nPernah coba suara helium? 👇\n\n#helium #faktaunik #sains #fisika #suara #animasi #edukasi #reels' },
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
    KAMU: { robe: '#f2b12a', outfit: 'tee', hair: 'tuft', hairColor: '#2a1a14', bottom: '#3a4a6a' },
    OM: { robe: '#d8323a', outfit: 'shirt', hair: 'side', hairColor: '#2a2022', bottom: '#2a2a30', mustache: true, glasses: true },
    ANAK: [{ robe: '#5ec8ff', outfit: 'tee', hair: 'tuft', bottom: '#2a2a3a' }, { robe: '#ff8fc8', outfit: 'dress', hair: 'bun', hairColor: '#2a1a14' }, { robe: '#7ae582', outfit: 'tee', hair: 'mop', bottom: '#3a3a42' }],
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12);
    W.prop('bl1', (L) => L.M3.balon(), { pos: PT(-1.9, 1.6), rot: [0, RY, 0] }); W.prop('bl2', (L) => L.M3.balon({ n: 5 }), { pos: PT(2.0, 1.8), rot: [0, RY + 1, 0] }); };
  const kamu = (W, o, r = -0.8, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.5, FC(A, turn));
  const om = (W, o, r = 0.3, d = 0.4, turn = 0) => act(W, 'om', LK.OM, PT(r, d), o, 1.66, FC(A, turn));
  const anak = (W, lt, sc, w) => [[-1.3, 0.9], [1.3, 1.1], [-0.4, 1.6]].forEach(([r, d], i) => extra(W, 'an' + i, LK.ANAK[i], PT(r, d), { expr: lt > sc.wt(w) ? 'laugh' : 'smile', anim: lt > sc.wt(w) ? 'laughBig' : ['clap', 'idle', 'hopJoy'][i] }, FC(A, i === 1 ? -0.6 : 0.6)));
  const tab = (W, key, set, p, s = 1, o) => rig(W, key, (L) => L.M3.tabung(o || {}), p, s, RY, set);
  const meja = (W, p = PT(0.6, 1.0, 0.02)) => { W.prop('mj', (L) => L.R.mejaPenuh(4), { pos: p, rot: [0, RY, 0] }); W.prop('ku', (L) => L.MG.kue(5), { pos: [p[0], 0.8, p[2]], rot: [0, RY, 0], scale: 0.6 }); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });


  sc3({ id: 'hook', text: 'Hirup helium, suara kamu jadi cempreng kayak tupai. Tapi pita suara kamu? Getarannya *sama* aja. Nggak naik.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); meja(W); tab(W, 'tb', { look: -0.4, brow: lt > sc.wt('sama') ? 1 : 0 }, PT(1.2, 0.8), 0.9);om(W, { expr: lt > sc.wt('sama') ? 'shock' : 'laugh', anim: [{ t: 0, a: 'drink' }, { t: sc.wt('cempreng'), a: 'laughBig' }, { t: sc.wt('sama'), a: 'startle' }], say: lt > sc.wt('cempreng') && lt < sc.wt('pita') ? 'Haloooo~' : undefined });kamu(W, { expr: lt > sc.wt('sama') ? 'smirk' : 'laugh', anim: [{ t: 0, a: 'laughBig' }, { t: sc.wt('pita'), a: 'headShake' }] }, -0.9, 0.0);bd(W, 'h_tp', 'SUARA TUPAI 🐿️', PT(0.2, 0.9, 3.0), pop(sc, lt, 'tupai') * out(sc, lt, 'pita'), { ...YEL, w: 1.9 }); bd(W, 'h_sm', 'PITA SUARA: GETARNYA SAMA', PT(0.2, 0.9, 3.0), pop(sc, lt, 'sama'), { ...RED, w: 2.5, font: 'bold 46px Arial' });hm(W, cam, lt, sc, { who: 'om', size: 'fs', az: A + 6 }, { who: ['kamu', 'om'], size: 'fs', az: A - 4 }, sc.wt('pita')); } });
  sc3({ id: 'ultah', text: 'Pesta ulang tahun. Balon dibuka. Om-om sok asik ngomong. Satu ruangan ngakak. Semua orang yakin: suaranya jadi *tinggi*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); meja(W); anak(W, lt, sc, 'ngakak');om(W, { expr: 'laugh', anim: [{ t: 0, a: 'present' }, { t: sc.wt('ngomong'), a: 'groove' }], say: lt > sc.wt('ngomong') && lt < sc.wt('yakin') ? 'Selamat ultaaah~' : undefined }, 0.0, 0.4);bd(W, 'u_ul', 'PESTA ULTAH 🎂', PT(0.2, 0.9, 3.05), pop(sc, lt, 'Pesta') * out(sc, lt, 'yakin'), { ...WHT, w: 1.8 }); bd(W, 'u_tg', 'SUARANYA JADI TINGGI? 🤔', PT(0.2, 0.9, 3.05), pop(sc, lt, 'tinggi'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });hd(W, cam, lt, sc, { who: 'om', prop: 'mj', size: 'ws', az: A + 6 }, { az: A - 4, size: 'fs' }); } });
  sc3({ id: 'tunggu', text: 'Tapi tunggu. Pita suara itu kayak senar. Kecepatan getarnya ditentuin otot sama tegangannya. Bukan sama *gasnya*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); W.prop('bi', (L) => L.MG.biola(), { pos: PT(0.8, 0.8, 0.04), rot: [0, RY, 0.3], scale: pop(sc, lt, 'senar', 0.05, 0.3) * 1.6 });kamu(W, { expr: lt > sc.wt('gasnya') ? 'smirk' : 'calm', anim: [{ t: 0, a: 'stopHand' }, { t: sc.wt('senar'), a: 'present' }, { t: sc.wt('gasnya'), a: 'headShake' }] }, -0.7, 0.1);bd(W, 't_tg', 'TAPI TUNGGU ✋', PT(0.2, 0.9, 3.0), pop(sc, lt, 'tunggu') * out(sc, lt, 'senar'), { ...WHT, w: 1.8 }); bd(W, 't_sn', 'PITA SUARA = SENAR 🎻', PT(0.2, 0.9, 3.0), pop(sc, lt, 'senar') * out(sc, lt, 'gasnya'), { ...NAVY, w: 2.2 });bd(W, 't_gs', 'OTOT, BUKAN GAS', PT(0.2, 0.9, 3.0), pop(sc, lt, 'gasnya'), { ...RED, w: 2.0 });hd(W, cam, lt, sc, { who: 'kamu', prop: 'bi', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'speaker', text: 'Yang berubah itu *kotak* suaranya. Tenggorokan sama mulut kamu itu kayak badan gitar. Tempat suara *mantul*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); W.prop('bi', (L) => L.MG.biola(), { pos: PT(0.8, 0.8, 0.04), rot: [0, RY, 0.3], scale: 1.6 });om(W, { expr: 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('Tenggorokan'), a: 'point' }, { t: sc.wt('gitar'), a: 'present' }] }, -0.6, 0.3, 0.4);bd(W, 's_kt', 'YANG BERUBAH: KOTAKNYA 📦', PT(0.2, 0.9, 3.05), pop(sc, lt, 'kotak') * out(sc, lt, 'gitar'), { ...YEL, w: 2.5, font: 'bold 48px Arial' }); bd(W, 's_gt', 'MULUT = BADAN GITAR 🎸', PT(0.2, 0.9, 3.05), pop(sc, lt, 'gitar'), { ...WHT, w: 2.3 });hd(W, cam, lt, sc, { who: 'om', prop: 'bi', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'cepat', text: 'Di dalem helium, suara ngebut. Hampir tiga kali lebih *cepet* dari di udara biasa.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const p = PT(0.6, 0.7); tab(W, 'tb', { look: 0.5, brow: 1 }, p, pop(sc, lt, 'helium', 0.05, 0.3) * 1.2);W.fx((fx, t, hh) => { if (lt < sc.wt('ngebut')) return; for (let i = 0; i < 50; i++) { const q = (t * 3 + hh(i)) % 1; fx.put(p[0] - 2 + q * 4, 1.2 + (hh(i * 3) - 0.5) * 1.2, p[2] + 0.4, 0.04, 0.9 * (1 - q), i % 2 ? '#5ec8ff' : '#ffffff'); } });kamu(W, { expr: lt > sc.wt('cepet') ? 'shock' : 'calm', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('ngebut'), a: 'run' }, { t: sc.wt('cepet'), a: 'count' }] }, -0.8, 0.1);bd(W, 'c_nb', 'SUARA NGEBUT 💨', PT(0.2, 0.9, 3.05), pop(sc, lt, 'ngebut') * out(sc, lt, 'tiga'), { ...WHT, w: 1.9 }); bd(W, 'c_3x', 'HAMPIR 3× LEBIH CEPET', PT(0.2, 0.9, 3.05), pop(sc, lt, 'tiga'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });hd(W, cam, lt, sc, { who: 'kamu', prop: 'tb', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'gema', text: 'Jadi pantulan di mulut kamu ikut geser ke nada tinggi. Nada dasarnya tetep. Tapi warnanya *cempreng*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); rig(W, 'gl', (L) => L.M3.panel('gelombang', { w: 1.6, h: 1.0, legs: 1.0, face: true }), PT(0.5, 0.8), pop(sc, lt, 'pantulan', 0.05, 0.3), RY, { look: Math.sin(lt * 3) * 0.5, brow: lt > sc.wt('cempreng') ? 1 : 0 });om(W, { expr: lt > sc.wt('cempreng') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'nod' }, { t: sc.wt('cempreng'), a: 'laughBig' }] }, -0.9, 0.3, 0.6);bd(W, 'g_nd', 'NADA DASAR: TETEP', PT(0.2, 0.9, 3.15), pop(sc, lt, 'dasarnya') * out(sc, lt, 'cempreng'), { ...GRN, w: 2.2 }); bd(W, 'g_cp', 'WARNANYA: CEMPRENG', PT(0.2, 0.9, 3.15), pop(sc, lt, 'cempreng'), { ...YEL, w: 2.2 });hd(W, cam, lt, sc, { who: 'om', prop: 'gl', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'gitar', text: 'Kayak gitar yang senarnya sama, tapi badannya diganti *kaleng*. Lagunya sama. Rasanya beda.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); W.prop('bi', (L) => L.MG.biola(), { pos: PT(-0.2, 0.8, 0.04), rot: [0, RY, 0.3], scale: 1.4 }); W.prop('kl', (L) => L.Q.drum(1, 4), { pos: PT(0.9, 0.9), rot: [0, RY, 0], scale: pop(sc, lt, 'kaleng', 0.05, 0.3) * 1.0 });bd(W, 'r_kl', 'SENAR SAMA, BADAN KALENG 🥫', PT(0.3, 0.9, 2.7), pop(sc, lt, 'kaleng') * out(sc, lt, 'Rasanya'), { ...WHT, w: 2.5, font: 'bold 46px Arial' }); bd(W, 'r_rs', 'LAGU SAMA, RASA BEDA', PT(0.3, 0.9, 2.7), pop(sc, lt, 'Rasanya'), { ...YEL, w: 2.4, font: 'bold 50px Arial' });hd(W, cam, lt, sc, { who: [], prop: 'bi', size: 3.6, az: A + 6 }, { az: A - 4, size: 3.8 }); } });
  sc3({ id: 'kebalik', text: 'Nah, ini gilanya. Ada gas yang kebalikannya. Namanya sulfur heksafluorida. Gas *berat*. Suara jadi *ngebass*. Kayak bos *mafia*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); tab(W, 'sf', { look: -0.4, brow: -1 }, PT(0.9, 0.8), pop(sc, lt, 'sulfur', 0.05, 0.3) * 1.1, { col: '#2a2a34', label: 'SF6', sub: 'BERAT' });om(W, { expr: lt > sc.wt('mafia') ? 'sneer' : lt > sc.wt('ngebass') ? 'determined' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('ngebass'), a: 'armsCrossed' }], glasses: true, say: lt > sc.wt('mafia') ? 'Hmmm...' : undefined }, -0.3, 0.4, 0.3);bd(W, 'k_gl', 'NAH, INI GILANYA', PT(0.2, 0.9, 3.05), pop(sc, lt, 'gilanya') * out(sc, lt, 'sulfur'), { ...YEL, w: 2.0 }); bd(W, 'k_sf', 'SULFUR HEKSAFLUORIDA', PT(0.2, 0.9, 3.05), pop(sc, lt, 'sulfur') * out(sc, lt, 'ngebass'), { ...NAVY, w: 2.5, font: 'bold 46px Georgia, serif' });bd(W, 'k_bs', 'GAS BERAT = NGEBASS 🕶️', PT(0.2, 0.9, 3.05), pop(sc, lt, 'ngebass'), { ...WHT, w: 2.4, font: 'bold 50px Arial' });hm(W, cam, lt, sc, { who: 'om', prop: 'sf', size: 'fs', az: A + 6 }, { who: 'om', size: 'ms', az: A - 2 }, sc.wt('mafia')); } });
  sc3({ id: 'bahaya', text: 'Tapi stop dulu. Jangan hirup helium langsung dari tabung. Helium nggak ada *oksigennya*. Badan kamu bisa kehabisan *oksigen*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); tab(W, 'tb', { look: 0.3, brow: -1 }, PT(0.8, 0.7), 1.1);kamu(W, { expr: 'determined', anim: [{ t: 0, a: 'stopHand' }, { t: sc.wt('hirup'), a: 'headShake' }, { t: sc.wt('oksigennya'), a: 'point' }] }, -0.6, 0.0);bd(W, 'b_hr', '⚠️ JANGAN HIRUP DARI TABUNG', PT(0.2, 0.9, 3.05), pop(sc, lt, 'hirup') * out(sc, lt, 'oksigennya'), { ...RED, w: 2.5, font: 'bold 46px Arial' }); bd(W, 'b_ok', 'HELIUM: 0% OKSIGEN', PT(0.2, 0.9, 3.05), pop(sc, lt, 'oksigennya'), { ...YEL, w: 2.2 });hd(W, cam, lt, sc, { who: 'kamu', prop: 'tb', size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'jadi', text: 'Jadi suara tupai itu bukan suara kamu yang berubah. Itu tenggorokan kamu lagi ganti *speaker*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); meja(W); om(W, { expr: 'laugh', anim: 'groove', say: lt > sc.wt('speaker') ? 'Cek, cek~' : undefined }, 0.4, 0.4, -0.2);kamu(W, { expr: 'smirk', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('speaker'), a: 'pointUp' }] }, -0.8, 0.0);bd(W, 'j_sp', 'TENGGOROKAN GANTI SPEAKER 🔊', PT(0.2, 0.9, 3.05), pop(sc, lt, 'speaker'), { ...YEL, w: 2.5, font: 'bold 46px Arial' });hd(W, cam, lt, sc, { who: ['kamu', 'om'], size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'akhir', text: 'Lain kali ada om-om ngomong pake helium, bilang aja: Om, nadanya sama. Speakernya *murahan*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); meja(W); anak(W, lt, sc, 'murahan'); om(W, { expr: lt > sc.wt('murahan') ? 'cry' : 'laugh', anim: [{ t: 0, a: 'drink' }, { t: sc.wt('murahan'), a: 'slump' }] }, 0.5, 0.5, -0.3);kamu(W, { expr: 'smirk', anim: [{ t: 0, a: 'armsCrossed' }, { t: sc.wt('bilang'), a: 'point' }], say: lt > sc.wt('murahan') ? 'Speakernya murahan.' : undefined }, -0.6, 0.0);bd(W, 'z_ms', 'NADA SAMA, SPEAKER MURAHAN', PT(0.2, 0.9, 3.05), pop(sc, lt, 'nadanya') * 0.95, { ...WHT, w: 2.5, font: 'bold 46px Arial' });hm(W, cam, lt, sc, { who: 'om', prop: 'mj', size: 'fs', az: A + 6 }, { who: ['kamu', 'om'], size: 'fs', az: A - 2 }, sc.wt('bilang')); } });

  S.sfx = [{ scene: 'hook', word: 'cempreng', type: 'slideUp', gain: 0.5 }, { scene: 'hook', word: 'sama', type: 'scratch', gain: 0.5 },
    { scene: 'ultah', word: 'Balon', type: 'pop', gain: 0.5 }, { scene: 'ultah', word: 'ngakak', type: 'chatter', gain: 0.45 }, { scene: 'ultah', word: 'tinggi', type: 'boing', gain: 0.45 },
    { scene: 'tunggu', word: 'tunggu', type: 'scratch', gain: 0.5 }, { scene: 'tunggu', word: 'gasnya', type: 'boing', gain: 0.45 },
    { scene: 'speaker', word: 'kotak', type: 'thump', gain: 0.45 }, { scene: 'speaker', word: 'mantul', type: 'boing', gain: 0.4 },
    { scene: 'cepat', word: 'ngebut', type: 'whoosh', gain: 0.5 }, { scene: 'cepat', word: 'cepet', type: 'pop', gain: 0.45 },
    { scene: 'gema', word: 'cempreng', type: 'slideUp', gain: 0.45 },
    { scene: 'gitar', word: 'kaleng', type: 'clang', gain: 0.5 },
    { scene: 'kebalik', word: 'gilanya', type: 'bang', gain: 0.45 }, { scene: 'kebalik', word: 'ngebass', type: 'rumble', gain: 0.55 }, { scene: 'kebalik', word: 'mafia', type: 'slideDown', gain: 0.45 },
    { scene: 'bahaya', word: 'stop', type: 'thump', gain: 0.5 }, { scene: 'bahaya', word: 'oksigennya', type: 'powerdown', gain: 0.45 },
    { scene: 'jadi', word: 'speaker', type: 'pop', gain: 0.5 },
    { scene: 'akhir', word: 'murahan', type: 'boing', gain: 0.55 }];
  S.music.mood = { hook: 'tense', ultah: 'light', tunggu: 'calm', speaker: 'calm', cepat: 'light', gema: 'calm', gitar: 'light', kebalik: 'light', bahaya: 'tense', jadi: 'light', akhir: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
