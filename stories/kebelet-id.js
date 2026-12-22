/* =========================================================================
 * stories/kebelet-id.js — "Kebelet Pas Nyampe Pintu Rumah" (3D, format v3: 35–50 s) · set gang
 * Facts: "latchkey urgency" / "key-in-the-door syndrome": a sudden urge to urinate on arriving home, linked to overactive
 * bladder. Thought to be a conditioned (Pavlovian) response: years of going to the toilet right after getting home pair the
 * door/home with voiding. Other triggers: running water, getting into a car, seeing a toilet. Small studies (Clarkson et al.,
 * Univ. of Pittsburgh) tested brain-retraining/mindfulness approaches with early reductions in urgency.
 * Sources: Cleveland Clinic; Univ. of Pittsburgh (Clarkson 2019/2023); Neurourology & Urodynamics.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'kebelet-id', lang: 'id', title: 'Kebelet Pas Nyampe Pintu Rumah',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['kebelet-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0, fadeOut: 0, vignette: 0.12, pacing: { voOffset: 0.05, cutLead: 0.08, endTail: 0.3 }, light: null,
    hookCard: {"text": "KENAPA KEBELETNYA\nPAS DI *DEPAN PINTU?*", "tag": "SAINS"},
    post: { tags: ['#kebelet', '#sains', '#otak', '#pavlov'], line: 'Namanya latchkey urgency: otak udah dilatih bertahun-tahun kalau pintu rumah = toilet.' },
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

  const LK = { KAMU: { robe: '#e8a02a', outfit: 'tee', hair: 'spiky', hairColor: '#1a1414', bottom: '#2a3a5a' }, DOK: { robe: '#f4f4f0', outfit: 'shirt', hair: 'side', hairColor: '#2a2a2a', bottom: '#3a3a44', glasses: true } };
  const SKIPK = ['kd0', 'kd1', 'kd2', 'kd3', 'kd4', 'wk0', 'wk1', 'wk2', 'wk3', 'wk4', 'wk5', 'wk6', 'wk7', 'wk8', 'wk9'];
  const X = 0.2, Z = -11, A = 0, PT = mkPT(X, Z, A), RY = RYA(A);
  const gang = (W, lt, tg) => { W.buckets(false); W.preset('warga', lt, tg, { skip: SKIPK }); rame(W); };
  const bd = (W, key, text, p, s, o = {}) => board(W, key, text, p, s, { ...o, ry: RY });
  const kamu = (W, o, r = -0.5, d = 0, turn = 0.4) => { const p = PT(r, d); W.actor('kamu', LK.KAMU, p[0], p[2], o, { h: 1.55, dir: FC(A, turn) }); };
  const door = (W, k = 0, o = {}) => rig(W, 'pt', (L) => L.M4.pintuRumah(), PT(0.85, 1.1, 0), 0.85, RY - 0.3, { k, look: -0.6, smile: 0.4, ...o });
  const sweat = (W, lt, s = 1) => ({ sweat: s });


  sc3({ id: 'hook', text: 'Kamu tahan pipis sepanjang jalan. Aman. Begitu kunci nyolok ke pintu rumah? *Darurat*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const dr = lt > sc.wt('Darurat') - 0.1; door(W, at(sc, lt, 'nyolok', 0, 0.3), dr ? { smile: 1, brow: 0.6, look: -0.8 } : { eyes: lt < sc.wt('kunci') ? 0.7 : 0 }); W.ramai('rame');kamu(W, { expr: dr ? 'shock' : lt > sc.wt('Aman') ? 'smug' : 'determined', sweat: dr ? 1 : 0, anim: [{ t: 0, a: 'hurry' }, { t: sc.wt('Aman'), a: 'thumbsUp' }, { t: sc.wt('kunci'), a: 'idle' }, { t: sc.wt('Darurat') - 0.1, a: 'panic' }] }, -0.15, 0.5, 0.6);bd(W, 'h_dr', 'DARURAT 🚨🚽', PT(-0.1, 0.7, 2.25), pop(sc, lt, 'Darurat'), { ...RED, w: 1.9 });hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 14 }, { who: 'kamu', size: 'fs', az: A + 4, lead: 0.6 }, sc.wt('kunci')); } });
  sc3({ id: 'nama', text: 'Itu bukan perasaan kamu doang. Dokter sampai ngasih nama: latchkey *urgency*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); door(W, 1); kamu(W, { expr: 'worried', sweat: 0.6, anim: 'nervous' }, -0.7, 0.3, 0.8); const p = PT(0.3, 0.6); W.actor('dok', LK.DOK, p[0], p[2], { expr: 'calm', hold: 'paper', anim: [{ t: 0, a: 'explain' }, { t: sc.wt('latchkey'), a: 'present' }] }, { h: 1.62, dir: FC(A, -0.6) });bd(W, 'n_lk', 'LATCHKEY URGENCY 🔑', PT(0, 0.9, 2.7), pop(sc, lt, 'latchkey'), { ...NAVY, w: 2.4 }); bd(W, 'n_bk', 'BUKAN PERASAAN KAMU DOANG', PT(0, 0.9, 3.25), pop(sc, lt, 'perasaan') * out(sc, lt, 'latchkey'), { ...WHT, w: 2.6, font: 'bold 44px Arial' });hd(W, cam, lt, sc, { who: ['kamu', 'dok'], size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'pavlov', text: 'Inget anjing Pavlov? Denger bel, ngiler. Kamu? Liat pintu, *kebelet*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const kb = W.prop('kb', (L) => L.H.kambing('#f2ebe0'), { pos: PT(-0.5, 0.4, 0), rot: [0, RY + 0.5, 0], scale: 1.3 }); kb.userData.tick && kb.userData.tick(tg);bd(W, 'p_ag', 'ANJING PAVLOV*', PT(-0.5, 0.5, 1.75), pop(sc, lt, 'Pavlov'), { ...YEL, w: 1.6 }); bd(W, 'p_ag2', '*anggep aja', PT(-0.5, 0.5, 1.4), pop(sc, lt, 'Pavlov', 0.4), { ...WHT, w: 1.0, font: 'bold 40px Arial' });bd(W, 'p_bl', '🔔 → 🤤', PT(-0.4, 0.7, 2.3), pop(sc, lt, 'bel'), { ...WHT, w: 1.3 }); door(W, 1); kamu(W, { expr: lt > sc.wt('kebelet') ? 'shock' : 'smug', sweat: lt > sc.wt('kebelet') ? 1 : 0, anim: [{ t: 0, a: 'point' }, { t: sc.wt('Kamu'), a: 'idle' }, { t: sc.wt('kebelet'), a: 'jogPlace' }] }, 0.4, 0.2, -0.3);bd(W, 'p_pt', '🚪 → 😰🚽', PT(0.6, 0.6, 2.4), pop(sc, lt, 'pintu'), { ...RED, w: 1.5 });hm(W, cam, lt, sc, { prop: 'kb', size: 3.6, az: A + 24 }, { who: 'kamu', prop: 'pt', size: 'fs', az: A - 2 }, sc.wt('Kamu')); } });
  sc3({ id: 'latih', text: 'Bertahun-tahun, tiap pulang, kamu langsung ke kamar mandi. Otak kamu nyatet: pintu rumah sama dengan *toilet*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); door(W, 1); rig(W, 'kl', (L) => L.MG.kloset(), PT(-0.8, 0.0, 0), 0.9, RY + 0.4);const n = Math.min(4, Math.floor((lt / Math.max(0.1, sc.wt('Otak'))) * 4)); kamu(W, { expr: 'smile', anim: [{ t: 0, a: 'hurry' }, { t: sc.wt('Otak'), a: 'thinking' }] }, 0.1, 0.4, -0.4);for (let i = 0; i < 4; i++) bd(W, 'l_d' + i, 'HARI KE-' + [1, 100, 1000, 3000][i], PT(-1.2 + i * 0.8, 1.2, 2.75 - (i % 2) * 0.5), i < n && lt < sc.wt('Otak') ? 1 : 0, { ...WHT, w: 1.0, font: 'bold 40px Arial' });bd(W, 'l_eq', '🚪 = 🚽', PT(0, 0.9, 2.7), pop(sc, lt, 'toilet'), { ...YEL, w: 1.5 });hd(W, cam, lt, sc, { who: 'kamu', prop: 'kl', size: 'fs', az: A + 6 }, { az: A - 2 }); } });
  sc3({ id: 'sinyal', text: 'Jadi pas kunci nyolok, otak kirim sinyal duluan. Kandung kemih kamu dikasih tau: udah boleh *lepas*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); door(W, 1); kamu(W, { expr: lt > sc.wt('lepas') ? 'shock' : 'worried', sweat: 1, anim: [{ t: 0, a: 'nervous' }, { t: sc.wt('lepas'), a: 'panic' }] }, -0.3, 0.2, 0.5);const o = PT(0.3, 0.3, 1.3); rig(W, 'ot', (L) => L.M3.otak(), o, 0.4 * pop(sc, lt, 'otak'), RY, { glow: Math.sin(tg * 14) > 0 ? 1 : 0.3 });if (lt > sc.wt('sinyal')) W.fx((fx, t, hh) => { for (let i = 0; i < 30; i++) { const q = (t * 1.5 + hh(i)) % 1; fx.put(o[0] + (hh(i * 3) - 0.5) * 0.15, o[1] - q * 1.4, o[2] + 0.2, 0.06, 1 - q, '#7ad8ff'); } });bd(W, 's_lp', 'NOTIF: BOLEH LEPAS ⚠️', PT(0.2, 0.8, 2.45), pop(sc, lt, 'lepas'), { ...RED, w: 2.2 }); bd(W, 's_kk', 'KANDUNG KEMIH 💧', PT(0.2, 0.8, 2.45), pop(sc, lt, 'Kandung') * out(sc, lt, 'lepas'), { ...WHT, w: 1.8 });hd(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 6 }, { size: 'fs', az: A - 4 }); } });
  sc3({ id: 'pemicu', text: 'Pemicunya bisa macem-macem. Suara air ngalir. Masuk mobil. Ngelewatin *toilet*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const m = W.prop('mt', (L) => L.P.motor(), { pos: PT(0.9, 0.5, 0), rot: [0, RY - 1.2, 0] }); rig(W, 'kl', (L) => L.MG.kloset(), PT(-0.9, 0.6, 0), 0.9, RY + 0.4);kamu(W, { expr: 'shock', sweat: 1, anim: [{ t: 0, a: 'shrug' }, { t: sc.wt('air'), a: 'startle' }, { t: sc.wt('mobil'), a: 'nervous' }, { t: sc.wt('toilet') - 0.2, a: 'panic' }] }, 0, 0, 0);if (lt > sc.wt('air')) W.fx((fx, t, hh) => { const p = PT(-0.6, 0.2, 1.4); for (let i = 0; i < 40; i++) { const q = (t * 2 + hh(i)) % 1; fx.put(p[0] + (hh(i * 5) - 0.5) * 0.08, p[1] - q * 1.3, p[2], 0.04, 0.9, '#8ad0ff'); } });bd(W, 'e_ai', '💧 AIR NGALIR', PT(-0.8, 0.9, 2.9), pop(sc, lt, 'air'), { ...WHT, w: 1.5 }); bd(W, 'e_mb', '🚗 MASUK MOBIL', PT(0.8, 0.9, 2.9), pop(sc, lt, 'mobil'), { ...WHT, w: 1.6 }); bd(W, 'e_tl', '🚽 LEWAT TOILET', PT(0, 0.9, 3.45), pop(sc, lt, 'toilet'), { ...RED, w: 1.7 });hm(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 6 }, { who: 'kamu', size: 'ws', az: A - 4 }, sc.wt('mobil')); } });
  sc3({ id: 'latihan', text: 'Peneliti nyoba ngelatih ulang otaknya pakai mindfulness. Hasil awalnya, kebeletnya *berkurang*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); door(W, 1); kamu(W, { expr: lt > sc.wt('berkurang') ? 'smile' : 'calm', eyes: lt < sc.wt('berkurang') ? 'closed' : undefined, sit: true, anim: 'sitFloor' }, -0.2, 0.2, 0.3); const p = PT(0.6, 0.7); W.actor('dok', LK.DOK, p[0], p[2], { expr: 'smile', hold: 'paper', anim: 'write' }, { h: 1.62, dir: FC(A, -0.8) });bd(W, 't_mf', 'MINDFULNESS 🧘', PT(-0.2, 0.7, 2.2), pop(sc, lt, 'mindfulness'), { ...GRN, w: 1.8 }); bd(W, 't_kb', 'KEBELET ↓📉', PT(0.5, 0.9, 2.8), pop(sc, lt, 'berkurang'), { ...YEL, w: 1.6 });hd(W, cam, lt, sc, { who: ['kamu', 'dok'], size: 'fs', az: A + 6 }, { az: A - 4 }); } });
  sc3({ id: 'akhir', text: 'Jadi yang bikin kamu kebelet bukan air minumnya. Tapi pintu rumah kamu sendiri. Dan sekarang, kerasa nggak? Pintunya *manggil*.',
    world(W, lt, tg, sc, cam) { gang(W, lt, tg); const pull = lt > sc.wt('manggil'); door(W, 1, pull ? { smile: 1, brow: 0.7, look: -0.9, open: 0.35 + Math.sin(tg * 5) * 0.08 } : { look: -0.6, smile: 0.5 }); kamu(W, { expr: pull ? 'shock' : lt > sc.wt('pintu') ? 'worried' : 'smug', sweat: pull ? 1 : 0, anim: [{ t: 0, a: 'drink' }, { t: sc.wt('pintu'), a: 'startle' }, { t: sc.wt('kerasa'), a: 'nervous' }, { t: sc.wt('manggil') - 0.1, a: 'panic' }] }, -0.15, 0.6, 0.6);bd(W, 'a_ai', 'BUKAN SALAH AIR 🥤', PT(0.2, 0.7, 2.3), pop(sc, lt, 'air') * out(sc, lt, 'pintu'), { ...WHT, w: 1.9 }); bd(W, 'a_pt', 'PINTU: “SINI…” 🚪', PT(0.2, 0.7, 2.3), pop(sc, lt, 'manggil'), { ...RED, w: 1.9 });hd(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: A + 8, lead: 0.6 }, { az: A + 2 }); } });

  S.sfx = [{ scene: 'hook', word: 'nyolok', type: 'click', gain: 0.5 }, { scene: 'hook', word: 'Darurat', type: 'boing', gain: 0.45 }, { scene: 'nama', word: 'latchkey', type: 'pop', gain: 0.45 },
    { scene: 'pavlov', word: 'bel', type: 'chime', gain: 0.5 }, { scene: 'pavlov', word: 'kebelet', type: 'boing', gain: 0.45 }, { scene: 'latih', word: 'toilet', type: 'pop', gain: 0.45 },
    { scene: 'sinyal', word: 'lepas', type: 'whoosh', gain: 0.45 }, { scene: 'pemicu', word: 'toilet', type: 'boing', gain: 0.4 }, { scene: 'latihan', word: 'berkurang', type: 'chime', gain: 0.45 }, { scene: 'akhir', word: 'manggil', type: 'boom', gain: 0.35 }];
  S.music.mood = { hook: 'light', nama: 'calm', pavlov: 'light', latih: 'light', sinyal: 'tense', pemicu: 'light', latihan: 'calm', akhir: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
