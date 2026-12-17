/* =========================================================================
 * stories/daendels-id.js — "Jalan Seribu Kilometer Dibayar Nyawa" (3D, format v3: 35–50 s) · set desa
 * Facts: Herman Willem Daendels became Governor-General of Java in 1808 and feared a British invasion. He had the Great
 * Post Road (Jalan Raya Pos) built from Anyer (Banten) to Panarukan (East Java), about 1,000 km, mostly 1808–1809, by
 * forced labour raised through the regents (bupati) with almost no funds. Deaths are not recorded; estimates run to the
 * thousands, often quoted as about 12,000 (hedged in the VO). Travel along Java shrank from weeks to roughly a week
 * (hedged "sekitar"). The British still invaded Java in 1811. Today the route is largely the Pantura road.
 * Sources: Wikipedia (Great Post Road, Daendels); Tirto.id; GNFI; UIN Malang journal (Damayanti et al. 2023).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'daendels-id', lang: 'id', title: 'Jalan Seribu Kilometer Dibayar Nyawa',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['daendels-id'],
    world3d: { set: 'desa', res: 0.667, bloom: 0.32, opts: { style: 'bugis' } },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0, fadeOut: 0, vignette: 0.12, pacing: { voOffset: 0.05, cutLead: 0.08, endTail: 0.3 }, light: null,
    hookCard: {"text": "1.000 KM JALAN\nDIBAYAR PAKE *APA?*", "tag": "KISAH NYATA"},
    post: { tags: ['#daendels', '#anyerpanarukan', '#pantura', '#sejarahindonesia'], line: 'Jalan Raya Pos Anyer–Panarukan (1808): ±1.000 km, kerja paksa, korbannya diperkirakan ribuan. Sekarang kamu lewatin tiap mudik.' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.mystery }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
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

  const LK = {
    DAEN: { robe: '#1a2a5a', outfit: 'uniform', hair: 'side', hairColor: '#8a7a6a', bottom: '#e8e4d8', mustache: true },
    BUP: { robe: '#2a2a30', outfit: 'shirt', hat: 'udeng', bottom: '#6a4a2a', mustache: true },
    KAMU: { robe: '#e84a3a', outfit: 'tee', hair: 'tuft', hairColor: '#1a1414', bottom: '#2a3a5a' },
    ING: { robe: '#c8242a', outfit: 'uniform', hair: 'side', hairColor: '#c89a5a', bottom: '#f2f0e6' },
    RODI: [{ robe: '#8a6a4a', outfit: 'tee', hat: 'caping', bottom: '#4a3a2a' }, { robe: '#6a5a3a', outfit: 'shirt', hat: 'udeng', bottom: '#3a2a1a' }, { robe: '#a08060', outfit: 'tee', hair: 'side', hairColor: '#1a1414', bottom: '#5a4a3a' }, { robe: '#5a4a32', outfit: 'tee', hat: 'caping', bottom: '#2a2a22' }],
  };
  const X = 0, Z = 0, A = 150, PT = mkPT(X, Z, A), RY = RYA(A);
  const gy = (W, p) => [p[0], W.groundY(p[0], p[2]) + (p[1] > 0.1 ? p[1] : 0.02), p[2]];
  const lama = (W, lt, tg) => { W.time('sepia'); W.grade({ sat: 0.75, warm: 0.2, vig: 0.42, grain: 0.04, lift: 0.02 }); W.focus(X, Z, 18); };
  const kini = (W, lt, tg) => { W.time('sepia'); W.preset('kampung', lt, tg); rame(W, { sun: 4.4 }); W.grade({ sat: 1.25, warm: 0.1, vig: 0.3, grain: 0.015, lift: 0 }); W.focus(X, Z, 18); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, gy(W, p), s, { ...o, ry: RY });
  const rodi = (W, n, lt, o = {}) => { const spots = [[-1.6, 0.6], [1.4, 0.9], [-0.6, 2.0], [2.2, 2.4], [-2.4, 2.8], [0.6, 3.4]]; for (let i = 0; i < n; i++) { const [r, d] = spots[i]; const p = PT(r, d + (o.dz || 0));
      W.actor('rd' + i, LK.RODI[i % 4], p[0], p[2], { expr: o.expr || (i % 2 ? 'worried' : 'determined'), anim: (o.anims || ['dig', 'hammer', 'carryFront', 'dig', 'lift', 'hammer'])[i], sweat: 0.7 }, { h: 1.55, res: i < 2 ? 640 : 320, step: i < 2 ? 0 : 12, dir: FC(A, i % 2 ? 1.4 : -1.4) }); } };
  const batu = (W, key, r, d, s = 0.6, seed = 5) => W.prop(key, (L) => L.Q.batu(6, seed), { pos: gy(W, PT(r, d)), scale: s });
  const daen = (W, o, r = 0.9, d = -0.4) => { const p = PT(r, d); W.actor('daen', LK.DAEN, p[0], p[2], o, { h: 1.68, dir: FC(A, -0.5) }); };


  sc3({ id: 'hook', text: 'Seribu kilometer jalan. Dibangun kilat. Tanpa ekskavator. Tanpa *gaji*.',
    world(W, lt, tg, sc, cam) { lama(W, lt, tg); W.grade({ sat: 1.05, warm: 0.16, vig: 0.4, grain: 0.03, lift: 0 }); rodi(W, 6, lt); batu(W, 'bt1', -0.4, 1.2); batu(W, 'bt2', 1.8, 3.0, 0.8, 7);bd(W, 'h_km', 'ANYER → PANARUKAN · ±1.000 KM', PT(0.2, 3.8, 3.2), 1, { ...NAVY, w: 3.2, font: 'bold 54px Georgia, serif' }); bd(W, 'h_ex', 'EKSKAVATOR ❌', PT(-1.2, 1.4, 2.5), pop(sc, lt, 'ekskavator'), { ...WHT, w: 1.7 }); bd(W, 'h_gj', 'GAJI: Rp 0', PT(1.3, 1.4, 2.5), pop(sc, lt, 'gaji'), { ...RED, w: 1.5 });hm(W, cam, lt, sc, { who: ['rd0', 'rd1'], size: 'fs', az: A + 6 }, { who: ['rd0', 'rd1', 'rd2'], size: 'ws', az: A - 4 }, sc.wt('ekskavator')); } });
  sc3({ id: 'mudik', text: 'Ini jalan yang kamu lewatin tiap mudik. Pantura. Macet, panas, klakson *telolet*.',
    world(W, lt, tg, sc, cam) { kini(W, lt, tg); const b = W.prop('bus', (L) => L.T.bus({ name: 'MUDIK PANTURA' }), { pos: gy(W, PT(0.4, 5.0)), rot: [0, RY, 0] }); b.userData.roll(0); const n = W.prop('nt', (L) => L.T.notes({ n: 18, spread: 2.0, rise: 3.6, size: 0.7 }), { pos: gy(W, PT(-2.4, 5.0, 1.8)) }); n.userData.on = lt > sc.wt('telolet') - 0.2 ? 1 : 0;W.prop('mtr', (L) => L.P.motor('#2a5ab8'), { pos: gy(W, PT(0.8, 1.0)), rot: [0, RY + Math.PI / 2, 0] }); const p = PT(-0.4, 0.6); W.actor('kamu', LK.KAMU, p[0], p[2], { expr: lt > sc.wt('panas') ? 'dizzy' : 'frown', anim: [{ t: 0, a: 'checkWatch' }, { t: sc.wt('panas'), a: 'breathHeavy' }, { t: sc.wt('telolet'), a: 'startle' }], sweat: 1 }, { h: 1.55, dir: FC(A, 0.3) });bd(W, 'm_mc', 'MACET 🚗🚗🚗', PT(0.3, 1.6, 2.7), pop(sc, lt, 'Macet') * out(sc, lt, 'telolet'), { ...WHT, w: 1.8 }); bd(W, 'm_pt', 'PANTURA = JALAN 1808', PT(0.3, 1.6, 2.7), pop(sc, lt, 'telolet', 0.05, 0.25), { ...YEL, w: 2.4, font: 'bold 50px Arial' });hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 10 }, { who: 'kamu', size: 'ms', az: A - 2 }, sc.wt('panas')); } });
  sc3({ id: 'daendels', text: 'Tahun delapan belas nol delapan. Jawa dipegang gubernur jenderal baru: Herman Willem *Daendels*.',
    world(W, lt, tg, sc, cam) { lama(W, lt, tg); daen(W, { expr: lt > sc.wt('Daendels') ? 'smug' : 'calm', anim: [{ t: 0, a: 'strut' }, { t: sc.wt('baru'), a: 'handsHips' }, { t: sc.wt('Daendels'), a: 'salute' }] }, 0, 0.4);for (let i = 0; i < 3; i++) { const p = PT(-1.6 + i * 1.5, 2.4 + (i % 2) * 0.5); W.actor('ab' + i, i ? LK.RODI[i] : LK.BUP, p[0], p[2], { expr: 'worried', anim: i ? 'bow' : 'nervous' }, { h: 1.5, res: 320, step: 12, dir: FC(A, i === 2 ? 1.2 : -1.2) }); }bd(W, 'd_08', 'JAWA · 1808', PT(-0.6, 1.6, 2.9), pop(sc, lt, 'Tahun'), { ...NAVY, w: 1.7 }); bd(W, 'd_nm', 'H.W. DAENDELS · GUBERNUR JENDERAL', PT(0.2, 1.0, 2.5), pop(sc, lt, 'Daendels'), { ...WHT, w: 3.0, font: 'bold 46px Arial' });hm(W, cam, lt, sc, { who: 'daen', size: 'ws', az: A + 8 }, { who: 'daen', size: 'ms', az: A }, sc.wt('Herman')); } });
  sc3({ id: 'takut', text: 'Dia parno Inggris bakal nyerbu. Tentaranya harus bisa pindah cepet, dari ujung ke ujung *Jawa*.',
    world(W, lt, tg, sc, cam) { lama(W, lt, tg); daen(W, { expr: lt > sc.wt('nyerbu') ? 'shock' : 'worried', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('nyerbu'), a: 'startle' }, { t: sc.wt('cepet'), a: 'point' }], sweat: 0.6 }, 0.6, 0.2);for (let i = 0; i < 4; i++) { const p = PT(-2.2 + i * 0.6, 2.2 + i * 0.35); W.actor('sd' + i, { robe: '#f2f0e6', outfit: 'uniform', hair: 'side', hairColor: '#3a2a1a', bottom: '#1a2a5a' }, p[0], p[2], { expr: 'determined', anim: lt > sc.wt('pindah') ? 'run' : 'march' }, { h: 1.6, res: 320, step: 12, dir: FC(A, -1.6) }); }bd(W, 't_ig', 'INGGRIS MAU NYERBU?! 🇬🇧', PT(0.4, 1.4, 2.8), pop(sc, lt, 'Inggris') * out(sc, lt, 'pindah'), { ...RED, w: 2.6, font: 'bold 50px Arial' }); bd(W, 't_uj', 'UJUNG ↔ UJUNG JAWA', PT(0.4, 1.4, 2.8), pop(sc, lt, 'pindah'), { ...YEL, w: 2.3 });hm(W, cam, lt, sc, { who: 'daen', size: 'ms', az: A + 4 }, { who: ['daen', 'sd1'], size: 'fs', az: A - 8 }, sc.wt('Tentaranya')); } });
  sc3({ id: 'perintah', text: 'Perintahnya: bikin jalan. Dari Anyer di Banten, sampai Panarukan di Jawa *Timur*.',
    world(W, lt, tg, sc, cam) { lama(W, lt, tg); daen(W, { expr: 'determined', anim: [{ t: 0, a: 'stopHand' }, { t: sc.wt('Anyer'), a: 'point' }, { t: sc.wt('Panarukan'), a: 'pointUp' }] }, -0.8, 0.2);const k1 = at(sc, lt, 'Anyer', 0.1, 0.3), k2 = at(sc, lt, 'Panarukan', 0.1, 0.3); bd(W, 'p_an', '📍 ANYER (BANTEN)', PT(0.9, 1.2, 2.9), k1 > 0 ? popT(lt, sc.wt('Anyer') - 0.05) : 0.001, { ...WHT, w: 2.1 }); bd(W, 'p_pn', '📍 PANARUKAN (JATIM)', PT(0.9, 1.2, 2.35), k2 > 0 ? popT(lt, sc.wt('Panarukan') - 0.05) : 0.001, { ...WHT, w: 2.3 });for (let i = 0; i < 9; i++) W.prop('pk' + i, (L) => L.R.papan('', { w: 0.08, h: 0.5, posts: false, bg: '#f2f0e6' }), { pos: gy(W, PT(-0.2 + i * 0.05, 1 + i * 2.2, 0.25)), rot: [0, RY, 0], scale: at(sc, lt, 'jalan', 0.1 - i * 0.08, 0.2) + 0.001 });hm(W, cam, lt, sc, { who: 'daen', size: 'fs', az: A + 6 }, { who: 'daen', size: 'fs', az: A - 10 }, sc.wt('Anyer')); } });
  sc3({ id: 'duit', text: 'Duitnya? Hampir nggak ada. Solusinya: kerja *paksa*.',
    world(W, lt, tg, sc, cam) { lama(W, lt, tg); daen(W, { expr: lt > sc.wt('paksa') ? 'smug' : 'worried', anim: [{ t: 0, a: 'shrug' }, { t: sc.wt('Solusinya'), a: 'rubHands' }] }, 0.2, 0.1); W.prop('pt', (L) => L.MG.koin(3), { pos: gy(W, PT(0.9, 0.1, 0.9)), scale: 1.4 });const k = W.prop('kas', (L) => L.R.papan('KAS: Rp ...', { w: 1.4, h: 0.5, posts: true, bg: '#f2ecd8', fg: '#8a1a1a' }), { pos: gy(W, PT(-1.1, 0.8)), rot: [0, RY, 0] });bd(W, 'u_kp', 'KERJA PAKSA', PT(0.3, 1.2, 2.7), pop(sc, lt, 'paksa'), { ...RED, w: 2.0 });hd(W, cam, lt, sc, { who: 'daen', size: 'fs', az: A + 4 }, { size: 'ms' }); } });
  sc3({ id: 'rodi', text: 'Rakyat dikerahin lewat para bupati. Cangkul, linggis, tangan kosong. Bukit cadas *dipahat*.',
    world(W, lt, tg, sc, cam) { lama(W, lt, tg); rodi(W, 6, lt, { anims: ['dig', 'hammer', 'push', 'dig', 'carryOverhead', 'hammer'] }); batu(W, 'bt1', -0.6, 1.0, 0.9); batu(W, 'bt2', 1.2, 2.2, 1.2, 9); batu(W, 'bt3', -1.8, 3.4, 1.6, 11);const p = PT(2.0, 0.2); W.actor('bup', LK.BUP, p[0], p[2], { expr: 'angry', anim: [{ t: 0, a: 'callOut' }, { t: sc.wt('Cangkul'), a: 'point' }] }, { h: 1.6, dir: FC(A, -1.4) });bd(W, 'r_ck', 'CANGKUL · LINGGIS · TANGAN', PT(0.0, 2.6, 2.9), pop(sc, lt, 'Cangkul'), { ...WHT, w: 3.0, font: 'bold 48px Arial' }); bd(W, 'r_cd', 'BUKIT CADAS', PT(-1.8, 4.0, 2.4), pop(sc, lt, 'cadas'), { ...NAVY, w: 1.8 }); puff(W, PT(-1.8, 3.4)[0], 0.5, PT(-1.8, 3.4)[2], sc.wt('dipahat'), lt, '#b8a888', 60, 1.2);hm(W, cam, lt, sc, { who: ['bup', 'rd0'], size: 'fs', az: A + 6 }, { who: ['rd1', 'rd2'], size: 'fs', az: A - 12 }, sc.wt('Cangkul')); } });
  sc3({ id: 'korban', text: 'Berapa yang mati? Nggak ada yang nyatet pasti. Perkiraannya ribuan. Ada yang nyebut dua belas *ribu*.',
    world(W, lt, tg, sc, cam) { lama(W, lt, tg); W.grade({ sat: 0.45, warm: 0.12, vig: 0.55, grain: 0.05, lift: 0.03 }); for (let i = 0; i < 9; i++) W.prop('ns' + i, (L) => L.WK.nisan('|'), { pos: gy(W, PT(-2.0 + (i % 3) * 1.6, 1.2 + Math.floor(i / 3) * 1.4)), rot: [0, RY + (hsh(i) - 0.5) * 0.3, 0], scale: at(sc, lt, 'ribuan', 0.3 - i * 0.07, 0.25) * 0.8 + 0.001 });const p = PT(-0.4, -0.2); W.actor('ibu', LK.RODI[2], p[0], p[2], { expr: 'cry', anim: 'kneel' }, { h: 1.5, dir: FC(A, 3.9) });bd(W, 'k_np', 'JUMLAH PASTI: TIDAK DICATAT', PT(0.3, 3.0, 2.9), pop(sc, lt, 'nyatet') * out(sc, lt, 'ribuan'), { ...WHT, w: 3.0, font: 'bold 46px Arial' }); bd(W, 'k_rb', 'PERKIRAAN: RIBUAN · ±12.000?', PT(0.3, 3.0, 2.9), pop(sc, lt, 'ribuan'), { ...NAVY, w: 3.0, font: 'bold 46px Georgia, serif' });hd(W, cam, lt, sc, { who: 'ibu', toward: PT(0, 2.6), size: 'ws', az: A + 6 }, { az: A - 6 }); } });
  sc3({ id: 'cepat', text: 'Hasilnya? Perjalanan yang dulu sebulan lebih, jadi sekitar *seminggu*.',
    world(W, lt, tg, sc, cam) { kini(W, lt, tg); const p = PT(-0.4 + (lt / sc.dur) * 1.6, 0.4); W.actor('pos', { robe: '#e8a03a', outfit: 'uniform', hat: 'peci', bottom: '#2a2a30' }, p[0], p[2], { expr: 'laugh', anim: 'hurry', hold: 'paper' }, { h: 1.55, dir: FC(A, -2.0) });W.prop('kd', (L) => L.H.kuda(), { pos: gy(W, PT(2.2, 2.8)), rot: [0, RY + 1.2, 0] });bd(W, 'c_bl', 'DULU: SEBULAN LEBIH 🐢', PT(0.2, 1.6, 2.8), pop(sc, lt, 'dulu') * out(sc, lt, 'seminggu'), { ...WHT, w: 2.5 }); bd(W, 'c_mg', 'JADI: ±SEMINGGU 🐎', PT(0.2, 1.6, 2.8), pop(sc, lt, 'seminggu'), { ...GRN, w: 2.3 });hd(W, cam, lt, sc, { who: 'pos', size: 'fs', az: A + 4 }, { az: A - 8 }); } });
  sc3({ id: 'inggris', text: 'Dan Inggris? Tetep dateng, tahun delapan belas sebelas. Jalannya malah kepake *mereka*.',
    world(W, lt, tg, sc, cam) { lama(W, lt, tg); for (let i = 0; i < 5; i++) { const p = PT(-2.0 + i * 0.9, 1.4 + (i % 2) * 0.6 - (lt / sc.dur) * 1.0); W.actor('ig' + i, LK.ING, p[0], p[2], { expr: lt > sc.wt('mereka') ? 'laugh' : 'smug', anim: lt > sc.wt('mereka') ? (i % 2 ? 'cheer' : 'thumbsUp') : 'march' }, { h: 1.62, res: i < 2 ? 640 : 320, step: i < 2 ? 0 : 12, dir: FC(A, 0) }); }const d = PT(2.4, 0.2); if (lt > sc.wt('mereka') - 0.3) W.actor('daen', LK.DAEN, d[0], d[2], { expr: 'cry', anim: 'facepalm' }, { h: 1.68, dir: FC(A, -1.2) });bd(W, 'i_11', 'INGGRIS · 1811', PT(-0.4, 3.2, 3.0), pop(sc, lt, 'dateng'), { ...RED, w: 1.8 }); bd(W, 'i_mk', 'MAKASIH JALANNYA 👍', PT(0.4, 1.6, 2.6), pop(sc, lt, 'mereka'), { ...YEL, w: 2.3 });hm(W, cam, lt, sc, { who: ['ig0', 'ig1'], size: 'fs', az: A + 6 }, { who: ['ig2', 'daen'], size: 'fs', az: A - 6 }, sc.wt('Jalannya')); } });
  sc3({ id: 'akhir', text: 'Jadi pas kamu ngeluh macet di Pantura, inget. Jalan itu dibayar pake nyawa. Bukan pake *gaji*.',
    world(W, lt, tg, sc, cam) { kini(W, lt, tg); const b = W.prop('bus', (L) => L.T.bus({ name: 'MUDIK PANTURA' }), { pos: gy(W, PT(0.4, 5.0)), rot: [0, RY, 0] }); b.userData.roll(0); W.prop('mtr', (L) => L.P.motor('#2a5ab8'), { pos: gy(W, PT(0.8, 1.0)), rot: [0, RY + Math.PI / 2, 0] });const p = PT(-0.4, 0.6); W.actor('kamu', LK.KAMU, p[0], p[2], { expr: lt > sc.wt('nyawa') ? 'shock' : 'frown', anim: [{ t: 0, a: 'angryStomp' }, { t: sc.wt('inget'), a: 'startle' }, { t: sc.wt('nyawa'), a: 'slump' }] }, { h: 1.55, dir: FC(A, 0.3) });for (let i = 0; i < 3; i++) { const q = PT(-1.8 + i * 0.7, 2.2 + i * 0.5); W.actor('gh' + i, LK.RODI[i], q[0], q[2], { expr: 'calm', anim: 'dig' }, { h: 1.55, res: 320, step: 12, dir: FC(A, 1.2) }); }bd(W, 'a_ny', 'DIBAYAR PAKE NYAWA', PT(0.2, 1.8, 2.8), pop(sc, lt, 'nyawa') * out(sc, lt, 'gaji'), { ...NAVY, w: 2.5 }); bd(W, 'a_gj', 'GAJI: Rp 0', PT(0.2, 1.8, 2.8), pop(sc, lt, 'gaji'), { ...RED, w: 1.6 });hm(W, cam, lt, sc, { who: 'kamu', size: 'ms', az: A + 6 }, { who: ['kamu', 'gh0'], size: 'fs', az: A - 6 }, sc.wt('dibayar')); } });

  S.sfx = [{ scene: 'hook', word: 'kilometer', type: 'boom', gain: 0.35 }, { scene: 'hook', word: 'ekskavator', type: 'scratch', gain: 0.45 }, { scene: 'hook', word: 'gaji', type: 'clang', gain: 0.45 },
    { scene: 'mudik', word: 'telolet', type: 'telolet', gain: 0.4, reps: 1 }, { scene: 'daendels', word: 'Daendels', type: 'gong', gain: 0.4 },
    { scene: 'takut', word: 'nyerbu', type: 'boom', gain: 0.35 }, { scene: 'perintah', word: 'Anyer', type: 'pop', gain: 0.45 }, { scene: 'perintah', word: 'Panarukan', type: 'pop', gain: 0.45 },
    { scene: 'duit', word: 'paksa', type: 'clang', gain: 0.5 }, { scene: 'rodi', word: 'dipahat', type: 'boom', gain: 0.35 },
    { scene: 'cepat', word: 'seminggu', type: 'chime', gain: 0.45 }, { scene: 'inggris', word: 'mereka', type: 'boing', gain: 0.45 }, { scene: 'akhir', word: 'gaji', type: 'clang', gain: 0.5 }];
  S.music.mood = { hook: 'tense', mudik: 'light', daendels: 'tense', takut: 'tense', perintah: 'tense', duit: 'calm', rodi: 'tense', korban: 'tense', cepat: 'calm', inggris: 'light', akhir: 'tense' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
