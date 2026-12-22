/* =========================================================================
 * stories/polisi-id.js — "Polisi Tidur Ciptaan Pemenang Nobel" (3D, format v3: 35–50 s) · set simpang
 * Facts: Arthur Holly Compton (1892–1962), American physicist, Nobel Prize in Physics 1927 (Compton effect). Led the
 * Manhattan Project's Metallurgical Laboratory (Chicago) in WWII. Chancellor of Washington University in St. Louis
 * (1945–1953). Annoyed by cars speeding past Brookings Hall, he had raised "traffic control bumps" installed on campus
 * in 1953 — widely cited as the first modern speed bumps. Called "sleeping policeman" in the UK, "polisi tidur" in Indonesia.
 * Sources: Washington University in St. Louis (Source magazine); Britannica (Compton); NobelPrize.org; Smithsonian.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'polisi-id', lang: 'id', title: 'Polisi Tidur Ciptaan Pemenang Nobel',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['polisi-id'],
    world3d: { set: 'simpang', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0, fadeOut: 0, vignette: 0.12, pacing: { voOffset: 0.05, cutLead: 0.08, endTail: 0.3 }, light: null,
    hookCard: {"text": "POLISI TIDUR\nDITEMUIN SAMA *SIAPA?*", "tag": "SEJARAH"},
    post: { tags: ['#polisitidur', '#sejarah', '#nobel', '#fisika'], line: 'Arthur Compton, Nobel Fisika 1927, masang gundukan di kampus Washington University St. Louis tahun 1953.' },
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

  const LK = { KAMU: { robe: '#2fb86a', outfit: 'tee', hair: 'mop', hairColor: '#1a1414', bottom: '#2a2a30', hat: 'helm' },
    AC: { robe: '#2a2a34', outfit: 'suit', hair: 'side', hairColor: '#d8d4cc', bottom: '#2a2a34', mustache: true, glasses: true } };
  const JX = 300, PX = JX - 24.0, PZ = 7.0, A = 115, PT = mkPT(PX, PZ, A), RY = RYA(A), AZ = A - 16;
  const kota = (W, lt, tg) => { W.preset('jkt', lt, tg); W.lanes(false, true); W.lampu({ r: 1, n: Math.max(1, 30 - Math.floor(lt)) }); W.ramai('sepi'); rame(W, { sun: 4.4 }); W.focus(PX, PZ, 16); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const kamu = (W, o, r = -0.7, d = 0, turn = 0.4) => act(W, 'kamu', LK.KAMU, PT(r, d), o, 1.55, FC(A, turn));
  const ac = (W, o, r = 0.4, d = 0.3, turn = -0.4) => act(W, 'ac', LK.AC, PT(r, d), o, 1.66, FC(A, turn));
  const hump = (W, s = 1, d = 0.9, o = {}) => rig(W, 'gd', (L) => L.M4.polisiTidur(2.8), PT(0.2, d, 0.16), [1.2, Math.max(0.001, s) * 1.2, 1.2], RY, o);
  // motorbike rolling along the staging line r: r0 → r1 over [t0, t0 + dur], bouncing at the hump (r ≈ 0)
  const ride = (W, key, lt, t0, dur, r0, r1, d = 0.9, col = '#c8323a') => { const k = Math.max(0, Math.min(1, (lt - t0) / dur)), r = r0 + (r1 - r0) * k, b = Math.max(0, 1 - Math.abs(r) / 0.5);
    const p = PT(r, d, 0.16 + b * 0.3); W.prop(key, (L) => L.P.motor(col), { pos: p, rot: [0, RY + (r1 > r0 ? 0 : Math.PI) - Math.PI / 2, b * 0.25 * Math.sin(r * 9)] }); return b; };
  const medali = (W, key, p, s) => W.prop(key, (L) => L.MG.koin('NOBEL'), { pos: p, rot: [Math.PI / 2, 0, 0], scale: Math.max(0.001, s) });


  sc3({ id: 'hook', text: 'Polisi tidur di gang rumah kamu, yang nemuin pemenang hadiah *Nobel*.',
    world(W, lt, tg, sc, cam) { kota(W, lt, tg); const b = ride(W, 'mt', lt, 0.2, 3.2, -2.4, 2.4); hump(W, 1, 0.9, { squash: b, eyes: b > 0.2 ? 0 : 0.85, smile: b > 0.2 ? -1 : 0.4 });kamu(W, { expr: b > 0.3 ? 'shock' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: 1.4, a: 'startle' }, { t: sc.wt('Nobel'), a: 'point' }] }, -0.9, 0.5, 0.5);bd(W, 'h_nb', 'PENEMUNYA: PEMENANG NOBEL 🏅', PT(0.2, 1.2, 2.6), pop(sc, lt, 'Nobel'), { ...YEL, w: 2.8 });hm(W, cam, lt, sc, { who: 'kamu', prop: 'gd', size: 'fs', az: AZ + 10, el: 12 }, { who: 'kamu', prop: 'gd', size: 'fs', az: AZ + 2, el: 12 }, 1.2); } });
  sc3({ id: 'compton', text: 'Arthur Compton. Fisikawan Amerika. Nobel Fisika tahun sembilan belas dua puluh *tujuh*.',
    world(W, lt, tg, sc, cam) { kota(W, lt, tg); hump(W); ac(W, { expr: 'smug', anim: [{ t: 0, a: 'proud' }, { t: sc.wt('Nobel'), a: 'victory' }] }, -0.3, 0.3, 0.3);bd(W, 'c_nm', 'ARTHUR COMPTON 🇺🇸', PT(0, 0.6, 2.55), pop(sc, lt, 'Arthur'), { ...NAVY, w: 2.2 }); bd(W, 'c_nb', 'NOBEL FISIKA 1927 🏅', PT(0, 0.6, 3.1), pop(sc, lt, 'Nobel'), { ...YEL, w: 2.2 }); confetti(W, PX, 1.4, PZ, sc.wt('tujuh') - 0.1, lt, 120); W.prop('md', (L) => L.M4.medali(), { pos: PT(0.55, 0.5, 0.16), rot: [0, RY, 0], scale: Math.max(0.001, pop(sc, lt, 'Nobel') * 0.75) });hm(W, cam, lt, sc, { who: 'ac', prop: 'gd', size: 'fs', az: AZ + 6 }, { who: 'ac', size: 'fs', az: AZ - 4, lead: 0.6 }, sc.wt('Nobel')); } });
  sc3({ id: 'atom', text: 'Dia juga ikut proyek bom atom di Perang Dunia *Kedua*.',
    world(W, lt, tg, sc, cam) { kota(W, lt, tg); ac(W, { expr: 'worried', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('atom'), a: 'recoil' }] }, -0.5, 0.2, 0.3); puff(W, PT(0.9, 2.5)[0], 0.5, PT(0.9, 2.5)[2], sc.wt('atom') - 0.05, lt, '#ffb84a', 90, 1.8);bd(W, 'a_bm', 'PROYEK BOM ATOM ☢️', PT(0.3, 0.8, 2.7), pop(sc, lt, 'proyek'), { ...RED, w: 2.2 }); bd(W, 'a_pd', 'PERANG DUNIA II', PT(0.3, 0.8, 2.15), pop(sc, lt, 'Perang'), { ...WHT, w: 1.9 });hd(W, cam, lt, sc, { who: 'ac', size: 'fs', az: AZ + 8 }, { size: 'ws', az: AZ - 4 }); } });
  sc3({ id: 'kampus', text: 'Terus dia jadi rektor kampus di St. Louis. Dan di sana dia punya musuh baru: mobil *ngebut*.',
    world(W, lt, tg, sc, cam) { kota(W, lt, tg); ac(W, { expr: lt > sc.wt('ngebut') ? 'angry' : 'smile', anim: [{ t: 0, a: 'present' }, { t: sc.wt('musuh'), a: 'armsCrossed' }, { t: sc.wt('ngebut'), a: 'angryStomp' }] }, -0.4, 0.2, 0.4);const b = ride(W, 'mb', lt, sc.wt('ngebut') - 0.3, 0.9, 3, -3, 0.9, '#2a5ab8'); bd(W, 'k_rk', 'REKTOR · ST. LOUIS 🎓', PT(0.3, 0.8, 2.7), pop(sc, lt, 'rektor'), { ...NAVY, w: 2.3 }); bd(W, 'k_ms', 'MUSUH: 🏎️💨', PT(0.3, 0.8, 2.15), pop(sc, lt, 'musuh'), { ...RED, w: 1.7 });hd(W, cam, lt, sc, { who: 'ac', size: 'fs', az: AZ + 6 }, { size: 'ws', az: AZ - 4 }); } });
  sc3({ id: 'solusi', text: 'Mobil ngebut lewat depan gedung kampusnya. Solusi orang jenius? Bikin *gundukan*.',
    world(W, lt, tg, sc, cam) { kota(W, lt, tg); const t1 = sc.wt('gundukan'); hump(W, at(sc, lt, 'gundukan', 0, 0.35), 0.9, { eyes: 0, smile: 1 }); ride(W, 'mb', lt, 0.1, 1.2, 3, -3, 0.9, '#2a5ab8');ac(W, { expr: lt > sc.wt('jenius') ? 'smug' : 'angry', anim: [{ t: 0, a: 'facepalm' }, { t: sc.wt('jenius'), a: 'pointUp' }, { t: t1, a: 'present' }] }, -0.8, 0.3, 0.6);bd(W, 's_gd', 'SOLUSI: GUNDUKAN 💡', PT(0.2, 1.1, 2.6), pop(sc, lt, 'gundukan'), { ...YEL, w: 2.2 });hm(W, cam, lt, sc, { who: 'ac', size: 'fs', az: AZ + 6 }, { who: 'ac', prop: 'gd', size: 'ws', az: AZ - 2 }, sc.wt('jenius')); } });
  sc3({ id: 'pasang', text: 'Tahun sembilan belas lima puluh tiga, gundukan pertamanya dipasang. Mobil terpaksa *pelan*.',
    world(W, lt, tg, sc, cam) { kota(W, lt, tg); const b = ride(W, 'mt', lt, 0.3, 4.5, -2.6, 2.6, 0.9, '#c8323a'); hump(W, 1, 0.9, { squash: b, eyes: b > 0.2 ? 0 : 0.85, smile: b > 0.2 ? -1 : 0.4 }); ac(W, { expr: 'laugh', anim: [{ t: 0, a: 'rubHands' }, { t: sc.wt('pelan'), a: 'thumbsUp' }] }, -0.9, 0.6, 0.5);bd(W, 'p_53', '1953 · GUNDUKAN PERTAMA', PT(0.2, 1.2, 2.6), pop(sc, lt, 'Tahun'), { ...NAVY, w: 2.6 }); bd(W, 'p_pl', 'TERPAKSA PELAN 🐢', PT(0.2, 1.2, 2.05), pop(sc, lt, 'pelan'), { ...GRN, w: 1.9 });hd(W, cam, lt, sc, { who: 'ac', prop: 'gd', size: 'fs', az: AZ - 12 }, { size: 'ws', az: AZ - 20 }); } });
  sc3({ id: 'nama', text: 'Orang Inggris nyebutnya sleeping policeman. Kita? Polisi *tidur*.',
    world(W, lt, tg, sc, cam) { kota(W, lt, tg); hump(W); const p = PT(0.6, 0.9); W.actor('pol', { robe: '#3a4a6a', outfit: 'uniform', hat: 'bobby', hairColor: '#5a3a2a', bottom: '#2a2a34' }, p[0], p[2], { expr: 'sleepy', sit: true, anim: 'sitSlump', say: lt > sc.wt('policeman') ? 'Zzz…' : undefined }, { h: 1.6, dir: FC(A, -0.3) });kamu(W, { expr: lt > sc.wt('tidur') ? 'laugh' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('Kita'), a: 'point' }, { t: sc.wt('tidur'), a: 'laughBig' }] }, -0.8, 0.2, 0.5);bd(W, 'n_uk', '🇬🇧 SLEEPING POLICEMAN', PT(0.1, 1.2, 2.7), pop(sc, lt, 'sleeping'), { ...NAVY, w: 2.5 }); bd(W, 'n_id', '🇮🇩 POLISI TIDUR', PT(0.1, 1.2, 2.15), pop(sc, lt, 'Polisi'), { ...RED, w: 2.0 });hd(W, cam, lt, sc, { who: ['kamu', 'pol'], size: 'fs', az: AZ + 6 }, { az: AZ - 4 }); } });
  sc3({ id: 'akhir', text: 'Jadi tiap motor kamu nge-jedug di polisi tidur, inget. Yang bikin pinggang kamu sakit itu otak *Nobel*.',
    world(W, lt, tg, sc, cam) { kota(W, lt, tg); const b = ride(W, 'mt', lt, 0.2, 2.6, -2.4, 2.4); hump(W, 1, 0.9, { squash: b, eyes: b > 0.2 ? 0 : 0.85, smile: b > 0.2 ? -1 : 0.4 }); const sk = lt > sc.wt('pinggang');kamu(W, { expr: sk ? 'cry' : 'calm', anim: [{ t: 0, a: 'idle' }, { t: sc.wt('nge'), a: 'startle' }, { t: sc.wt('pinggang'), a: 'limp' }], say: sk ? 'Pinggang|ku!' : undefined, sayLeft: 'topR' }, -0.7, 0.2, 0.4);bd(W, 'z_ot', 'OTAK NOBEL 🧠🏅', PT(0.3, 1.1, 2.7), pop(sc, lt, 'Nobel'), { ...YEL, w: 2.0 });hm(W, cam, lt, sc, { who: 'kamu', prop: 'gd', size: 'fs', az: AZ + 6, el: 12 }, { who: 'kamu', size: 'fs', az: AZ - 2, lead: 0.5 }, sc.wt('pinggang')); } });

  S.sfx = [{ scene: 'hook', word: 'gang', type: 'boing', gain: 0.45 }, { scene: 'hook', word: 'Nobel', type: 'chime', gain: 0.5 }, { scene: 'compton', word: 'tujuh', type: 'pops', gain: 0.4 },
    { scene: 'atom', word: 'atom', type: 'boom', gain: 0.4 }, { scene: 'kampus', word: 'ngebut', type: 'whoosh', gain: 0.5 }, { scene: 'solusi', word: 'gundukan', type: 'pop', gain: 0.5 },
    { scene: 'pasang', word: 'pelan', type: 'boing', gain: 0.4 }, { scene: 'nama', word: 'tidur', type: 'pop', gain: 0.45 }, { scene: 'akhir', word: 'nge', type: 'clang', gain: 0.4 }, { scene: 'akhir', word: 'Nobel', type: 'chime', gain: 0.5 }];
  S.music.mood = { hook: 'light', compton: 'calm', atom: 'tense', kampus: 'light', solusi: 'light', pasang: 'light', nama: 'light', akhir: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
