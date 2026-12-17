/* =========================================================================
 * stories/run-id.js — "Pulau Kecil yang Dituker Manhattan" (3D, format v3: 35–50 s) · set pesisir
 * Facts: Run is one of the Banda Islands (Maluku), about 3 km long. In the 17th century nutmeg grew only in Banda and
 * was among the most valuable spices in Europe. The English held Run; the Dutch (VOC) wanted a nutmeg monopoly; the
 * islands were fought over (Anglo-Dutch Wars). Treaty of Breda (1667): each side kept what it held — the Dutch kept Run,
 * the English kept New Amsterdam (Manhattan, renamed New York). Today Run is a small quiet island of nutmeg trees.
 * Sources: Britannica (Treaty of Breda); Giles Milton, "Nathaniel's Nutmeg" (1999); BBC; Kompas.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'run-id', lang: 'id', title: 'Pulau Kecil yang Dituker Manhattan',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['run-id'],
    world3d: { set: 'pesisir', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0, fadeOut: 0, vignette: 0.12, pacing: { voOffset: 0.05, cutLead: 0.08, endTail: 0.3 }, light: null,
    hookCard: {"text": "PULAU INI DITUKER\nSAMA *APA?*", "tag": "KISAH NYATA"},
    post: { tags: ['#pulaurun', '#banda', '#manhattan', '#sejarahindonesia'], line: 'Perjanjian Breda 1667: Belanda tetap pegang Pulau Run (pala), Inggris tetap pegang Manhattan. Sekarang Manhattan jadi New York.' },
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

  // ---- format v3 batch (2026-12-17): small custom props built inline from L.THREE (no new modules) ----
  const MSt = (L, color, o = {}) => new L.THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.55, metalness: o.m ?? 0, emissive: o.e || '#000000', emissiveIntensity: o.ei ?? 0 });
  const mk = (L, geo, mat, x = 0, y = 0, z = 0, g) => { const m = new L.THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; if (g) g.add(m); return m; };
  // red bird's-eye chilli lying along +x, length ≈ 1 (scale it), green stem at −x
  const cabe = (L, col = '#d8202a') => { const g = new L.THREE.Group(); const b = mk(L, new L.THREE.CapsuleGeometry(0.11, 0.7, 6, 12), MSt(L, col, { r: 0.25 }), 0, 0.12, 0, g); b.rotation.z = Math.PI / 2 + 0.12;
    const tip = mk(L, new L.THREE.ConeGeometry(0.1, 0.25, 10), MSt(L, col, { r: 0.25 }), 0.5, 0.06, 0, g); tip.rotation.z = -Math.PI / 2 - 0.3;
    const st = mk(L, new L.THREE.CylinderGeometry(0.03, 0.05, 0.22, 6), MSt(L, '#3a8a2a'), -0.5, 0.2, 0, g); st.rotation.z = 0.9; mk(L, new L.THREE.SphereGeometry(0.1, 10, 8), MSt(L, '#3a8a2a'), -0.42, 0.16, 0, g); return g; };
  // grey rat facing +x
  const tikus = (L) => { const g = new L.THREE.Group(), m = MSt(L, '#8a8690', { r: 0.9 }); const b = mk(L, new L.THREE.SphereGeometry(0.22, 14, 10), m, 0, 0.2, 0, g); b.scale.set(1.5, 0.9, 1);
    mk(L, new L.THREE.ConeGeometry(0.13, 0.3, 12), m, 0.38, 0.22, 0, g).rotation.z = -Math.PI / 2; for (const s of [-1, 1]) { mk(L, new L.THREE.SphereGeometry(0.07, 10, 8), MSt(L, '#e8a0a8'), 0.28, 0.36, s * 0.08, g); mk(L, new L.THREE.SphereGeometry(0.025, 8, 6), MSt(L, '#111'), 0.44, 0.27, s * 0.05, g); }
    const t = mk(L, new L.THREE.TorusGeometry(0.22, 0.015, 6, 16, Math.PI), MSt(L, '#e8a0a8'), -0.5, 0.15, 0, g); t.rotation.z = Math.PI / 2; return g; };
  // songbird facing +x, ≈ 0.4 long (scale it)
  const manuk = (L, col = '#3a6ab8') => { const g = new L.THREE.Group(), m = MSt(L, col, { r: 0.6 }); const b = mk(L, new L.THREE.SphereGeometry(0.14, 14, 10), m, 0, 0.18, 0, g); b.scale.set(1.4, 1, 1);
    mk(L, new L.THREE.SphereGeometry(0.09, 12, 10), m, 0.15, 0.3, 0, g); mk(L, new L.THREE.ConeGeometry(0.035, 0.12, 8), MSt(L, '#f2b23a'), 0.27, 0.3, 0, g).rotation.z = -Math.PI / 2;
    for (const s of [-1, 1]) mk(L, new L.THREE.SphereGeometry(0.018, 8, 6), MSt(L, '#111'), 0.21, 0.33, s * 0.06, g); const t = mk(L, new L.THREE.BoxGeometry(0.2, 0.02, 0.1), m, -0.22, 0.22, 0, g); t.rotation.z = 0.35;
    for (const s of [-1, 1]) mk(L, new L.THREE.CylinderGeometry(0.008, 0.008, 0.1, 4), MSt(L, '#f2b23a'), 0, 0.05, s * 0.05, g); return g; };
  // yellow/black speed hump across local x (width w), ≈ 0.12 m high
  const gundukan = (L, w = 6) => { const g = new L.THREE.Group(); const n = Math.round(w / 0.5); for (let i = 0; i < n; i++) { const c = mk(L, new L.THREE.CylinderGeometry(0.36, 0.36, 0.5, 18), MSt(L, i % 2 ? '#1a1a1e' : '#f2c81a', { r: 0.7 }), -w / 2 + 0.25 + i * 0.5, -0.22, 0, g); c.rotation.z = Math.PI / 2; } return g; };
  // skyscraper with lit window bands
  const gedung = (L, w = 4, h = 30, col = '#9ab0c8', seed = 1) => { const g = new L.THREE.Group(); mk(L, new L.THREE.BoxGeometry(w, h, w), MSt(L, col, { r: 0.3, m: 0.4 }), 0, h / 2, 0, g);
    const wm = MSt(L, '#fff2b8', { e: '#ffe08a', ei: 0.6 }); for (let y = 2; y < h - 1; y += 2.2) for (const f of [0, 1]) { const s = mk(L, new L.THREE.BoxGeometry(f ? 0.02 : w * 0.86, 0.5, f ? w * 0.86 : 0.02), wm, f ? w / 2 + 0.01 : 0, y, f ? 0 : w / 2 + 0.01, g); } return g; };
  // nutmeg fruit split open: yellow husk, brown seed, red mace
  const pala = (L) => { const g = new L.THREE.Group(); for (const s of [-1, 1]) { const h = mk(L, new L.THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI), MSt(L, '#e8c86a', { r: 0.5 }), s * 0.12, 0.3, 0, g); h.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; }
    mk(L, new L.THREE.SphereGeometry(0.17, 14, 10), MSt(L, '#5a3418', { r: 0.4 }), 0, 0.3, 0, g); for (let i = 0; i < 6; i++) { const r = mk(L, new L.THREE.TorusGeometry(0.17, 0.018, 6, 12, Math.PI), MSt(L, '#d8202a', { r: 0.3 }), 0, 0.3, 0, g); r.rotation.y = i * Math.PI / 6; } return g; };
  // bamboo hut with ijuk roof, door on +z
  const gubuk = (L) => { const g = new L.THREE.Group(), bm = MSt(L, '#b89a5a', { r: 0.9 }), dk = MSt(L, '#3a2a1a'); mk(L, new L.THREE.BoxGeometry(2.6, 1.8, 2.2), bm, 0, 0.9, 0, g); mk(L, new L.THREE.BoxGeometry(0.8, 1.3, 0.04), dk, 0.4, 0.65, 1.11, g);
    const r = mk(L, new L.THREE.ConeGeometry(2.3, 1.4, 4), MSt(L, '#4a3a28', { r: 1 }), 0, 2.5, 0, g); r.rotation.y = Math.PI / 4; for (const x of [-1.3, 1.3]) for (const z of [-1.1, 1.1]) mk(L, new L.THREE.CylinderGeometry(0.06, 0.06, 1.9, 6), MSt(L, '#6a5030'), x, 0.95, z, g); return g; };
  // front door in its frame (faces +z), with a key in the lock; set({ k }) turns the key
  const pintu = (L, col = '#8a4a2a') => { const g = new L.THREE.Group(); mk(L, new L.THREE.BoxGeometry(1.3, 2.3, 0.14), MSt(L, '#f2ece0'), 0, 1.15, -0.02, g); mk(L, new L.THREE.BoxGeometry(1.0, 2.1, 0.08), MSt(L, col, { r: 0.6 }), 0, 1.05, 0.06, g);
    for (const y of [0.55, 1.5]) mk(L, new L.THREE.BoxGeometry(0.7, 0.5, 0.02), MSt(L, '#6a3a1e'), 0, y, 0.11, g); mk(L, new L.THREE.SphereGeometry(0.05, 10, 8), MSt(L, '#e8c04a', { m: 0.8, r: 0.3 }), 0.38, 1.05, 0.13, g);
    const key = new L.THREE.Group(); key.position.set(0.38, 0.92, 0.14); g.add(key); mk(L, new L.THREE.BoxGeometry(0.16, 0.025, 0.02), MSt(L, '#d8d8dc', { m: 0.9, r: 0.2 }), 0.08, 0, 0, key); mk(L, new L.THREE.TorusGeometry(0.04, 0.012, 6, 12), MSt(L, '#d8d8dc', { m: 0.9, r: 0.2 }), 0.2, 0, 0, key);
    g.userData.set = (o) => { key.rotation.x = (o.k || 0) * Math.PI / 2; }; return g; };
  // giant banknote board
  const duit = (L, val, col = '#5a8a4a', w = 1.6) => L.R.papan(val, { w, h: w * 0.48, posts: false, bg: col, fg: '#f4f0dc', font: 'bold 80px Georgia, serif' });
  const chap = (ctx, lt, t0, kick, title, dur = 1.3) => chapter(ctx, lt - t0, kick, title, dur);

  const LK = { KAMU: { robe: '#3aa8a0', outfit: 'tee', hair: 'mop', hairColor: '#2a1a14', bottom: '#2a3a5a' },
    VOC: { robe: '#1a1a20', outfit: 'suit', hair: 'side', hairColor: '#c8a87a', bottom: '#e8e0c8', mustache: true }, ING: { robe: '#c8242a', outfit: 'uniform', hair: 'side', hairColor: '#8a5a2a', bottom: '#f2f0e6', beard: true } };
  const X = 1.2, Z = -23, Y = -0.15, A = 8, PT = mkPT(X, Z, A), RY = RYA(A);
  const pantai = (W, lt, tg) => { W.preset('pagi', lt, tg); rame(W, { sun: 4.4 }); W.kite(true); };
  const p0 = (r, d, y = 0) => { const p = PT(r, d); return [p[0], Y + 0.02 + y, p[2]]; };
  const bd = (W, key, text, r, d, y, s, o = {}) => board(W, key, text, p0(r, d, y), s, { ...o, ry: RY });
  const who = (W, id, lk, r, d, o, turn = 0, h = 1.6) => { const p = p0(r, d); W.actor(id, lk, p[0], p[2], o, { h, y: Y + 0.02, dir: FC(A, turn) }); };
  const kota = (W, k) => { for (let i = 0; i < 7; i++) { const x = -9 + i * 3.1, z = -52 - (i % 3) * 4, h = 18 + hsh(i) * 26; W.prop('gd' + i, (L) => gedung(L, 3.2, h, ['#9ab0c8', '#b8c4d0', '#7a90a8'][i % 3]), { pos: [x, -0.4, z], scale: Math.max(0.001, k) }); } };
  const pulau = (W, k = 1) => { for (let i = 0; i < 5; i++) W.prop('ph' + i, (L) => L.P.pohon(0.8, 3 + i, '#3a8a3a'), { pos: [X - 5 + i * 1.3, Y, Z - 9 - (i % 2) * 1.2], scale: k }); };


  sc3({ id: 'hook', text: 'Ada pulau di Indonesia yang pernah dituker sama Manhattan. Iya. *New York*.',
    world(W, lt, tg, sc, cam) { pantai(W, lt, tg); kota(W, at(sc, lt, 'Manhattan', 0.2, 0.6)); who(W, 'kamu', LK.KAMU, -0.3, 0, { expr: lt > sc.wt('York') ? 'shock' : 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('Manhattan'), a: 'startle' }, { t: sc.wt('York'), a: 'point' }] }, -0.3);rig(W, 'pl', (L) => pala(L), p0(0.8, 0.4, 0.9), 1.3, RY); bd(W, 'h_mh', '⇄ MANHATTAN 🏙️', 0.2, 1.8, 3.2, pop(sc, lt, 'Manhattan'), { ...NAVY, w: 2.1 });hm(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 6 }, { who: 'kamu', prop: 'pl', size: 'ws', az: A - 4 }, sc.wt('Manhattan')); } });
  sc3({ id: 'kecil', text: 'Namanya Pulau Run. Di Banda, Maluku. Panjangnya cuma sekitar tiga *kilometer*.',
    world(W, lt, tg, sc, cam) { pantai(W, lt, tg); pulau(W); W.prop('pr', (L) => L.P.perahu(5.2), { pos: [X - 2.5, Y - 0.2, Z - 14], rot: [0, 0.6, 0] }); who(W, 'kamu', LK.KAMU, -0.5, 0, { expr: 'smile', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('Banda'), a: 'point' }, { t: sc.wt('kilometer'), a: 'shrug' }], hold: lt < sc.wt('Banda') ? 'hp' : undefined }, 0.6);bd(W, 'k_rn', 'PULAU RUN · BANDA', 0.5, 0.8, 2.6, pop(sc, lt, 'Run'), { ...NAVY, w: 2.2 }); bd(W, 'k_3', '±3 KM DOANG 📏', 0.5, 0.8, 2.05, pop(sc, lt, 'kilometer'), { ...YEL, w: 1.8 });hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 10 }, { who: 'kamu', size: 'ws', az: A - 2 }, sc.wt('Banda')); } });
  sc3({ id: 'pala', text: 'Tapi di sana tumbuh salah satu rempah paling mahal di dunia waktu itu: *pala*.',
    world(W, lt, tg, sc, cam) { pantai(W, lt, tg); pulau(W); rig(W, 'pl', (L) => pala(L), p0(0.5, 0.6, 0.2 + Math.sin(tg * 2) * 0.05), 2.6 * pop(sc, lt, 'pala', 0.1, 0.35), RY + tg * 0.3);who(W, 'kamu', LK.KAMU, -0.9, 0, { expr: lt > sc.wt('pala') ? 'shock' : 'thinking', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('pala'), a: 'hopJoy' }] }, 0.8); W.fx((fx, t, hh) => { if (lt < sc.wt('pala')) return; const c = p0(0.5, 0.6, 1.0); for (let i = 0; i < 50; i++) { const a = hh(i) * 6.28 + t, r = 1.1 + hh(i * 3) * 0.4; fx.put(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 1.3) * 0.6, c[2] + Math.sin(a) * r * 0.4, 0.04, 0.9, '#ffe08a'); } });bd(W, 'p_rm', 'REMPAH PALING MAHAL 💰', 0.3, 1.2, 2.9, pop(sc, lt, 'mahal'), { ...YEL, w: 2.6 });hm(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 6 }, { who: [], prop: 'pl', size: 2.6, az: A - 4 }, sc.wt('pala')); } });
  sc3({ id: 'harga', text: 'Di Banda harganya murah. Begitu nyampe Eropa, harganya *meroket*.',
    world(W, lt, tg, sc, cam) { pantai(W, lt, tg); const up = at(sc, lt, 'Eropa', 0.1, 1.2); rig(W, 'pl', (L) => pala(L), p0(0.4, 0.6, 0.2 + up * 2.6), 1.6, RY + tg * 0.5); if (up > 0) W.fx((fx, t, hh) => { const c = p0(0.4, 0.6, up * 2.6); for (let i = 0; i < 60; i++) { const q = (t * 2 + hh(i)) % 1; fx.put(c[0] + (hh(i * 3) - 0.5) * 0.3, c[1] - q * 1.2, c[2], 0.1 * (1 - q) + 0.03, 1 - q, q < 0.3 ? '#ffe08a' : '#ff7a2a'); } });who(W, 'kamu', LK.KAMU, -0.9, 0, { expr: lt > sc.wt('meroket') ? 'shock' : 'smile', anim: [{ t: 0, a: 'count' }, { t: sc.wt('meroket'), a: 'startle' }] }, 0.8);bd(W, 'g_bd', 'DI BANDA: MURAH 🪙', 0.3, 1.2, 2.5, pop(sc, lt, 'murah') * out(sc, lt, 'Eropa'), { ...WHT, w: 2.2 }); bd(W, 'g_er', 'DI EROPA: MEROKET 🚀', 0.3, 1.2, 2.5, pop(sc, lt, 'Eropa'), { ...RED, w: 2.3 });hd(W, cam, lt, sc, { who: 'kamu', prop: 'pl', size: 'fs', az: A + 6 }, { size: 'ws', az: A - 4 }); } });
  sc3({ id: 'rebutan', text: 'Inggris pegang Pulau Run. Belanda mau monopoli semua pala. Jadilah rebutan. Sampai *perang*.',
    world(W, lt, tg, sc, cam) { pantai(W, lt, tg); rig(W, 'pl', (L) => pala(L), p0(0, 0.3, 0.9 + Math.sin(tg * 6) * 0.05), 1.5, RY); const pr = lt > sc.wt('rebutan');who(W, 'ing', LK.ING, -0.8, 0.2, { expr: pr ? 'angry' : 'smug', anim: pr ? 'pull' : 'armsCrossed' }, 1.2, 1.62); who(W, 'voc', LK.VOC, 0.8, 0.2, { expr: pr ? 'angry' : 'smug', anim: pr ? 'pull' : 'rubHands' }, -1.2, 1.62);if (lt > sc.wt('perang') - 0.1) puff(W, X, 0.6, Z - 0.4, sc.wt('perang') - 0.1, lt, '#8a8a8a', 70, 1.4);bd(W, 'r_ig', 'INGGRIS 🇬🇧', -1.0, 0.6, 2.2, pop(sc, lt, 'Inggris'), { ...RED, w: 1.2 }); bd(W, 'r_bl', 'BELANDA 🇳🇱', 1.0, 0.6, 2.75, pop(sc, lt, 'Belanda'), { ...NAVY, w: 1.3 }); bd(W, 'r_pr', 'PERANG ⚔️', 0, 0.8, 3.3, pop(sc, lt, 'perang'), { ...WHT, w: 1.4 });hd(W, cam, lt, sc, { who: ['ing', 'voc'], size: 'fs', az: A + 4 }, { az: A - 4 }); } });
  sc3({ id: 'breda', text: 'Tahun enam belas enam puluh tujuh, Perjanjian Breda. Belanda dapet Pulau Run. Inggris dapet pulau kecil di Amerika: *Manhattan*.',
    world(W, lt, tg, sc, cam) { pantai(W, lt, tg); const dl = lt > sc.wt('dapet'); who(W, 'ing', LK.ING, -0.6, 0.2, { expr: 'smile', anim: dl ? 'present' : 'nod' }, 1.2, 1.62); who(W, 'voc', LK.VOC, 0.6, 0.2, { expr: 'smile', anim: dl ? 'thumbsUp' : 'nod' }, -1.2, 1.62);W.prop('mj', (L) => L.L5.meja(1.2, 0.6), { pos: p0(0, 0.5) }); W.prop('kt', (L) => L.N.kertas('tulis'), { pos: p0(0, 0.5, 0.76), rot: [-Math.PI / 2, 0, 0.2], scale: 0.6 });bd(W, 'b_br', 'PERJANJIAN BREDA · 1667', 0, 1.0, 3.1, pop(sc, lt, 'Breda'), { ...NAVY, w: 2.8, font: 'bold 50px Georgia, serif' }); bd(W, 'b_bl', 'BELANDA: PULAU RUN 🌴', 0.5, 0.9, 2.55, pop(sc, lt, 'dapet'), { ...WHT, w: 2.3, font: 'bold 46px Arial' }); bd(W, 'b_ig', 'INGGRIS: MANHATTAN 🏙️', -0.5, 0.9, 2.0, pop(sc, lt, 'Manhattan'), { ...WHT, w: 2.4, font: 'bold 46px Arial' });hm(W, cam, lt, sc, { who: ['ing', 'voc'], size: 'fs', az: A + 6 }, { who: ['ing', 'voc'], size: 'ws', az: A - 4 }, sc.wt('Inggris')); } });
  sc3({ id: 'menang', text: 'Waktu itu? Belanda ngerasa dapet *jackpot*.',
    world(W, lt, tg, sc, cam) { pantai(W, lt, tg); who(W, 'voc', LK.VOC, 0, 0.2, { expr: 'laugh', anim: lt > sc.wt('jackpot') ? 'victory' : 'rubHands' }, 0, 1.62); rig(W, 'pl', (L) => pala(L), p0(0.7, 0.3, 1.3), 1.2, RY + tg); confetti(W, X, 1.4, Z, sc.wt('jackpot') - 0.1, lt, 140);bd(W, 'j_jp', 'JACKPOT 🎰', 0, 0.8, 2.9, pop(sc, lt, 'jackpot'), { ...YEL, w: 1.6 });hd(W, cam, lt, sc, { who: 'voc', size: 'fs', az: A + 4 }, { size: 'ms' }); } });
  sc3({ id: 'sekarang', text: 'Sekarang, Manhattan isinya gedung pencakar langit. Pulau Run? Masih pulau kecil yang sepi, penuh pohon *pala*.',
    world(W, lt, tg, sc, cam) { pantai(W, lt, tg); const kk = at(sc, lt, 'Manhattan', 0.2, 0.8); kota(W, kk); pulau(W, 1); who(W, 'kamu', LK.KAMU, -0.4, 0, { expr: lt > sc.wt('Run') ? 'frown' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('Run'), a: 'shrug' }] }, 0.3);bd(W, 's_mh', 'MANHATTAN: 🏙️🏙️🏙️', 0.6, 1.4, 3.0, pop(sc, lt, 'Manhattan') * out(sc, lt, 'Run'), { ...NAVY, w: 2.3 }); bd(W, 's_rn', 'PULAU RUN: 🌳 SEPI', 0.6, 1.4, 3.0, pop(sc, lt, 'Run'), { ...GRN, w: 2.1 });hm(W, cam, lt, sc, { who: 'kamu', size: 'ws', az: A + 6 }, { who: 'kamu', size: 'fs', az: A - 4 }, sc.wt('Run')); } });
  sc3({ id: 'akhir', text: 'Jadi kalau kamu liat New York di film, inget. Itu kembalian dari pulau *pala*.',
    world(W, lt, tg, sc, cam) { pantai(W, lt, tg); kota(W, 1); who(W, 'kamu', LK.KAMU, -0.3, 0, { expr: lt > sc.wt('kembalian') ? 'shock' : 'smile', anim: [{ t: 0, a: 'phone' }, { t: sc.wt('inget'), a: 'startle' }, { t: sc.wt('pala'), a: 'facepalm' }], hold: lt < sc.wt('inget') ? 'hp' : undefined }, -0.3);rig(W, 'pl', (L) => pala(L), p0(0.8, 0.4, 0.9), 1.3, RY + tg * 0.4); bd(W, 'a_nk', 'NEW YORK = KEMBALIAN 🪙', 0.3, 1.0, 2.7, pop(sc, lt, 'kembalian'), { ...YEL, w: 2.6 });hm(W, cam, lt, sc, { who: 'kamu', size: 'ws', az: A + 4 }, { who: 'kamu', prop: 'pl', size: 'fs', az: A - 4 }, sc.wt('inget')); } });

  S.sfx = [{ scene: 'hook', word: 'Manhattan', type: 'boom', gain: 0.35 }, { scene: 'hook', word: 'York', type: 'pop', gain: 0.5 }, { scene: 'kecil', word: 'kilometer', type: 'boing', gain: 0.4 },
    { scene: 'pala', word: 'pala', type: 'chime', gain: 0.5 }, { scene: 'harga', word: 'meroket', type: 'whoosh', gain: 0.5 }, { scene: 'rebutan', word: 'perang', type: 'boom', gain: 0.45 },
    { scene: 'breda', word: 'Manhattan', type: 'pop', gain: 0.45 }, { scene: 'menang', word: 'jackpot', type: 'chime', gain: 0.55 }, { scene: 'sekarang', word: 'Run', type: 'slideDown', gain: 0.4 }, { scene: 'akhir', word: 'pala', type: 'pop', gain: 0.5 }];
  S.music.mood = { hook: 'light', kecil: 'calm', pala: 'light', harga: 'light', rebutan: 'tense', breda: 'calm', menang: 'light', sekarang: 'calm', akhir: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
