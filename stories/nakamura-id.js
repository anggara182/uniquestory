/* =========================================================================
 * stories/nakamura-id.js — "Tentara Terakhir di Hutan Morotai" (3D, format v3: 35–50 s) · set pesisir
 * Facts: Private Teruo Nakamura (Amis name Attun Palalin; Chinese name Lee Kuang-hui), an Amis aborigine from Taiwan
 * in the Imperial Japanese Army's Takasago volunteer unit, kept holding out on Morotai (North Maluku) after WWII ended in
 * 1945. A pilot spotted his hut in mid-1974; at the request of the Japanese embassy, Indonesian Air Force personnel found
 * him on 18 December 1974. He spent years of it alone. He was repatriated to Taiwan (not Japan), where he was given the
 * Chinese name Lee Kuang-hui, which he had never used. Hiroo Onoda surrendered in the Philippines in March 1974 and returned
 * to Japan to a hero's welcome. Sources: Britannica; NYT (Dec 1974/Jan 1975); Taipei Times; Wikipedia (Teruo Nakamura).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'nakamura-id', lang: 'id', title: 'Tentara Terakhir di Hutan Morotai',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['nakamura-id'],
    world3d: { set: 'pesisir', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0, fadeOut: 0, vignette: 0.12, pacing: { voOffset: 0.05, cutLead: 0.08, endTail: 0.3 }, light: null,
    hookCard: {"text": "PERANGNYA UDAH SELESAI\nDIA *MASIH JAGA*", "tag": "KISAH NYATA"},
    post: { tags: ['#morotai', '#sejarah', '#teruonakamura', '#perangdunia2'], line: 'Teruo Nakamura, tentara suku Amis dari Taiwan, ditemukan di hutan Morotai Desember 1974.' },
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

  const LK = { NK: { robe: '#6a6a3a', outfit: 'uniform', hair: 'slick', hairColor: '#1a1414', bottom: '#5a5a32', beard: true },
    TNI: { robe: '#4a6a9a', outfit: 'uniform', hair: 'slick', hairColor: '#1a1414', bottom: '#3a4a6a' }, ON: { robe: '#7a7a4a', outfit: 'uniform', hair: 'side', hairColor: '#1a1414', bottom: '#5a5a32' } };
  const X = 1.2, Z = -23, Y = -0.15, A = 188, PT = mkPT(X, Z, A), RY = RYA(A);
  const p0 = (r, d, y = 0) => { const p = PT(r, d); return [p[0], Y + 0.02 + y, p[2]]; };
  const bd = (W, key, text, r, d, y, s, o = {}) => board(W, key, text, p0(r, d, y), s, { ...o, ry: RY });
  const who = (W, id, lk, r, d, o, turn = 0, h = 1.6) => { const p = p0(r, d); W.actor(id, lk, p[0], p[2], o, { h, y: Y + 0.02, dir: FC(A, turn) }); };
  const hutan = (W, lt, tg, crowd = false) => { W.preset(crowd ? 'pagi' : 'malam', lt, tg); rame(W, { sun: 4.0 });
    const T = [[-2.4, 1.2], [2.3, 1.6], [-1.6, 3.2], [1.5, 3.6], [-3.2, 2.4], [3.4, 3.0], [0.2, 4.6], [-2.6, 5.2], [2.6, 5.6], [-3.6, 0.2], [3.6, 0.6]];
    T.forEach(([r, d], i) => W.prop('ht' + i, (L) => i % 3 ? L.P.pohon(0.7 + (i % 2) * 0.2, 2.6 + (i % 4) * 0.7, ['#2a7a3a', '#3a8a2a', '#1f6a34'][i % 3]) : L.P.kelapa(3.4 + (i % 2)), { pos: p0(r, d), rot: [0, i, 0] }));
    for (let i = 0; i < 6; i++) W.prop('sm' + i, (L) => L.Q.batu(0.3 + (i % 3) * 0.12), { pos: p0(-3.0 + i * 1.1, 2.4 + (i % 3) * 0.6), rot: [0, i * 1.3, 0], scale: 0.25 }); };
  const gubukP = (W, r = 1.7, d = 2.7) => { const g = W.prop('gb', (L) => L.M4.gubuk(), { pos: p0(r, d), rot: [0, RY + 0.3, 0], scale: 0.9 }); const f = PT(r + 0.9, d - 1.2); W.fx((fx, t, hh) => { for (let i = 0; i < 26; i++) { const q = (t * 0.5 + hh(i)) % 1; fx.put(f[0] + (hh(i * 3) - 0.5) * 0.2 + q * 0.3, Y + 0.4 + q * 2.2, f[2], 0.08 + q * 0.25, (1 - q) * 0.5, '#d8d4cc'); } }); return g; };
  const nk = (W, o, r = -0.3, d = 0.3, turn = 0) => who(W, 'nk', LK.NK, r, d, o, turn, 1.6);
  const plane = (W, lt, t0, dur, y = 5) => { const k = (lt - t0) / dur, p = p0(-5 + k * 10, 3.5, y); W.prop('pw', (L) => L.M3.pesawat(), { pos: p, rot: [0, RY + Math.PI / 2, 0.1], scale: 1.4 }); };


  sc3({ id: 'hook', text: 'Perang Dunia Kedua udah selesai dua puluh sembilan tahun. Tapi di hutan Maluku, masih ada satu tentara yang *jaga*.',
    world(W, lt, tg, sc, cam) { hutan(W, lt, tg); gubukP(W); nk(W, { expr: 'determined', anim: [{ t: 0, a: 'salute' }, { t: sc.wt('hutan'), a: 'lookAround' }, { t: sc.wt('jaga'), a: 'salute' }] });bd(W, 'h_45', 'PERANG SELESAI: 1945 ✅', -0.2, 0.8, 2.55, pop(sc, lt, 'selesai') * out(sc, lt, 'hutan'), { ...WHT, w: 2.4 }); bd(W, 'h_29', '+29 TAHUN… MASIH JAGA 🫡', -0.2, 0.8, 2.55, pop(sc, lt, 'jaga'), { ...RED, w: 2.5 });hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 8 }, { who: 'nk', size: 'fs', az: A - 4, lead: 0.5 }, sc.wt('hutan')); } });
  sc3({ id: 'morotai', text: 'Pulau Morotai, Maluku Utara. Tahun sembilan belas tujuh puluh *empat*.',
    world(W, lt, tg, sc, cam) { hutan(W, lt, tg); gubukP(W); nk(W, { expr: 'determined', anim: 'sweep' }, -0.7, 0.4, 0.4);bd(W, 'm_mr', 'PULAU MOROTAI 📍', 0, 0.6, 2.6, pop(sc, lt, 'Pulau'), { ...NAVY, w: 2.0 }); bd(W, 'm_mu', 'MALUKU UTARA', 0, 0.6, 2.1, pop(sc, lt, 'Maluku'), { ...WHT, w: 1.7 }); bd(W, 'm_74', '1974', 0, 0.6, 3.1, pop(sc, lt, 'empat'), { ...YEL, w: 1.0 });hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 8 }, { who: 'nk', size: 'fs', az: A - 4, lead: 0.5 }, sc.wt('Maluku')); } });
  sc3({ id: 'pilot', text: 'Seorang pilot ngeliat sesuatu yang aneh dari udara: gubuk kecil di tengah *hutan*.',
    world(W, lt, tg, sc, cam) { hutan(W, lt, tg); gubukP(W); plane(W, lt, 0, sc.dur || 5, 4.6); nk(W, { expr: lt > sc.wt('gubuk') ? 'shock' : 'determined', anim: [{ t: 0, a: 'dig' }, { t: sc.wt('aneh'), a: 'startle' }] }, -0.6, 0.6, 0.3);bd(W, 'p_gb', 'GUBUK?! 🛖👀', 0.9, 1.8, 3.1, pop(sc, lt, 'gubuk'), { ...YEL, w: 1.6 });hd(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 6, el: 16 }, { az: A - 4 }); } });
  sc3({ id: 'cari', text: 'Kedutaan Jepang minta tolong. TNI Angkatan Udara masuk hutan. Desember, mereka nemuin dia: Teruo *Nakamura*.',
    world(W, lt, tg, sc, cam) { hutan(W, lt, tg); gubukP(W); const k = at(sc, lt, 'TNI', 0, 2.0); who(W, 'tni1', LK.TNI, -2.6 + k * 1.4, 0.0, { expr: 'calm', anim: k < 1 ? 'walk' : 'wave' }, 0.9); who(W, 'tni2', LK.TNI, -3.2 + k * 1.4, 0.6, { expr: 'smile', anim: k < 1 ? 'walk' : 'idle' }, 0.9);nk(W, { expr: lt > sc.wt('Nakamura') ? 'shock' : 'worried', anim: [{ t: 0, a: 'sneak' }, { t: sc.wt('nemuin'), a: 'startle' }] }, 0.7, 0.5, -0.6);bd(W, 'c_kd', 'KEDUTAAN JEPANG: TOLONG 🙏', 0, 1.2, 2.7, pop(sc, lt, 'Kedutaan') * out(sc, lt, 'Desember'), { ...WHT, w: 2.6, font: 'bold 44px Arial' }); bd(W, 'c_nm', 'TERUO NAKAMURA', 0.7, 0.8, 2.6, pop(sc, lt, 'Teruo'), { ...NAVY, w: 2.1 }); bd(W, 'c_dc', 'DESEMBER 1974', 0.7, 0.8, 3.1, pop(sc, lt, 'Desember'), { ...YEL, w: 1.7 });hm(W, cam, lt, sc, { who: ['tni1', 'nk'], size: 'fs', az: A + 6 }, { who: ['tni1', 'nk'], size: 'fs', az: A - 2 }, sc.wt('Desember')); } });
  sc3({ id: 'bertahan', text: 'Hampir tiga puluh tahun dia bertahan di hutan. Bertahun-tahun di antaranya, *sendirian*.',
    world(W, lt, tg, sc, cam) { hutan(W, lt, tg); gubukP(W); nk(W, { expr: lt > sc.wt('sendirian') ? 'cry' : 'frown', anim: lt > sc.wt('sendirian') ? 'slump' : 'thinking' }, -0.7, 0.4, 0.2);bd(W, 'b_th', '1945 → 1974 🗓️', -0.3, 0.8, 2.4, pop(sc, lt, 'Hampir'), { ...WHT, w: 1.9 }); bd(W, 'b_sd', 'SENDIRIAN 🥲', -0.3, 0.8, 2.95, pop(sc, lt, 'sendirian'), { ...NAVY, w: 1.7 });hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 10 }, { who: 'nk', size: 'fs', az: A - 2 }, sc.wt('sendirian')); } });
  sc3({ id: 'twist', text: 'Tapi ini plot twist-nya. Dia bukan orang Jepang. Dia orang Taiwan. Suku *Amis*.',
    world(W, lt, tg, sc, cam) { hutan(W, lt, tg); gubukP(W); nk(W, { expr: lt > sc.wt('Amis') ? 'smug' : 'determined', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Taiwan'), a: 'present' }, { t: sc.wt('Amis'), a: 'smug' }] }, 0, 0.3);bd(W, 't_pt', 'PLOT TWIST 🌀', 0, 0.7, 3.1, pop(sc, lt, 'plot') * out(sc, lt, 'Taiwan'), { ...RED, w: 1.7 }); bd(W, 't_jp', 'JEPANG? ❌', 0, 0.7, 2.5, pop(sc, lt, 'Jepang') * out(sc, lt, 'Taiwan'), { ...WHT, w: 1.5 });bd(W, 't_tw', 'TAIWAN 🇹🇼', 0, 0.7, 3.1, pop(sc, lt, 'Taiwan'), { ...NAVY, w: 1.5 }); bd(W, 't_am', 'SUKU AMIS', 0, 0.7, 2.5, pop(sc, lt, 'Amis'), { ...YEL, w: 1.5 });hd(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 6 }, { size: 'fs', az: A - 4 }); } });
  sc3({ id: 'pulang', text: 'Dia nggak dikirim ke Jepang. Dia dipulangin ke Taiwan. Di sana dia dipanggil pakai nama yang baru dia *denger*.',
    world(W, lt, tg, sc, cam) { hutan(W, lt, tg); plane(W, lt, sc.wt('Taiwan') - 1.5, 4, 3.2); nk(W, { expr: lt > sc.wt('denger') ? 'worried' : 'frown', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Taiwan'), a: 'wave' }, { t: sc.wt('nama'), a: 'scratchHead' }] }, -0.3, 0.3, 0.2);bd(W, 'u_jp', 'KE JEPANG? ❌', 0.2, 0.9, 2.6, pop(sc, lt, 'Jepang') * out(sc, lt, 'Taiwan'), { ...WHT, w: 1.7 }); bd(W, 'u_tw', 'PULANG KE TAIWAN ✈️', 0.2, 0.9, 2.6, pop(sc, lt, 'Taiwan') * out(sc, lt, 'nama'), { ...NAVY, w: 2.1 });bd(W, 'u_nm', '“LEE KUANG-HUI”?? 🤔', 0.2, 0.9, 2.6, pop(sc, lt, 'nama'), { ...YEL, w: 2.2 });hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 6 }, { who: 'nk', size: 'fs', az: A - 2 }, sc.wt('nama')); } });
  sc3({ id: 'onoda', text: 'Bandingin sama Hiroo Onoda, yang nyerah di Filipina beberapa bulan sebelumnya. Onoda pulang disambut kayak *pahlawan*.',
    world(W, lt, tg, sc, cam) { hutan(W, lt, tg, true); who(W, 'on', LK.ON, 0, 0.4, { expr: lt > sc.wt('pahlawan') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'salute' }, { t: sc.wt('pahlawan'), a: 'victory' }] }); confetti(W, X, 1.4, Z, sc.wt('disambut') - 0.1, lt, 160);bd(W, 'o_nm', 'HIROO ONODA · FILIPINA', 0, 0.8, 2.6, pop(sc, lt, 'Hiroo'), { ...NAVY, w: 2.4 }); bd(W, 'o_ph', 'DISAMBUT PAHLAWAN 🎉', 0, 0.8, 3.15, pop(sc, lt, 'pahlawan'), { ...YEL, w: 2.3 });hm(W, cam, lt, sc, { who: 'on', size: 'fs', az: A + 6 }, { who: 'on', size: 'fs', az: A - 4 }, sc.wt('pulang')); } });
  sc3({ id: 'akhir', text: 'Nakamura? Jaga hampir tiga puluh tahun, buat negara yang nggak bawa dia *pulang*.',
    world(W, lt, tg, sc, cam) { hutan(W, lt, tg); gubukP(W); nk(W, { expr: lt > sc.wt('buat') ? 'cry' : 'determined', anim: [{ t: 0, a: 'salute' }, { t: sc.wt('buat'), a: 'slump' }] }, -0.2, 0.3);bd(W, 'z_29', 'JAGA ±30 TAHUN 🫡', -0.2, 0.8, 2.55, pop(sc, lt, 'Jaga') * out(sc, lt, 'buat'), { ...WHT, w: 2.0 }); bd(W, 'z_pl', 'NGGAK DIBAWA PULANG 💔', -0.2, 0.8, 2.55, pop(sc, lt, 'pulang'), { ...RED, w: 2.4 });hm(W, cam, lt, sc, { who: 'nk', size: 'fs', az: A + 6, lead: 0.5 }, { who: 'nk', size: 'fs', az: A - 4 }, sc.wt('buat')); } });

  S.sfx = [{ scene: 'hook', word: 'jaga', type: 'boom', gain: 0.35 }, { scene: 'morotai', word: 'empat', type: 'pop', gain: 0.45 }, { scene: 'pilot', word: 'gubuk', type: 'pop', gain: 0.5 },
    { scene: 'cari', word: 'Nakamura', type: 'chime', gain: 0.45 }, { scene: 'bertahan', word: 'sendirian', type: 'slideDown', gain: 0.4 }, { scene: 'twist', word: 'plot', type: 'scratch', gain: 0.45 },
    { scene: 'twist', word: 'Amis', type: 'pop', gain: 0.45 }, { scene: 'pulang', word: 'denger', type: 'boing', gain: 0.35 }, { scene: 'onoda', word: 'pahlawan', type: 'pops', gain: 0.45 }];
  S.music.mood = { hook: 'tense', morotai: 'calm', pilot: 'tense', cari: 'tense', bertahan: 'calm', twist: 'tense', pulang: 'calm', onoda: 'light', akhir: 'calm' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
