/* =========================================================================
 * stories/senyum-id.js — "Senyum Pertama di Internet" (3D, ~90 s) · set gang
 * Facts: On 19 September 1982 at 11:44 (bboard timestamp), Scott E. Fahlman, research professor at Carnegie Mellon
 * University, proposed ":-)" as a joke marker on the CS department's online bulletin board ("Read it sideways"), and ":-("
 * for things that are not jokes. The thread had been triggered by a joke post (Neil Swartz's free-falling-elevator
 * physics puzzle, followed by a fake warning that a campus elevator was contaminated with mercury) that some readers took
 * literally. The smiley spread to other universities over ARPANET and beyond; today's yellow emoji descend from it.
 * Sources: CMU (Fahlman's page "Smiley Lore"); Microsoft Research "Computer Archeology"; Symmetry Magazine 2013.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'senyum-id', lang: 'id', title: 'Senyum Pertama di Internet',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['senyum-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#emoji', '#faktaunik', '#sejarah', '#internet', '#senyum'],
      caption: 'Senyum :-) yang kamu kirim pas lagi kesel… lahir gara-gara satu LELUCON yang bikin orang panik 😅\n\nCarnegie Mellon, 19 September 1982, jam 11.44: Scott Fahlman ngusulin tanda bercanda, titik dua strip kurung tutup. Bacanya miring. Sekarang jadi emoji yang kamu pake tiap hari.\n\nKalau temen bales "oke 🙂", itu bercanda atau marah? 👇\n\n#emoji #faktaunik #sejarah #internet #senyum #animasi #edukasi #reels' },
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

  const LK = {
    KAMU: { robe: '#e84a6a', outfit: 'tee', hair: 'bob', hairColor: '#2a1a14', bottom: '#3a4a6a' },
    TEMAN: { robe: '#3aa8a0', outfit: 'tee', hair: 'tuft', hairColor: '#1a1414', bottom: '#2a2a30' },
    FAH: { robe: '#8a6a4a', outfit: 'shirt', hair: 'mop', hairColor: '#5a3a2a', beard: true, glasses: true, bottom: '#3a3a44' },
    PEN: [{ robe: '#e8e4dc', outfit: 'shirt', hair: 'side', hairColor: '#3a2a1a', glasses: true, bottom: '#2a2a30', tie: true }, { robe: '#5a7a9a', outfit: 'shirt', hair: 'bun', hairColor: '#2a1a14', bottom: '#3a3a44' }, { robe: '#c8a04a', outfit: 'shirt', hair: 'slick', hairColor: '#1a1414', bottom: '#2a2a30', mustache: true }],
    WARGA: [{ robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' }, { robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#3a6ab8', outfit: 'shirt', hat: 'peci', bottom: '#2a2a30' }],
  };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const SHED = [...SKIPK, 'tr0', 'tr2', 'tr4', 'tr6', 'tr8', 'tr10', 'tr12', 'tr14', 'tr16', 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'];
  const X = 0.2, Z = -3, GD = { x: 0, z: -24 };
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12); };
  const kampus = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SHED }); rame(W); W.prop('gd', (L) => L.MG.gudang('CMU 1982'), { pos: [GD.x, 0.02, GD.z] });
    W.prop('pc', (L) => L.MG.komputer({ label: 'BBOARD' }), { pos: [GD.x + 1.6, 0.02, GD.z - 0.6], rot: [0, -0.3, 0], scale: 0.7 }); W.focus(GD.x, GD.z, 12); };
  const kamu = (W, o, x = X, z = Z, dir = [0.5, 1]) => W.actor('kamu', LK.KAMU, x, z, o, { h: 1.5, dir });
  const pen = (W, i, x, z, o, dir = [0, 1]) => W.actor('p' + i, LK.PEN[i], x, z, o, { h: 1.62 + hsh(i) * 0.08, dir });
  const term = (W, key, kind, pos, s, rz = 0) => W.prop(key, (L) => L.M2.art(kind, { w: 1.4, h: 0.8 }), { pos, rot: [0, 0, rz], scale: s });
  const emoji = (W, key, pos, s) => W.prop(key, (L) => L.M2.art('emoji', { w: 1.2, h: 1.2, frame: '#c88a1a' }), { pos, scale: s });


  sc3({ id: 'hook', text: 'Emoji senyum yang kamu kirim pas lagi kesel… lahir gara-gara satu lelucon yang bikin orang *panik*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); kamu(W, { expr: lt > sc.wt('panik') ? 'shock' : 'angry', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('lelucon'), a: 'scratchHead' }, { t: sc.wt('panik'), a: 'panic' }], hold: lt < sc.wt('lelucon') ? 'hp' : undefined });emoji(W, 'em', [X + 1.2, 1.2, Z - 0.8], pop(sc, lt, 'senyum', 0.05, 0.3));board(W, 'kl', 'KESEL 😤 → 🙂', [X - 0.3, 2.5, Z - 0.6], pop(sc, lt, 'kesel') * out(sc, lt, 'lelucon'), { ...WHT, w: 1.7 }); board(W, 'pn', 'LELUCON → PANIK 😱', [X + 0.4, 3.0, Z - 1.0], pop(sc, lt, 'lelucon'), { ...RED, w: 2.2, font: 'bold 50px Arial' });hm(W, cam, lt, sc, { who: 'kamu', toward: [X + 1.2, Z - 0.8], size: 'ms', az: -22 }, { who: 'kamu', prop: 'em', size: 'fs', az: -14 }, sc.wt('lelucon')); } });
  sc3({ id: 'kesel', text: 'Ngaku. Kamu pernah ngetik "oke", terus nambahin senyum, biar nggak keliatan marah. Padahal… *marah*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const mr = lt > sc.wt('marah', 1); kamu(W, { expr: mr ? 'angry' : lt > sc.wt('senyum') ? 'smile' : 'sneer', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('senyum'), a: 'nod' }, { t: sc.wt('marah', 1), a: 'angryStomp' }], hold: !mr ? 'hp' : undefined, say: lt > sc.wt('oke') && !mr ? 'oke 🙂' : undefined });board(W, 'ng', 'NGAKU 👀', [X + 0.9, 2.6, Z - 0.6], pop(sc, lt, 'Ngaku') * out(sc, lt, 'oke'), { ...YEL, w: 1.2 }); board(W, 'pd', 'PADAHAL: 😡', [X + 0.9, 2.6, Z - 0.6], pop(sc, lt, 'marah', 0.05, 0.25, 1), { ...RED, w: 1.6 });for (let i = 0; i < 2; i++) W.actor('n' + i, LK.WARGA[i + 1], X - 1.3 + i * 2.6, Z - 1.4, { expr: mr ? 'laugh' : 'calm', anim: mr ? 'laughBig' : ['sitTalk', 'read'][i], sit: i === 0 }, { h: 1.58, dir: [i ? -0.6 : 0.6, 1] });hd(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: 8 }, { size: 'ms', az: 4 }); } });
  sc3({ id: 'kampus', text: 'Amerika, sembilan belas delapan dua. Kampus Carnegie Mellon. Para peneliti ngobrol di papan pesan komputer. Grup *WhatsApp* zaman dulu.',
    world(W, lt, tg, sc, cam) { kampus(W, lt, tg); pen(W, 0, GD.x - 0.6, GD.z + 0.4, { expr: 'calm', anim: 'typing' }, [0.6, 1]); pen(W, 1, GD.x + 0.7, GD.z + 0.9, { expr: 'smile', anim: lt > sc.wt('WhatsApp') ? 'laughBig' : 'sitTalk' }, [-0.6, 1]);board(W, 'cm', 'CARNEGIE MELLON · 1982', [GD.x, 3.05, GD.z + 1.4], pop(sc, lt, 'Amerika') * out(sc, lt, 'papan'), { ...NAVY, w: 2.6, font: 'bold 46px Georgia, serif' });board(W, 'wa', 'PAPAN PESAN = GRUP WA 💬', [GD.x, 3.05, GD.z + 1.4], pop(sc, lt, 'papan'), { ...GRN, w: 2.6, font: 'bold 44px Arial' });hm(W, cam, lt, sc, { who: ['p0', 'p1'], size: 'ws', az: 8 }, { who: ['p0', 'p1'], size: 'fs', az: 14 }, sc.wt('peneliti')); } });
  sc3({ id: 'merkuri', text: 'Ada yang iseng nulis: lift kampus kena tumpahan *merkuri*! Bercanda. Tapi sebagian orang… *percaya*.',
    world(W, lt, tg, sc, cam) { kampus(W, lt, tg); const pc = lt > sc.wt('percaya'); pen(W, 2, GD.x - 0.4, GD.z + 0.6, { expr: lt > sc.wt('Bercanda') ? 'smug' : 'smirk', anim: [{ t: 0, a: 'typing' }, { t: sc.wt('merkuri'), a: 'rubHands' }, { t: sc.wt('Bercanda'), a: 'laughBig' }] }, [0.5, 1]);pen(W, 0, GD.x + 0.9, GD.z + 1.1, { expr: pc ? 'scream' : 'calm', anim: pc ? 'panic' : 'read' }, [-0.6, 1]);board(W, 'mk', 'LIFT KENA MERKURI ☠️', [GD.x + 0.2, 2.3, GD.z + 2.3], 0.62 * pop(sc, lt, 'merkuri') * out(sc, lt, 'Bercanda'), { ...RED, w: 2.4, font: 'bold 48px Arial' }); board(W, 'bc', '(BERCANDA 😜)', [GD.x + 0.2, 2.3, GD.z + 2.3], 0.62 * pop(sc, lt, 'Bercanda'), { ...YEL, w: 1.9 });hm(W, cam, lt, sc, { who: 'p2', toward: [GD.x + 0.9, GD.z + 1.1], size: 'fs', az: -10 }, { who: ['p2', 'p0'], size: 'ws', az: 6 }, sc.wt('percaya')); } });
  sc3({ id: 'panik', text: 'Ribut. Ini serius apa bercanda? Tulisan doang nggak bisa *senyum*. Nggak ada muka. Nggak ada *nada*.',
    world(W, lt, tg, sc, cam) { kampus(W, lt, tg); for (let i = 0; i < 3; i++) pen(W, i, GD.x - 1.0 + i * 1.0, GD.z + 0.7 + (i % 2) * 0.5, { expr: lt > sc.wt('muka') ? 'worried' : 'scream', anim: lt > sc.wt('muka') ? ['shrug', 'scratchHead', 'thinking'][i] : ['panic', 'run', 'shiver'][i], animT0: i * 0.2 }, [i - 1, 1]);board(W, 'sb', 'SERIUS? BERCANDA?', [GD.x, 2.3, GD.z + 2.3], 0.62 * pop(sc, lt, 'serius') * out(sc, lt, 'muka'), { ...WHT, w: 2.4, font: 'bold 48px Arial' }); board(W, 'mk2', '❌ MUKA ❌ NADA', [GD.x, 2.3, GD.z + 2.3], 0.62 * pop(sc, lt, 'muka'), { ...RED, w: 2.6, font: 'bold 44px Arial' });hd(W, cam, lt, sc, { who: ['p0', 'p2'], size: 'fs', az: 4 }, { az: -4 }); } });
  sc3({ id: 'usul', text: 'Terus Scott Fahlman ngusulin: kalau bercanda, kasih tanda. Titik dua. Strip. Kurung tutup. Bacanya *miring*.',
    world(W, lt, tg, sc, cam) { kampus(W, lt, tg); W.actor('fah', LK.FAH, GD.x - 0.7, GD.z + 0.7, { expr: lt > sc.wt('miring') ? 'laugh' : 'smile', anim: [{ t: 0, a: 'pointUp' }, { t: sc.wt('Titik'), a: 'count' }, { t: sc.wt('miring'), a: 'present' }] }, { h: 1.72, dir: [0.6, 1] });const tl = clamp((lt - sc.wt('miring')) / 0.5); term(W, 'sm', 'smiley', [GD.x + 0.8, 1.3, GD.z + 0.9], pop(sc, lt, 'tutup'), -ease(tl) * Math.PI / 2);board(W, 'fh', 'SCOTT FAHLMAN', [GD.x - 0.7, 3.0, GD.z + 0.9], pop(sc, lt, 'Scott') * out(sc, lt, 'Titik'), { ...NAVY, w: 2.0, font: 'bold 52px Georgia, serif' });board(W, 'mr', 'BACA MIRING ↪️', [GD.x + 0.4, 3.0, GD.z + 0.9], pop(sc, lt, 'miring'), { ...YEL, w: 1.8 });hm(W, cam, lt, sc, { who: 'fah', toward: [GD.x + 0.8, GD.z + 0.9], size: 'fs', az: -8 }, { who: 'fah', prop: 'sm', size: 'fs', az: 4 }, sc.wt('Titik')); } });
  sc3({ id: 'jam', text: 'Sembilan belas September, jam sebelas lewat empat puluh empat. Senyum pertama di internet. Isinya cuma tiga *karakter*.',
    world(W, lt, tg, sc, cam) { kampus(W, lt, tg); W.actor('fah', LK.FAH, GD.x - 0.7, GD.z + 0.7, { expr: 'laugh', anim: lt > sc.wt('Senyum') ? 'victory' : 'proud' }, { h: 1.72, dir: [0.6, 1] });term(W, 'sm', 'smiley', [GD.x + 0.8, 1.3, GD.z + 0.9], 1, -Math.PI / 2); confetti(W, GD.x + 0.6, 2.0, GD.z + 1.0, sc.wt('Senyum'), lt, 140);board(W, 'dt', '19·9·1982 11:44', [GD.x - 0.2, 2.3, GD.z + 2.3], 0.62 * pop(sc, lt, 'Sembilan'), { ...NAVY, w: 2.4 }); board(W, 'k3', 'CUMA 3 KARAKTER', [GD.x + 0.5, 1.85, GD.z + 2.3], pop(sc, lt, 'karakter'), { ...WHT, w: 1.9 });hd(W, cam, lt, sc, { who: 'fah', prop: 'sm', size: 'fs', az: 6 }, { az: 0, size: 'ms' }); } });
  sc3({ id: 'sedih', text: 'Dia juga bikin kebalikannya. Titik dua, strip, kurung buka. Buat yang *serius*.',
    world(W, lt, tg, sc, cam) { kampus(W, lt, tg); W.actor('fah', LK.FAH, GD.x - 0.7, GD.z + 0.7, { expr: lt > sc.wt('serius') ? 'frown' : 'smile', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('serius'), a: 'armsCrossed' }] }, { h: 1.72, dir: [0.6, 1] });term(W, 'sd', 'sad', [GD.x + 0.8, 1.2, GD.z + 0.9], pop(sc, lt, 'kebalikannya'), -Math.PI / 2);board(W, 'sr', 'BUAT YANG SERIUS 😐', [GD.x - 0.3, 2.3, GD.z + 2.3], 0.62 * pop(sc, lt, 'serius'), { ...WHT, w: 2.1, font: 'bold 50px Arial' });hd(W, cam, lt, sc, { who: 'fah', prop: 'sd', size: 'fs', az: -6 }, { az: 2 }); } });
  sc3({ id: 'tamat', text: 'Masalah beres. Tamat. …Eh, *belum*.',
    world(W, lt, tg, sc, cam) { kampus(W, lt, tg); for (let i = 0; i < 2; i++) pen(W, i, GD.x - 0.6 + i * 1.2, GD.z + 0.8, { expr: lt > sc.wt('belum') ? 'shock' : 'laugh', anim: lt > sc.wt('belum') ? 'startle' : 'clap', animT0: lt > sc.wt('belum') ? sc.wt('belum') + i * 0.15 : 0 }, [0, 1]);tamat(W, sc, lt, [GD.x, 2.7, GD.z + 1.3], 0);hd(W, cam, lt, sc, { who: ['p0', 'p1'], size: 'fs', az: 4, head: 0.4 }, { az: 0 }); } });
  sc3({ id: 'nyebar', text: 'Senyum miring itu nyebar ke kampus lain. Ke kantor. Ke HP. Sampe jadi muka kuning yang kamu pake *tiap hari*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); for (let i = 0; i < 3; i++) W.actor('n' + i, LK.WARGA[i], X - 1.4 + i * 1.4, Z - 0.8 - (i % 2) * 0.6, { expr: 'laugh', hold: 'hp', armR: 1.5, anim: lt > sc.wt('HP') ? 'hopJoy' : 'phone', animT0: i * 0.2 }, { h: 1.56, dir: [0, 1] });kamu(W, { expr: 'smile', hold: 'hp', anim: 'typing' }, X + 0.3, Z + 0.4, [0.3, 1]);[['kampus', 'KAMPUS 🎓'], ['kantor', 'KANTOR 🏢'], ['HP', 'HP 📱']].forEach(([w, t], i) => board(W, 'c' + i, t, [X - 1.2 + i * 1.2, 2.6 + (i % 2) * 0.4, Z - 1.4], pop(sc, lt, w) * out(sc, lt, 'kuning'), { ...WHT, w: 1.2 }));emoji(W, 'em', [X, 2.0, Z - 1.6], pop(sc, lt, 'kuning') * 1.4);hm(W, cam, lt, sc, { who: ['n0', 'n2'], size: 'fs', az: 6 }, { who: 'kamu', prop: 'em', size: 'fs', az: 10 }, sc.wt('kuning')); } });
  sc3({ id: 'akhir', text: 'Ironisnya, sekarang senyum malah dipake buat nyindir. Jadi kalau temen kamu bales "oke" pake senyum… dia bercanda? Atau lagi *marah*?',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); W.actor('tmn', LK.TEMAN, X + 1.1, Z - 0.8, { expr: 'smug', anim: lt > sc.wt('bales') ? 'armsCrossed' : 'typing', hold: lt < sc.wt('bales') ? 'hp' : undefined, say: lt > sc.wt('bales') ? 'oke 🙂' : undefined }, { h: 1.55, dir: [-0.6, 1] });kamu(W, { expr: lt > sc.wt('marah') ? 'shock' : lt > sc.wt('bales') ? 'worried' : 'smirk', anim: [{ t: 0, a: 'shrug' }, { t: sc.wt('bales'), a: 'scratchHead' }, { t: sc.wt('marah'), a: 'startle' }], hold: 'hp' }, X - 0.5, Z, [0.6, 1]);board(W, 'nd', 'BUAT NYINDIR 🙂', [X - 0.4, 2.6, Z - 0.6], pop(sc, lt, 'nyindir') * out(sc, lt, 'bales'), { ...WHT, w: 1.8 }); board(W, 'q', 'BERCANDA? ATAU MARAH?', [X + 0.3, 3.1, Z - 1.0], pop(sc, lt, 'bercanda'), { ...YEL, w: 2.5, font: 'bold 48px Arial' });hm(W, cam, lt, sc, { who: 'kamu', toward: [X + 1.1, Z - 0.8], size: 'fs', az: -10 }, { who: ['kamu', 'tmn'], size: 'fs', az: 4 }, sc.wt('bales')); } });

  S.sfx = [{ scene: 'hook', word: 'senyum', type: 'pop', gain: 0.5 }, { scene: 'hook', word: 'panik', type: 'boing', gain: 0.5 },
    { scene: 'kesel', word: 'oke', type: 'click', gain: 0.5 }, { scene: 'kesel', word: 'marah', type: 'scratch', gain: 0.45 },
    { scene: 'kampus', word: 'Amerika', type: 'whoosh', gain: 0.4 }, { scene: 'kampus', word: 'WhatsApp', type: 'pop', gain: 0.45 },
    { scene: 'merkuri', word: 'merkuri', type: 'bang', gain: 0.5 }, { scene: 'merkuri', word: 'percaya', type: 'whistle', gain: 0.45 },
    { scene: 'panik', at: 0.1, type: 'chatter', dur: 2, gain: 0.45 }, { scene: 'panik', word: 'muka', type: 'pop', gain: 0.45 },
    { scene: 'usul', word: 'Titik', type: 'tick', gain: 0.5 }, { scene: 'usul', word: 'tutup', type: 'chime', gain: 0.5 }, { scene: 'usul', word: 'miring', type: 'zip', gain: 0.45 },
    { scene: 'jam', word: 'Senyum', type: 'chime', gain: 0.55 },
    { scene: 'sedih', word: 'kebalikannya', type: 'slideDown', gain: 0.45 },
    { scene: 'tamat', word: 'Tamat', type: 'gong', gain: 0.55 }, { scene: 'tamat', word: 'belum', type: 'scratch', gain: 0.6 },
    { scene: 'nyebar', word: 'kampus', type: 'pop', gain: 0.45 }, { scene: 'nyebar', word: 'kantor', type: 'pop', gain: 0.45 }, { scene: 'nyebar', word: 'kuning', type: 'chime', gain: 0.5 },
    { scene: 'akhir', word: 'bales', type: 'click', gain: 0.5 }, { scene: 'akhir', word: 'marah', type: 'boing', gain: 0.5 }];
  S.music.mood = { hook: 'tense', kesel: 'light', kampus: 'calm', merkuri: 'tense', panik: 'action', usul: 'light', jam: 'light', sedih: 'calm', tamat: 'light', nyebar: 'light', akhir: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
