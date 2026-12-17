/* =========================================================================
 * stories/pedas-id.js — "Cabe Nggak Pedes Buat Burung" (3D, format v3: 35–50 s) · set gang
 * Facts: the heat of chillies is capsaicin activating the heat/pain receptor (TRPV1) in mammals; it is not a taste.
 * Tewksbury & Nabhan (Nature 2001, "Directed deterrence by capsaicin in chillies"): rodents avoid hot chillies and chew
 * the seeds so they cannot germinate, while birds eat them unbothered and pass the seeds whole and viable, spreading them.
 * Sources: Nature 412:403 (2001); Scientific American; Harvard SITN (2012).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'pedas-id', lang: 'id', title: 'Cabe Nggak Pedes Buat Burung',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['pedas-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0, fadeOut: 0, vignette: 0.12, pacing: { voOffset: 0.05, cutLead: 0.08, endTail: 0.3 }, light: null,
    hookCard: {"text": "CABE INI NGGAK PEDES\nBUAT *SIAPA?*", "tag": "SAINS"},
    post: { tags: ['#cabe', '#pedas', '#sains', '#burung'], line: 'Pedes itu sinyal sakit dari kapsaisin. Tikus kapok, burung santai: bijinya ditelen utuh dan disebar (Tewksbury & Nabhan, Nature 2001).' },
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

  const LK = { KAMU: { robe: '#2f8ae8', outfit: 'tee', hair: 'mop', hairColor: '#1a1414', bottom: '#2a2a30' }, IBU: { robe: '#e86a8a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' } };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4'];
  const X = 0.2, Z = -3, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); W.focus(X, Z, 12); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const meja = (W) => W.prop('mj', (L) => L.L5.meja(1.4, 0.7), { pos: PT(0.5, 0.4, 0) });
  const kamu = (W, o, r = -0.6, d = 0) => { const p = PT(r, d); W.actor('kamu', LK.KAMU, p[0], p[2], o, { h: 1.55, dir: FC(A, 0.4) }); };
  const api = (W, lt, x, y, z, k = 1) => W.fx((fx, t, hh) => { for (let i = 0; i < 40; i++) { const q = (t * 1.6 + hh(i)) % 1; fx.put(x + (hh(i * 3) - 0.5) * 0.25 + q * 0.5, y + q * 0.3, z + (hh(i * 5) - 0.5) * 0.2, (0.05 + q * 0.12) * k, (1 - q) * 0.9, q < 0.4 ? '#ffe08a' : '#ff6a2a'); } });
  const burung = (W, key, p, s = 2.2, peck = 0, tg = 0) => W.prop(key, (L) => manuk(L), { pos: [p[0], p[1], p[2]], rot: [Math.sin(tg * 9) * 0.25 * peck, RY + Math.PI / 2 + 0.5, 0], scale: s });


  sc3({ id: 'hook', text: 'Cabe rawit ini bisa bikin kamu nangis. Buat burung ini? Kayak makan *kacang*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); meja(W); W.prop('cb', (L) => cabe(L), { pos: PT(0.6, 0.4, 0.74), rot: [0, RY + 0.4, 0], scale: 0.9 }); burung(W, 'br', PT(0.95, 0.5, 0.74), 1.8, lt > sc.wt('burung') ? 1 : 0, tg);kamu(W, { expr: lt > sc.wt('nangis') ? 'cry' : 'shock', anim: [{ t: 0, a: 'panic' }, { t: sc.wt('burung'), a: 'point' }], sweat: 1 }); if (lt < sc.wt('burung')) api(W, lt, PT(-0.45, 0)[0], 1.25, PT(-0.45, 0)[2]);bd(W, 'h_cr', 'CABE RAWIT 🌶️', PT(0.2, 1.4, 2.5), pop(sc, lt, 'Cabe') * out(sc, lt, 'kacang'), { ...RED, w: 1.8 }); bd(W, 'h_kc', 'BUAT BURUNG: KACANG 🥜', PT(0.2, 1.4, 2.5), pop(sc, lt, 'kacang', 0.05, 0.25, 0) * 1, { ...YEL, w: 2.4 });const c0 = PT(0.1, 0.3); hm(W, cam, lt, sc, { x: c0[0], z: c0[2], h: 1.3, size: 2.4, az: A + 12, el: 10 }, { who: [], prop: 'br', size: 1.6, az: A - 6 }, sc.wt('burung')); } });
  sc3({ id: 'sakit', text: 'Pedes itu sebenernya bukan rasa. Itu rasa *sakit*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); meja(W); W.prop('cb', (L) => cabe(L), { pos: PT(0.6, 0.4, 0.74), rot: [0, RY + 0.4, 0], scale: 0.9 }); kamu(W, { expr: lt > sc.wt('sakit') ? 'scream' : 'worried', anim: [{ t: 0, a: 'thinking' }, { t: sc.wt('sakit'), a: 'panic' }], sweat: 1 }, -0.4, 0.1);if (lt > sc.wt('sakit')) api(W, lt, PT(-0.25, 0.1)[0], 1.25, PT(-0.25, 0.1)[2], 1.4);bd(W, 's_rs', 'PEDES = RASA? ❌', PT(0.3, 1.2, 2.5), pop(sc, lt, 'rasa') * out(sc, lt, 'sakit'), { ...WHT, w: 2.0 }); bd(W, 's_sk', 'PEDES = SAKIT 🔥', PT(0.3, 1.2, 2.5), pop(sc, lt, 'sakit'), { ...RED, w: 2.0 });hd(W, cam, lt, sc, { who: 'kamu', size: 'ms', az: A + 4 }, { size: 'mcu' }); } });
  sc3({ id: 'tipu', text: 'Zat namanya kapsaisin nempel ke sensor panas di lidah kamu. Otak kamu ketipu. Dikira mulut kamu *kebakar*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); rig(W, 'ot', (L) => L.M3.otak(), PT(0.6, 0.3, 1.15), 0.55, RY, { glow: at(sc, lt, 'kebakar', 0.1, 0.3) }); kamu(W, { expr: lt > sc.wt('kebakar') ? 'scream' : 'shock', anim: [{ t: 0, a: 'startle' }, { t: sc.wt('ketipu'), a: 'dizzy' }, { t: sc.wt('kebakar'), a: 'panic' }], sweat: 1 }, -0.7, 0.1);if (lt > sc.wt('kebakar') - 0.1) { api(W, lt, PT(-0.5, 0.1)[0], 1.25, PT(-0.5, 0.1)[2], 1.6); W.fx((fx, t, hh) => { for (let i = 0; i < 60; i++) { const q = (t * 1.2 + hh(i)) % 1, p = PT(-0.7 + (hh(i * 2) - 0.5) * 1.2, 0.1); fx.put(p[0], 0.1 + q * 1.8, p[2] + 0.2, 0.12 * (1 - q) + 0.04, 1 - q, q < 0.3 ? '#ffe08a' : '#ff5a2a'); } }); }bd(W, 't_kp', 'KAPSAISIN 🧪', PT(0.2, 1.4, 2.6), pop(sc, lt, 'kapsaisin') * out(sc, lt, 'ketipu'), { ...NAVY, w: 1.8 }); bd(W, 't_sn', 'SENSOR PANAS: AKTIF 🔥', PT(0.2, 1.4, 2.6), pop(sc, lt, 'ketipu'), { ...RED, w: 2.4 });hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 6 }, { who: 'kamu', size: 'ms', az: A - 4 }, sc.wt('Otak')); } });
  sc3({ id: 'senjata', text: 'Nah, ini gilanya. Pedesnya itu senjata. Buat ngusir *tikus*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const g = W.prop('cbG', (L) => cabe(L), { pos: PT(0.3, 2.2, 1.7), rot: [0, RY, Math.PI / 2 - 0.15], scale: 3.2 * pop(sc, lt, 'senjata', 0.1, 0.35) });W.prop('hm', (L) => L.R.papan('', { w: 0.5, h: 0.12, posts: false, bg: '#3a4a2a' }), { pos: PT(0.3, 2.2, 3.4), rot: [0, RY, 0], scale: pop(sc, lt, 'senjata') });const tk = PT(-0.9 + clamp((lt - sc.wt('ngusir')) / 0.8) * -1.8, 0.8); W.prop('tk', (L) => tikus(L), { pos: tk, rot: [0, RY + (lt > sc.wt('ngusir') ? Math.PI : 0) - Math.PI / 2, 0], scale: 1.6 });bd(W, 'j_nh', 'NAH, INI GILANYA', PT(0.2, 1.0, 2.6), pop(sc, lt, 'gilanya') * out(sc, lt, 'senjata'), { ...WHT, w: 2.0 }); bd(W, 'j_sj', 'SENJATA ANTI-TIKUS 🐀❌', PT(0.2, 1.0, 2.6), pop(sc, lt, 'senjata'), { ...RED, w: 2.6 });hd(W, cam, lt, sc, { who: [], prop: 'cbG', size: 4.2, az: A + 8 }, { az: A - 6, size: 3.8 }); } });
  sc3({ id: 'tikus', text: 'Tikus ngunyah bijinya sampai hancur. Bijinya nggak bisa *tumbuh*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); W.prop('cb', (L) => cabe(L), { pos: PT(0.2, 0.3, 0.02), rot: [0, RY + 0.3, 0], scale: 1.3 }); W.prop('tk', (L) => tikus(L), { pos: PT(-0.5, 0.3, 0.02 + Math.abs(Math.sin(tg * 10)) * 0.03), rot: [0, RY - 0.2, 0], scale: 1.2 });W.fx((fx, t, hh) => { if (lt < sc.wt('ngunyah')) return; for (let i = 0; i < 40; i++) { const q = (t * 1.5 + hh(i)) % 1, p = PT(-0.05 + (hh(i * 3) - 0.5) * 0.6, 0.3); fx.put(p[0], 0.05 + Math.sin(q * 3.1) * 0.35, p[2] + 0.1, 0.035, 1 - q, '#f2e8b0'); } });bd(W, 'k_hc', 'BIJI: HANCUR 💥', PT(0.1, 1.2, 1.9), pop(sc, lt, 'hancur') * out(sc, lt, 'tumbuh'), { ...WHT, w: 1.8 }); bd(W, 'k_tb', 'NGGAK BISA TUMBUH ❌🌱', PT(0.1, 1.2, 1.9), pop(sc, lt, 'tumbuh'), { ...RED, w: 2.4 });hd(W, cam, lt, sc, { who: [], prop: 'tk', size: 2.2, az: A + 6, el: 20 }, { az: A - 6, size: 2.0 }); } });
  sc3({ id: 'burung', text: 'Burung? Nggak kegangu pedesnya. Bijinya ditelen utuh, keluar lagi, terus ketanem di tempat *baru*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); W.prop('cb', (L) => cabe(L), { pos: PT(0.0, 0.3, 0.02), rot: [0, RY + 0.3, 0], scale: at(sc, lt, 'ditelen', 0.1, 0.3) > 0.5 ? 0.001 : 1.3 }); const fl = at(sc, lt, 'keluar', 0.0, 1.0);burung(W, 'br', PT(0.5 + fl * 0.8, 0.4, 0.02 + fl * 1.0), 2.2, lt < sc.wt('ditelen') ? 1 : 0, tg);const gr = at(sc, lt, 'ketanem', 0.1, 0.8); W.prop('tn', (L) => L.P.pohon(0.4, 7, '#4a9a3a'), { pos: PT(0.9, 1.4, 0.02), scale: gr * 0.9 + 0.001 });bd(W, 'b_ok', 'PEDES? GAK KERASA 😎', PT(-0.3, 1.0, 2.2), pop(sc, lt, 'Burung') * out(sc, lt, 'utuh'), { ...YEL, w: 2.3 }); bd(W, 'b_ut', 'DITELEN UTUH → TUMBUH 🌱', PT(-0.3, 1.0, 2.2), pop(sc, lt, 'utuh'), { ...GRN, w: 2.6 });hm(W, cam, lt, sc, { who: [], prop: 'br', size: 2.6, az: A + 4 }, { who: [], prop: 'tn', size: 3.6, az: A - 8 }, sc.wt('keluar')); } });
  sc3({ id: 'akhir', text: 'Jadi cabe milih kurirnya sendiri. Kamu nggak kepilih. Makanya kamu nangis. Burungnya? Masih makan *kacang*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); meja(W); W.prop('cb', (L) => cabe(L), { pos: PT(0.6, 0.4, 0.74), rot: [0, RY + 0.4, 0], scale: 0.9 }); burung(W, 'br', PT(0.95, 0.5, 0.74), 1.8, 1, tg);kamu(W, { expr: lt > sc.wt('nangis') ? 'cry' : 'frown', anim: [{ t: 0, a: 'armsCrossed' }, { t: sc.wt('kepilih'), a: 'slump' }, { t: sc.wt('nangis'), a: 'cry' }], sweat: 0.8 });bd(W, 'a_kr', 'KURIR RESMI CABE: 🐦', PT(0.2, 1.4, 2.5), pop(sc, lt, 'kurirnya') * out(sc, lt, 'kepilih'), { ...NAVY, w: 2.4 }); bd(W, 'a_kp', 'KAMU: NGGAK KEPILIH 😭', PT(0.2, 1.4, 2.5), pop(sc, lt, 'kepilih') * out(sc, lt, 'kacang'), { ...WHT, w: 2.4 }); bd(W, 'a_kc', 'BURUNG: MAKAN KACANG 🥜', PT(0.2, 1.4, 2.5), pop(sc, lt, 'kacang'), { ...YEL, w: 2.5 });hm(W, cam, lt, sc, { who: 'kamu', prop: 'cb', size: 'fs', az: A + 8 }, { who: [], prop: 'br', size: 1.6, az: A - 6 }, sc.wt('Burungnya')); } });

  S.sfx = [{ scene: 'hook', word: 'nangis', type: 'boing', gain: 0.4 }, { scene: 'hook', word: 'kacang', type: 'pop', gain: 0.5 }, { scene: 'sakit', word: 'sakit', type: 'scratch', gain: 0.45 },
    { scene: 'tipu', word: 'kebakar', type: 'boom', gain: 0.35 }, { scene: 'senjata', word: 'senjata', type: 'clang', gain: 0.45 }, { scene: 'tikus', word: 'hancur', type: 'pops', gain: 0.45 },
    { scene: 'burung', word: 'utuh', type: 'chime', gain: 0.45 }, { scene: 'akhir', word: 'kacang', type: 'pop', gain: 0.5 }];
  S.music.mood = { hook: 'light', sakit: 'light', tipu: 'tense', senjata: 'tense', tikus: 'calm', burung: 'light', akhir: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
