/* =========================================================================
 * stories/sanering-id.js — "Tidur Punya Seribu, Bangun Tinggal Seratus" (3D, format v3: 35–50 s) · set jakarta
 * Facts: Perppu No. 2/1959 (effective 25 Aug 1959, 06:00 Java time) cut the value of the Rp500 and Rp1,000 notes to
 * Rp50 and Rp100 (holders lost 90 %). Perppu No. 3/1959 froze 90 % of the part of bank deposits above Rp25,000 (VO:
 * "sebagian besar lebihnya"), converted into long-term state bonds (reported as 40 years at 3 %). Aim: absorb the money
 * supply that ballooned in 1957–58 and curb inflation (Finance Minister: Djuanda). Sources: BPK (Perppu 2 & 3/1959 texts),
 * detik.com, Fortune IDN, The Press (Christchurch) 27 Aug 1959.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'sanering-id', lang: 'id', title: 'Tidur Punya Seribu, Bangun Tinggal Seratus',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['sanering-id'],
    world3d: { set: 'jakarta', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0, fadeOut: 0, vignette: 0.12, pacing: { voOffset: 0.05, cutLead: 0.08, endTail: 0.3 }, light: null,
    hookCard: {"text": "TIDUR PUNYA SERIBU\nBANGUN *TINGGAL?*", "tag": "KISAH NYATA"},
    post: { tags: ['#sanering', '#rupiah', '#sejarahindonesia', '#keuangan'], line: '25 Agustus 1959: uang Rp500 & Rp1.000 nilainya dipotong jadi Rp50 & Rp100, simpanan di atas Rp25.000 sebagian besar dibekukan (Perppu 2 & 3/1959).' },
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

  const LK = { KAMU: { robe: '#f2ecd8', outfit: 'shirt', hat: 'peci', bottom: '#4a3a2a', mustache: true }, KAKEK: { robe: '#f2ecd8', outfit: 'shirt', hair: 'side', hairColor: '#e8e8e8', beard: true, beardColor: '#e8e8e8', bottom: '#4a3a2a' },
    NENEK: { robe: '#a05a7a', outfit: 'dress', hair: 'bun', hairColor: '#e8e8e8', glasses: true }, COPET: { robe: '#1a1a20', outfit: 'tee', hair: 'mop', hairColor: '#1a1414', bottom: '#2a2a30' } };
  const e50 = (W, lt, tg, ps = []) => { W.era('1950'); W.preset('kota50', lt, tg, {}); for (const [n, op] of ps) W.preset(n, lt, tg, op || {}); rame(W, { sun: 4.2 }); };
  const HX = -8.4, HZ = 23.6, HA = 116, PH = mkPT(HX, HZ, HA), RH = RYA(HA);
  const bh = (W, key, text, r, d, y, s, o = {}) => board(W, key, text, PH(r, d, y), s, { ...o, ry: RH });
  const kamu = (W, o, r = 0, d = 0, who = LK.KAMU) => { const p = PH(r, d); W.actor('kamu', who, p[0], p[2], o, { h: 1.6, dir: FC(HA, 0.2) }); };
  const BKX = 10, BKZ = 66;


  sc3({ id: 'hook', text: 'Kamu tidur megang uang seribu. Bangun-bangun, nilainya tinggal *seratus*.',
    world(W, lt, tg, sc, cam) { e50(W, lt, tg); const bg = lt > sc.wt('Bangun') - 0.1; kamu(W, { expr: lt > sc.wt('seratus') ? 'scream' : bg ? 'shock' : 'sleepy', anim: bg ? 'startle' : 'breathHeavy', hold: 'note', noteVal: lt > sc.wt('seratus') - 0.1 ? '100' : '1000', armR: 1.3 });bh(W, 'h_1k', 'Rp 1.000', 0.2, 0.6, 2.35, pop(sc, lt, 'seribu') * out(sc, lt, 'seratus'), { bg: '#5a8a4a', fg: '#f4f0dc', font: 'bold 80px Georgia, serif', w: 1.7, h: 0.6 }); bh(W, 'h_100', 'Rp 100 😱', 0.2, 0.6, 2.35, pop(sc, lt, 'seratus'), { ...RED, w: 1.7, h: 0.6 });W.focus(HX, HZ, 14); hd(W, cam, lt, sc, { who: 'kamu', size: 'fs', az: HA + 6 }, { size: 'ms' }); } });
  sc3({ id: 'bukan', text: 'Nggak dicopet. Nggak dirampok. Ini kebijakan *negara*.',
    world(W, lt, tg, sc, cam) { e50(W, lt, tg); kamu(W, { expr: lt > sc.wt('negara') ? 'shock' : 'frown', anim: [{ t: 0, a: 'lookAround' }, { t: sc.wt('negara'), a: 'facepalm' }], hold: 'note', noteVal: '100', armR: 1.2 });const c = PH(1.4, 1.2); W.actor('cp', LK.COPET, c[0], c[2], { expr: 'smug', anim: lt > sc.wt('dirampok') ? 'shrug' : 'sneak' }, { h: 1.55, dir: FC(HA, -1) });bh(W, 'b_cp', 'DICOPET? ❌', -0.5, 0.8, 2.6, pop(sc, lt, 'dicopet'), { ...WHT, w: 1.5 }); bh(W, 'b_rp', 'DIRAMPOK? ❌', 0.9, 0.8, 2.6, pop(sc, lt, 'dirampok'), { ...WHT, w: 1.6 }); bh(W, 'b_ng', 'KEBIJAKAN NEGARA 🏛️', 0.2, 0.8, 3.15, pop(sc, lt, 'negara'), { ...NAVY, w: 2.4 });W.focus(HX, HZ, 14); hm(W, cam, lt, sc, { who: ['kamu', 'cp'], size: 'fs', az: HA + 6 }, { who: 'kamu', size: 'ms', az: HA }, sc.wt('negara')); } });
  sc3({ id: 'tanggal', text: 'Dua puluh lima Agustus, sembilan belas lima puluh sembilan. Jam enam pagi, aturannya *berlaku*.',
    world(W, lt, tg, sc, cam) { e50(W, lt, tg, [['radio', { say: lt > sc.wt('berlaku') - 0.2 ? 'Hah?! Pagi ini?' : undefined }]]); board(W, 't_dt', '25 AGUSTUS 1959', [-8.2, 2.8, 5.6], pop(sc, lt, 'Agustus'), { ...NAVY, w: 2.2, ry: Math.PI / 2 + 0.6 }); board(W, 't_jm', 'JAM 06.00 ⏰', [-8.2, 2.25, 5.6], pop(sc, lt, 'enam'), { ...YEL, w: 1.6, ry: Math.PI / 2 + 0.6 });W.focus(-8, 6, 18); W.cam(cam, [k(0, [-4.5, 1.95, 4.0], [-8.4, 1.35, 6.6], 48), k(sc.dur, [-4.9, 1.85, 4.4], [-8.4, 1.35, 6.6], 42)], lt); } });
  sc3({ id: 'uang', text: 'Uang lima ratus, jadi lima puluh. Uang seribu, jadi seratus. Sembilan puluh persen nilainya, ilang dalam *semalem*.',
    world(W, lt, tg, sc, cam) { e50(W, lt, tg, [['antre', { qIdx: 2, qSay: lt > sc.wt('semalem') - 0.2 ? 'Ilang 90%?!' : undefined, qExpr: 'shock' }]]); const by = (w) => pop(sc, lt, w);board(W, 'u_5', 'Rp 500 → Rp 50', [BKX - 0.2, 3.3, 60.6], by('lima') * out(sc, lt, 'seribu'), { ...WHT, w: 2.2, ry: -Math.PI / 2 + 0.5 }); board(W, 'u_1', 'Rp 1.000 → Rp 100', [BKX - 0.2, 3.3, 60.6], by('seribu') * out(sc, lt, 'Sembilan'), { ...WHT, w: 2.4, ry: -Math.PI / 2 + 0.5 }); board(W, 'u_9', '−90% DALAM SEMALEM', [BKX - 0.2, 3.3, 60.6], by('Sembilan'), { ...RED, w: 2.5, ry: -Math.PI / 2 + 0.5 });W.focus(10, 62, 28); W.cam(cam, [k(0, [4.0, 2.6, 55.5], [9.5, 2.3, 62], 52), k(sc.dur, [4.4, 2.4, 57.0], [9.5, 2.2, 62], 46)], lt); } });
  sc3({ id: 'kenapa', text: 'Kenapa? Uang yang beredar kebanyakan. Harga-harga naik terus. Pemerintah mau nyedot uangnya *balik*.',
    world(W, lt, tg, sc, cam) { e50(W, lt, tg, [['pasar50', { sSay: lt > sc.wt('naik') - 0.1 ? 'Naik lagi, Bu!' : undefined, sExpr: 'talk', bExpr: lt > sc.wt('naik') ? 'shock' : 'worried', bSay: lt > sc.wt('balik') - 0.1 ? 'Disedot?!' : undefined }]]);board(W, 'k_ub', 'UANG BEREDAR: KEBANYAKAN 💸', [-11.6, 2.9, 71.6], pop(sc, lt, 'beredar') * out(sc, lt, 'naik'), { ...WHT, w: 2.8, ry: Math.PI / 2 + 0.55, font: 'bold 48px Arial' }); board(W, 'k_hg', 'HARGA ⬆️⬆️⬆️', [-11.6, 2.9, 71.6], pop(sc, lt, 'naik') * out(sc, lt, 'nyedot'), { ...RED, w: 1.9, ry: Math.PI / 2 + 0.55 }); board(W, 'k_sd', 'DISEDOT BALIK 🌀', [-11.6, 2.9, 71.6], pop(sc, lt, 'nyedot'), { ...NAVY, w: 2.1, ry: Math.PI / 2 + 0.55 });W.focus(-12, 72, 18); W.cam(cam, [k(0, [-8.0, 1.75, 69.6], [-11.4, 1.65, 72.1], 46), k(sc.dur, [-8.4, 1.7, 70.1], [-11.4, 1.6, 72.1], 42)], lt); } });
  sc3({ id: 'bank', text: 'Tapi tunggu. Yang nabung di bank juga kena. Simpanan di atas dua puluh lima ribu, sebagian besar lebihnya *dibekuin*.',
    world(W, lt, tg, sc, cam) { e50(W, lt, tg, [['antre', { qIdx: 4, qSay: lt > sc.wt('dibekuin') - 0.1 ? 'Dibekuin?!' : undefined, qExpr: lt > sc.wt('dibekuin') ? 'shock' : 'worried' }]]);board(W, 'n_tw', 'TAPI TUNGGU ✋', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'Tapi') * out(sc, lt, 'nabung'), { ...WHT, w: 1.8, ry: -Math.PI / 2 + 0.5 }); board(W, 'n_25', 'SIMPANAN > Rp 25.000', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'Simpanan') * out(sc, lt, 'dibekuin'), { ...NAVY, w: 2.6, ry: -Math.PI / 2 + 0.5 }); board(W, 'n_bk', 'DIBEKUIN 🧊', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'dibekuin'), { bg: '#bfe6ff', fg: '#1a3a5a', font: 'bold 60px Arial', w: 1.8, ry: -Math.PI / 2 + 0.5 });if (lt > sc.wt('dibekuin')) W.fx((fx, t, hh) => { for (let i = 0; i < 80; i++) { const q = (t * 0.3 + hh(i)) % 1; fx.put(BKX - 1.5 + (hh(i * 3) - 0.5) * 3, 4 - q * 3.5, 62 + (hh(i * 5) - 0.5) * 6, 0.05, 0.9, '#e8f6ff'); } });W.focus(10, 62, 28); W.cam(cam, [k(0, [4.0, 2.6, 55.5], [10, 2.6, 66], 52), k(sc.dur, [4.0, 2.4, 57.5], [10, 2.5, 66], 48)], lt); } });
  sc3({ id: 'utang', text: 'Diganti surat utang negara. Jangka waktunya? Empat puluh *tahun*.',
    world(W, lt, tg, sc, cam) { e50(W, lt, tg, [['antre', { qIdx: 4, qSay: lt > sc.wt('Empat') - 0.1 ? '40 tahun?!' : undefined, qExpr: 'shock' }]]);board(W, 'g_su', 'SURAT UTANG NEGARA 📜', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'surat') * out(sc, lt, 'Empat'), { ...WHT, w: 2.6, ry: -Math.PI / 2 + 0.5 }); board(W, 'g_40', 'CAIR: 40 TAHUN LAGI ⏳', [BKX - 0.2, 3.3, 60.6], pop(sc, lt, 'Empat'), { ...RED, w: 2.6, ry: -Math.PI / 2 + 0.5 });W.focus(10, 62, 28); W.cam(cam, [k(0, [5.0, 2.0, 57.0], [8.6, 1.9, 61.0], 46), k(sc.dur, [5.3, 1.95, 57.6], [8.6, 1.9, 61.0], 40)], lt); } });
  sc3({ id: 'motor', text: 'Bayangin. Kamu nabung buat beli motor. Duitnya baru balik pas kamu udah *pensiun*.',
    world(W, lt, tg, sc, cam) { e50(W, lt, tg); const old = lt > sc.wt('pensiun') - 0.15; kamu(W, { expr: old ? 'shock' : 'smile', anim: old ? 'slump' : [{ t: 0, a: 'proud' }, { t: sc.wt('motor'), a: 'thumbsUp' }], hold: 'note', noteVal: old ? '100' : '1000', armR: 1.2 }, -0.3, 0, old ? LK.KAKEK : LK.KAMU);W.prop('mt', (L) => L.P.motor('#2a2a30'), { pos: PH(0.9, 0.5, 0.02), rot: [0, RH + Math.PI / 2, 0] }); if (old) puff(W, PH(-0.3, 0)[0], 0.8, PH(-0.3, 0)[2], sc.wt('pensiun') - 0.15, lt, '#f2f0e8', 50, 0.7);bh(W, 'm_nb', 'NABUNG BUAT MOTOR 🏍️', 0.3, 0.8, 2.7, pop(sc, lt, 'nabung') * out(sc, lt, 'pensiun'), { ...YEL, w: 2.4 }); bh(W, 'm_ps', 'CAIR PAS PENSIUN 👴', 0.3, 0.8, 2.7, pop(sc, lt, 'pensiun'), { ...WHT, w: 2.3 });W.focus(HX, HZ, 14); hm(W, cam, lt, sc, { who: 'kamu', prop: 'mt', size: 'fs', az: HA + 4 }, { who: 'kamu', size: 'ms', az: HA - 4 }, sc.wt('pensiun')); } });
  sc3({ id: 'akhir', text: 'Jadi kalau nenek kamu lebih percaya emas daripada bank, itu bukan kuno. Itu trauma. Dari orang yang pernah tidur megang uang *seribu*.',
    world(W, lt, tg, sc, cam) { e50(W, lt, tg); const p = PH(0, 0); W.actor('nenek', LK.NENEK, p[0], p[2], { expr: lt > sc.wt('trauma') ? 'frown' : 'smug', anim: lt > sc.wt('trauma') ? 'armsCrossed' : 'explain', hold: lt > sc.wt('seribu') - 0.2 ? 'note' : undefined, noteVal: '1000', armR: 1.2 }, { h: 1.45, dir: FC(HA, 0.2) });W.prop('em', (L) => L.MG.emas(5), { pos: PH(0.75, 0.1, 0.55), scale: 1.4 }); W.prop('mj', (L) => L.L5.meja(0.7, 0.5), { pos: PH(0.75, 0.1, 0.02) });bh(W, 'a_em', 'EMAS > BANK 🪙', 0.3, 0.8, 2.6, pop(sc, lt, 'emas') * out(sc, lt, 'trauma'), { ...YEL, w: 1.9 }); bh(W, 'a_tr', 'BUKAN KUNO. TRAUMA.', 0.3, 0.8, 2.6, pop(sc, lt, 'trauma'), { ...NAVY, w: 2.4 });W.focus(HX, HZ, 14); hm(W, cam, lt, sc, { who: 'nenek', prop: 'em', size: 'fs', az: HA + 6 }, { who: 'nenek', size: 'fs', az: HA - 2 }, sc.wt('trauma')); } });

  S.sfx = [{ scene: 'hook', word: 'Bangun', type: 'boing', gain: 0.4 }, { scene: 'hook', word: 'seratus', type: 'scratch', gain: 0.5 }, { scene: 'bukan', word: 'negara', type: 'gong', gain: 0.45 },
    { scene: 'tanggal', word: 'enam', type: 'tick', gain: 0.5 }, { scene: 'uang', word: 'lima', type: 'pop', gain: 0.45 }, { scene: 'uang', word: 'seribu', type: 'pop', gain: 0.45 }, { scene: 'uang', word: 'semalem', type: 'slideDown', gain: 0.5 },
    { scene: 'kenapa', word: 'naik', type: 'boing', gain: 0.4 }, { scene: 'bank', word: 'dibekuin', type: 'chime', gain: 0.45 }, { scene: 'utang', word: 'tahun', type: 'clang', gain: 0.45 },
    { scene: 'motor', word: 'pensiun', type: 'boing', gain: 0.45 }, { scene: 'akhir', word: 'trauma', type: 'gong', gain: 0.4 }];
  S.music.mood = { hook: 'tense', bukan: 'tense', tanggal: 'tense', uang: 'tense', kenapa: 'calm', bank: 'tense', utang: 'light', motor: 'light', akhir: 'calm' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
