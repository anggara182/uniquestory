/* =========================================================================
 * stories/dbd2-id.js — seri "KAMU YANG MILIH: Kamu vs Nyamuk", Episode 2 "Kamu Milih Salah" (3D, ~90 s) · set gang
 * Story premise: Ep1's vote ended A (ibuprofen) 54 % vs B (paracetamol + fluids) 46 % — the majority chose wrong; NYAWA 100 → 75 %.
 * Facts (WHO dengue fact sheet & clinical guidance; CDC dengue "treatment"; MSD/Merck manual):
 *  - suspected dengue: use paracetamol (acetaminophen) for fever/pain and drink plenty of fluids (water, ORS/oralit, juice, soup);
 *    avoid NSAIDs such as ibuprofen and aspirin: they impair platelet function and raise bleeding risk; they can also irritate the stomach.
 *  - dengue can lower the platelet count (thrombocytopenia); platelets plug damaged blood vessels.
 *  - 4 serotypes: DENV-1, -2, -3, -4.
 *  - symptoms: sudden high fever, severe headache, pain behind the eyes (worse when moving them), muscle and joint pain;
 *    historically nicknamed "breakbone fever" (Benjamin Rush, Philadelphia 1780).
 *  - no dosing anywhere; "sesuai aturan pakai" only. CTA (Puskesmas now vs wait 3 days) resolved in Ep3 (early NS1 / blood count, warning signs).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'dbd2-id', lang: 'id', title: 'Kamu vs Nyamuk · Ep 2',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['dbd2-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    // reference look: a short line of words, the spoken word on a yellow box
    caption: { mode: 'swap', karaoke: true, size: 62, y: 0.78, lead: 0.1, chunk: 4, chunkChars: 24, stroke: 0.14, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.5, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.2 }, light: null,
    post: { tags: ['#dbd', '#nyamuk', '#kamuyangmilih', '#edukasi', '#kesehatan'],
      caption: 'KAMU YANG MILIH · Kamu vs Nyamuk, Episode 2 🦟\n\nHasil voting Ep1: A 54% · B 46%. Dan mayoritas… salah 😬 Ibuprofen & aspirin nggak dianjurkan kalau curiga DBD.\n\nSekarang hari kedua, masih demam. Kamu pilih:\nA: langsung ke Puskesmas, cek darah\nB: tunggu 3 hari, paling masuk angin\n\nTulis A atau B di komen 👇\n\n(Edukasi, bukan pengganti dokter. Demam tinggi? Periksa ke faskes.)\n\n#dbd #demamberdarah #nyamuk #kamuyangmilih #edukasi #kesehatan #animasi #faktaunik #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.2 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };

  // ---- HUD: the NYAWA (life) bar of the series, top-left, from the moment it is introduced ----
  const hud = (ctx, lt, a = 1, pulse = 0, v = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const x = 56, y = 120, w = 420, h = 92; const s = 1 + pulse * 0.08 * Math.max(0, Math.sin(lt * 9)); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-(x + w / 2), -(y + h / 2));
    ctx.fillStyle = 'rgba(12,12,18,.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
    ctx.save(); ctx.translate(x + 50, y + 48); ctx.scale(1.6, 1.6); ctx.fillStyle = '#ff4a5a'; ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-18, -2, -12, -18, 0, -8); ctx.bezierCurveTo(12, -18, 18, -2, 0, 10); ctx.fill(); ctx.restore();
    ctx.font = '900 30px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText('NYAWA', x + 88, y + 30);
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.roundRect(x + 88, y + 52, 300, 22, 11); ctx.fill(); ctx.fillStyle = v > 0.8 ? '#5ee07a' : v > 0.5 ? '#ffc23a' : '#ff4a5a'; ctx.beginPath(); ctx.roundRect(x + 88, y + 52, Math.max(22, 300 * v), 22, 11); ctx.fill();
    ctx.font = '800 26px Inter, sans-serif'; ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.fillText(Math.round(v * 100) + '%', x + 388, y + 30); ctx.restore(); };
  // screen position of a world point for the frame just drawn (overlay runs after W3D.draw)
  const toScreen = (x, y, z) => { const c = root.W3D.cam, v = c.position.clone().set(x, y, z).project(c); return v.z > 1 ? null : [(v.x + 1) / 2 * 1080, (1 - v.y) / 2 * 1920]; };
  // bouncing arrow + label pointing down at a world point (who "kamu" is)
  const pointer = (ctx, lt, wx, wy, wz, a, label = 'KAMU') => { if (a <= 0) return; const p = toScreen(wx, wy, wz); if (!p) return; const b = Math.abs(Math.sin(lt * 6)) * 18, [x, y0] = p, y = y0 - 14 - b;
    ctx.save(); ctx.globalAlpha = a; ctx.lineJoin = 'round'; ctx.fillStyle = '#ff3a4a'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 46, y - 56); ctx.lineTo(x - 18, y - 56); ctx.lineTo(x - 18, y - 120); ctx.lineTo(x + 18, y - 120); ctx.lineTo(x + 18, y - 56); ctx.lineTo(x + 46, y - 56); ctx.closePath(); ctx.stroke(); ctx.fill();
    ctx.font = '900 54px Inter, sans-serif'; const w = ctx.measureText(label).width + 44; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 200, w, 72, 20); ctx.fillStyle = '#ff3a4a'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, x, y - 162); ctx.restore(); };
  const tag = (ctx, x, y, t, c = 'gold', a = 1) => root.C3D.tag(ctx, x, y, t, c, a);
  const panel = (ctx, a, x, y, w, h) => root.C3D.panel(ctx, x, y, w, h, { a });
  const stampT = (ctx, x, y, t, a, sc = 1, col = '#ff6b6b') => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(-0.16); const kk = (1.5 - a * 0.5) * sc; ctx.scale(kk, kk); ctx.font = '900 110px Inter, sans-serif'; const w = ctx.measureText(t).width + 60; ctx.fillStyle = 'rgba(10,10,14,.55)'; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 140, 18); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, 0, 8); ctx.restore(); };
  // shock speed lines (reference: zoom-in "take" with radial streaks)
  const speed = (ctx, a, lt) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a * 0.85; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; for (let i = 0; i < 34; i++) { const an = i / 34 * Math.PI * 2 + (i % 3) * 0.05, r0 = 520 + ((i * 97 + Math.floor(lt * 12) * 31) % 140), r1 = r0 + 240 + (i * 53) % 200; ctx.lineWidth = 3 + (i % 4) * 2; ctx.beginPath(); ctx.moveTo(540 + Math.cos(an) * r0, 860 + Math.sin(an) * r0 * 1.25); ctx.lineTo(540 + Math.cos(an) * r1, 860 + Math.sin(an) * r1 * 1.25); ctx.stroke(); } ctx.restore(); };
  const title = (ctx, a, kick, t1, y = 820) => { if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 30); panel(ctx, a, 120, y - 80, 840, 230); ctx.globalAlpha = a; root.C3D.kicker(ctx, 540, y - 10, kick, 'gold', 'center'); ctx.font = '900 84px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(t1, 540, y + 90); ctx.restore(); };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); }, overlay(ctx, lt, p, sc) { if (o.ov) o.ov(ctx, lt, p, sc); if (o.hud !== false) hud(ctx, lt, o.hudA ? o.hudA(lt, sc) : 1, o.pulse ? o.pulse(lt, sc) : 0, o.life ? o.life(lt, sc) : 0.75); } });

  // ---- cast & dressing ----
  const KAMU = { robe: '#1e2a44', outfit: 'tee', hair: 'side', hairColor: '#1a1418', bottom: '#3a3a42' }; // the viewer: dark tee (pays off in 'kenapa')
  const FAM = [{ robe: '#c83a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f2e8d8' }, { robe: '#f2f0e8', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42', stubble: true }, { robe: '#f2c23a', outfit: 'tee', hair: 'side', hairColor: '#1a1418', bottom: '#2a5a8a' }, { robe: '#7ad87a', outfit: 'dress', hat: 'kerudung', hatColor: '#3a6ad8' }];
  const rame = (W, x, z, seed = 1, o = {}) => { W.prop('clut' + seed, (L) => L.R.clutter({ r: 3.2, n: 900, seed }), { pos: [x, 0.03, z] });
    if (o.meja !== false) W.prop('meja' + seed, (L) => L.R.mejaPenuh(seed), { pos: o.meja || [x + 1.1, 0.02, z + 0.9], rot: [0, seed, 0] });
    W.prop('krj' + seed, (L) => L.R.keranjang(), { pos: o.krj || [x - 1.3, 0.02, z + 1.2] });
    for (let i = 0; i < 3; i++) W.prop('ay' + seed + i, (L) => L.P.ayam(['#f2ebe0', '#a85a2a', '#f2ebe0'][i], i + seed), { pos: [x + (i - 1) * 1.1 + 0.3, 0.02, z + 1.6 + (i % 2) * 0.5], rot: [0, i * 2 + seed, 0], scale: 1.2 });
    for (let i = 0; i < 3; i++) W.prop('kt' + i, (L) => L.R.kite(['#e83a3a', '#2a8ae8', '#f2d24a'][i], ['#f2d24a', '#f4f4f0', '#e83a3a'][i], i + 1), { pos: [x - 6 + i * 6, 8, z - 18 - i * 4] });
    W.motes(300); if (!o.night) { W.light({ sun: 4.4, sunCol: '#ffcf8a', hemi: 0.5 }); W.grade({ sat: 1.3, warm: 0.12, vig: 0.3, grain: 0.015, lift: 0 }); } };
  // a teras family row (5 people, the viewer in the middle); `o` overrides the viewer's face/props
  const family = (W, lt, o = {}) => { const xs = [-1.12, -0.56, 0, 0.56, 1.12];
    xs.forEach((dx, i) => { if (i === 2) W.actor('kamu', KAMU, -0.2 + dx, 0.9, { expr: 'calm', ...o }, { y: 0.02, dir: [0.05, 1], res: 640 });
      else W.actor('fam' + i, FAM[i > 2 ? i - 1 : i], -0.2 + dx, 0.75 - Math.abs(dx) * 0.12, { expr: ['laugh', 'smile', 'talk', 'calm'][i % 4], talk: i === 1, hold: i === 3 ? 'hp' : undefined, armR: i === 3 ? 1.3 : 0.3 }, { y: 0.02, dir: [0.1 * (dx > 0 ? -1 : 1), 1], res: 512 }); }); };
  const boards = (W) => { W.prop('obA', (L) => L.R.papan('A · IBUPROFEN', { w: 1.2, h: 0.42, bg: '#2a7ad8', fg: '#fff', font: 'bold 64px Arial' }), { pos: [-1.75, 0.02, 1.2], rot: [0, 0.3, 0] });
    W.prop('obB', (L) => L.R.papan('B · PARASETAMOL', { w: 1.2, h: 0.42, bg: '#f28a2a', fg: '#fff', font: 'bold 56px Arial' }), { pos: [1.35, 0.02, 1.2], rot: [0, -0.3, 0] }); };
  // gang walkers (set 'gang' preset 'warga': wk0..wk9 on fixed lanes x = ±0.55) must never walk through the hero or
  // between the camera and the hero: hide the ones inside the shot's z band, keep the rest of the crowd moving
  const crowd = (W, lt, tg, o = {}, z0 = -4.5, z1 = 10) => { const skip = [...(o.skip || [])];
    for (let k = 0; k < 10; k++) { const w = (tg * 0.018 + k * 0.1) % 1, dz = k % 2 ? 1 : -1, z = 8 - (dz < 0 ? w : 1 - w) * 64; if (z > z0 && z < z1) skip.push('wk' + k); }
    W.preset('warga', lt, tg, { ...o, skip }); };
  const giant = (W, id, o, pos, rot, s) => W.prop(id, (L) => L.GAG.nyamuk(o), { pos, rot, scale: s });

  // clean studio (user note: explain the mosquito on a plain background): a closed pastel room far from the gang,
  // soft floor disc + rounded cyclorama; nothing of the town is visible from inside
  const SX = -70, SZ = 0, SY = 60; // floating high above the set: nothing of the town is inside or visible
  const studio = (W, col = '#e6eef8') => { W.prop('studioRoom', (L) => { const T = L.THREE, g = new T.Group(), m = new T.MeshStandardMaterial({ color: col, roughness: 0.95 });
      const pl = (w, h, x, y, z, rx, ry) => { const q = new T.Mesh(new T.PlaneGeometry(w, h), m); q.position.set(x, y, z); q.rotation.set(rx, ry, 0); g.add(q); };
      pl(18, 18, 0, 0, 0, -Math.PI / 2, 0); pl(18, 18, 0, 11, 0, Math.PI / 2, 0); // floor, ceiling
      pl(18, 11, 0, 5.5, -9, 0, 0); pl(18, 11, 0, 5.5, 9, 0, Math.PI); pl(18, 11, -9, 5.5, 0, 0, Math.PI / 2); pl(18, 11, 9, 5.5, 0, 0, -Math.PI / 2);
      const fl = new T.Mesh(new T.CircleGeometry(4.2, 48), new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9 })); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.012; g.add(fl);
      const ring = new T.Mesh(new T.RingGeometry(4.2, 4.35, 64), new T.MeshStandardMaterial({ color: '#ffd23f', roughness: 0.8 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.014; g.add(ring);
      g.traverse((o) => { o.castShadow = false; o.receiveShadow = true; }); return g; }, { pos: [SX, SY, SZ] });
    W.light({ sun: 3.2, sunCol: '#fff4e0', hemi: 0.9 }); W.grade({ sat: 1.15, warm: 0.05, vig: 0.22, grain: 0.01, lift: 0.02 }); W.focus(SX, SZ, 8); };
  const flower = (W, id, x, z, c) => W.prop(id, (L) => { const T = L.THREE, g = new T.Group(); const st = new T.Mesh(new T.CylinderGeometry(0.03, 0.04, 1.1, 8), new T.MeshStandardMaterial({ color: '#3a9a4a' })); st.position.y = 0.55; g.add(st);
      for (let i = 0; i < 6; i++) { const pt = new T.Mesh(new T.SphereGeometry(0.16, 12, 10), new T.MeshStandardMaterial({ color: c, roughness: 0.6 })); pt.scale.set(1, 0.45, 1); const a = i / 6 * Math.PI * 2; pt.position.set(Math.cos(a) * 0.18, 1.12, Math.sin(a) * 0.18); g.add(pt); }
      const cen = new T.Mesh(new T.SphereGeometry(0.11, 12, 10), new T.MeshStandardMaterial({ color: '#ffd23f' })); cen.position.y = 1.16; g.add(cen); return g; }, { pos: [x, SY, z] });

  // ---- Ep2 props ----
  const capsule = (W, id, pos, rot, s, c1, c2) => W.prop(id, (L) => { const T = L.THREE, g = new T.Group(); const m1 = new T.MeshStandardMaterial({ color: c1, roughness: 0.35 }), m2 = new T.MeshStandardMaterial({ color: c2, roughness: 0.35 });
      const a = new T.Mesh(new T.CapsuleGeometry(0.22, 0.32, 8, 20), m1); a.scale.y = 1; const half = new T.Mesh(new T.CylinderGeometry(0.225, 0.225, 0.33, 20), m2); half.position.y = -0.165; const cap = new T.Mesh(new T.SphereGeometry(0.225, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), m2); cap.position.y = -0.33; g.add(a, half, cap); return g; }, { pos, rot, scale: s });
  const tire = (W, id, pos, rot, s) => W.prop(id, (L) => { const T = L.THREE, g = new T.Group(); const t = new T.Mesh(new T.TorusGeometry(0.42, 0.14, 14, 32), new T.MeshStandardMaterial({ color: '#1c1c22', roughness: 0.8 })); const r = new T.Mesh(new T.CylinderGeometry(0.3, 0.3, 0.12, 24), new T.MeshStandardMaterial({ color: '#b8bcc4', metalness: 0.5, roughness: 0.4 })); r.rotation.x = Math.PI / 2; g.add(t, r); return g; }, { pos, rot, scale: s });
  const glass = (W, id, pos, s) => W.prop(id, (L) => { const T = L.THREE, g = new T.Group(); const gl = new T.Mesh(new T.CylinderGeometry(0.2, 0.16, 0.5, 24, 1, true), new T.MeshStandardMaterial({ color: '#dff2ff', transparent: true, opacity: 0.45, roughness: 0.1, side: T.DoubleSide })); gl.position.y = 0.25; const w = new T.Mesh(new T.CylinderGeometry(0.185, 0.155, 0.38, 24), new T.MeshStandardMaterial({ color: '#7ac8f2', transparent: true, opacity: 0.75 })); w.position.y = 0.2; g.add(gl, w); return g; }, { pos, scale: s });
  const virusP = (W, id, pos, s, col) => W.prop(id, (L) => L.GAG.virus(col ? { col } : {}), { pos, rot: [0, 0.3, 0], scale: s });
  const bar = (ctx, x, y, w, h, q, col, label, val) => { ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill(); if (q > 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, w * q), h, h / 2); ctx.fill(); }
    ctx.font = '900 54px Inter, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText(label, x - 72, y + h / 2 + 2); ctx.textAlign = 'right'; ctx.fillText(val, x + w - 18, y + h / 2 + 2); };
  const smallCard = (ctx, a, t, y = 1212) => { if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 270, y - 62, 540, 120); ctx.globalAlpha = a; ctx.font = '900 58px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(t, 540, y); ctx.restore(); };
  const TIMB = { robe: '#f28a2a', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' };

  // 1 · quick count of Ep1's vote: A 54 % · B 46 % … and the winner is wrong
  sc3({ id: 'qc', life: () => 1, text: 'Hasil hitung cepat episode kemarin. A: lima puluh empat persen. B: empat puluh enam. Tipis banget. Dan pemenangnya... *salah*.',
    world(W, lt, tg, sc, cam) { studio(W, '#e2e8f4'); const bad = lt > sc.wt('salah') - 0.05;
      W.actor('kamu', KAMU, SX, SZ + 0.2, { expr: bad ? 'shock' : lt > sc.wt('Tipis') ? 'worried' : 'smug', armR: bad ? 2.4 : 0.4, armL: bad ? 2.3 : 0.3 }, { y: SY + 0.02, dir: [0, 1], res: 640 });
      W.cam(cam, bad ? [k(0, [SX, SY + 1.45, SZ + 2.4], [SX, SY + 1.5, SZ], 44), k(sc.dur, [SX, SY + 1.45, SZ + 2.2], [SX, SY + 1.5, SZ], 42)] : [k(0, [SX, SY + 1.3, SZ + 5.6], [SX, SY + 1.2, SZ], 54), k(sc.dur, [SX, SY + 1.3, SZ + 4.6], [SX, SY + 1.25, SZ], 52)], lt); },
    ov(ctx, lt, p, sc) { const a = ease(lt / 0.3), bad = sc.wt('salah'); if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 30); panel(ctx, a, 110, 250, 860, 360); ctx.globalAlpha = a; ctx.font = '900 30px Inter, sans-serif'; const lw = ctx.measureText('● HITUNG CEPAT').width + 44; ctx.fillStyle = '#e83a3a'; ctx.beginPath(); ctx.roundRect(150, 280, lw, 48, 12); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('● HITUNG CEPAT', 150 + lw / 2, 305);
        ctx.textAlign = 'left'; ctx.font = '700 30px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillText('Episode 1 · Obat demam', 150 + lw + 22, 305);
        const qa = clamp((lt - sc.wt('lima') + 0.1) / 1.0), qb = clamp((lt - sc.wt('enam') + 0.1) / 1.0); bar(ctx, 250, 380, 660, 76, 0.54 * ease(qa), '#2a7ad8', 'A', Math.round(54 * ease(qa)) + '%'); bar(ctx, 250, 490, 660, 76, 0.46 * ease(qb), '#f28a2a', 'B', Math.round(46 * ease(qb)) + '%'); ctx.restore(); }
      tag(ctx, 540, 670, 'Selisih 8%', 'gold', ease((lt - sc.wt('Tipis') + 0.1) / 0.3) * (1 - ease((lt - bad + 0.1) / 0.2))); speed(ctx, ease((lt - bad) / 0.15), lt); stampT(ctx, 540, 700, 'SALAH', ease((lt - bad + 0.05) / 0.25), 0.9); } });

  // 2 · the life bar drops 25 %
  sc3({ id: 'turun', life: (lt, sc) => 1 - 0.25 * ease((lt - sc.wt('turun') + 0.05) / 0.5), pulse: (lt, sc) => (lt > sc.wt('turun') - 0.05 && lt < sc.wt('turun') + 1.2 ? 1 : 0), text: 'Nyawa kamu langsung turun. Dua puluh lima persen. Tanpa *diskon*.',
    world(W, lt, tg, sc, cam) { W.preset('warga', lt, tg, { skip: Array.from({ length: 10 }, (_, i) => 'wk' + i) }); rame(W, 0.2, 1.6, 2, { meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] });
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('turun') ? 'dizzy' : 'worried', sweat: 1, flush: 0.6, armR: 0.3 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.45, 3.2], [-0.2, 1.5, 0.9], 50), k(sc.dur, [-0.2, 1.45, 2.6], [-0.2, 1.55, 0.9], 46)], lt); },
    ov(ctx, lt, p, sc) { const a = ease((lt - sc.wt('turun') + 0.05) / 0.25); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.font = '900 150px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.strokeStyle = '#0d0d12'; ctx.lineWidth = 14; const y = 420 - ease((lt - sc.wt('turun')) / 1.2) * 40; ctx.strokeText('−25%', 540, y); ctx.fillStyle = '#ff4a5a'; ctx.fillText('−25%', 540, y); ctx.restore(); }
      stampT(ctx, 540, 620, 'TANPA DISKON', ease((lt - sc.wt('diskon') + 0.05) / 0.25), 0.6, '#ffd23f'); } });

  // 3 · why: NSAIDs disturb the platelets (the "repairmen"), and dengue makes platelets drop
  sc3({ id: 'trombosit', text: 'Kenapa ibuprofen salah? Ibuprofen, aspirin, dan saudara-saudaranya, bisa ganggu kerja trombosit. Itu tukang tambal pembuluh darah kamu. Padahal DBD justru bikin trombosit kamu *anjlok*.',
    world(W, lt, tg, sc, cam) { studio(W); W.actor('kamu', KAMU, SX - 0.6, SZ + 0.3, { expr: lt > sc.wt('anjlok') ? 'shock' : 'worried', armR: 0.4 }, { y: SY + 0.02, dir: [0.3, 1], res: 640 });
      capsule(W, 'ibu', [SX + 0.45, SY + 1.35 + Math.sin(tg * 2) * 0.06, SZ - 0.2], [0.3, 0, 0.9 + Math.sin(tg) * 0.1], 1.1, '#2a7ad8', '#f4f4f0');
      W.cam(cam, [k(0, [SX, SY + 1.45, SZ + 4.4], [SX, SY + 1.5, SZ], 52), k(sc.dur, [SX, SY + 1.45, SZ + 3.8], [SX, SY + 1.55, SZ], 48)], lt); },
    ov(ctx, lt, p, sc) { const a = ease((lt - sc.wt('ganggu') + 0.15) / 0.3); tag(ctx, 540, 300, 'Ibuprofen · aspirin · sejenisnya', 'red', ease((lt - sc.wt('Ibuprofen', 1) + 0.1) / 0.3));
      if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 110, 360, 860, 330); ctx.globalAlpha = a; root.C3D.kicker(ctx, 150, 410, 'PEMBULUH DARAH', 'red');
        ctx.fillStyle = '#c83a4a'; ctx.beginPath(); ctx.roundRect(150, 460, 780, 90, 45); ctx.fill(); ctx.fillStyle = '#7a1a26'; ctx.beginPath(); ctx.roundRect(170, 478, 740, 54, 27); ctx.fill();
        ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.ellipse(540, 462, 46, 14, 0, 0, Math.PI * 2); ctx.fill(); // the leak
        const bad = lt > sc.wt('ganggu') - 0.05; for (let i = 0; i < 5; i++) { const x = 300 + i * 120 + (bad ? 0 : Math.sin(lt * 3 + i) * 10), y = 600; ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#f2c23a'; ctx.beginPath(); ctx.arc(x, y - 16, 22, Math.PI, 0); ctx.fill(); ctx.fillRect(x - 28, y - 18, 56, 6);
          ctx.fillStyle = '#16161c'; ctx.font = '900 20px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(bad ? '- -' : '• •', x, y + 2); }
        ctx.font = '800 30px Inter, sans-serif'; ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.fillText(lt > sc.wt('tukang') ? 'Trombosit = tukang tambal' : 'Trombosit', 930, 410);
        if (bad) { ctx.font = '900 44px Inter, sans-serif'; ctx.fillStyle = '#ff6b6b'; ctx.textAlign = 'center'; ctx.fillText('zZz', 860, 560); } ctx.restore(); }
      const d = ease((lt - sc.wt('anjlok') + 0.1) / 0.3); if (d > 0) { ctx.save(); ctx.globalAlpha = d; ctx.font = '900 120px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#ff4a5a'; ctx.strokeStyle = '#0d0d12'; ctx.lineWidth = 10; ctx.strokeText('⬇', 540, 820); ctx.fillText('⬇', 540, 820); ctx.restore(); tag(ctx, 540, 890, 'DBD: trombosit anjlok', 'red', d); } } });

  // 4 · chasing the repairman away while the tyre is leaking
  sc3({ id: 'ban', text: 'Jadi kamu ngusir tukang tambal, pas bannya lagi bocor. *Pinter*.',
    world(W, lt, tg, sc, cam) { W.preset('warga', lt, tg, { skip: Array.from({ length: 10 }, (_, i) => 'wk' + i) }); rame(W, 0.4, 1.4, 3, { meja: [2.3, 0.02, 2.4], krj: [-2.2, 0.02, 2.2] });
      W.prop('tbSign', (L) => L.R.papan('TAMBAL BAN', { w: 1.3, h: 0.42, bg: '#f2d24a', fg: '#1a1a1a', font: 'bold 64px Arial' }), { pos: [0.6, 0.02, -0.6], rot: [0, 0, 0] });
      tire(W, 'tire', [0.35, 0.42, 0.2], [0, 0.4, 0], 0.8); const go = clamp((lt - sc.wt('ngusir')) / 2.2);
      W.actor('tukang', { robe: '#5a7a3a', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42', stubble: true }, 1.0 + go * 1.6, 0.9 - go * 0.6, { walk: go > 0 && go < 1, expr: go > 0 ? 'frown' : 'smile', hold: 'paper', armR: 1.1 }, { y: 0.02, dir: go > 0 ? [1, -0.3] : [-1, 0.2], res: 512 });
      W.actor('kamu', KAMU, -0.5, 1.0, { expr: lt > sc.wt('Pinter') ? 'smug' : 'frown', sweat: 0.8, flush: 0.6, armR: go > 0 ? 1.6 : 0.4 }, { y: 0.02, dir: [0.6, 1], res: 640 });
      W.fx((fx, t, hh) => { for (let i = 0; i < 40; i++) { const q = (t * 1.2 + hh(i * 1.7)) % 1; fx.put(0.35 + 0.34 + q * 0.5, 0.42 + (hh(i * 2.3) - 0.5) * 0.2 + q * 0.2, 0.2 + (hh(i * 3.1) - 0.5) * 0.2, 0.04 + q * 0.06, (1 - q) * 0.7, '#e8f2ff'); } });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [0.25, 1.4, 4.9], [0.25, 1.15, 0.4], 56), k(sc.dur, [0.25, 1.4, 4.4], [0.25, 1.2, 0.4], 54)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Tukang tambal = trombosit', 'gold', ease((lt - sc.wt('tukang') + 0.1) / 0.3)); tag(ctx, 540, 380, 'Ban bocor = DBD', 'red', ease((lt - sc.wt('bocor') + 0.1) / 0.3)); stampT(ctx, 540, 560, 'PINTER.', ease((lt - sc.wt('Pinter') + 0.05) / 0.25), 0.8, '#ffd23f'); } });

  // 5 · stomach bonus
  sc3({ id: 'lambung', text: 'Bonusnya? Lambung bisa perih. Paket *combo*.',
    world(W, lt, tg, sc, cam) { W.preset('warga', lt, tg, { skip: Array.from({ length: 10 }, (_, i) => 'wk' + i) }); rame(W, 0.4, 1.4, 3, { meja: [2.3, 0.02, 2.4], krj: [-2.2, 0.02, 2.2] });
      W.actor('kamu', KAMU, -0.5, 1.0, { expr: lt > sc.wt('perih') ? 'cry' : 'worried', sweat: 1, flush: 0.6, armR: 1.0, armL: 1.0, lean: 0.2 }, { y: 0.02, dir: [0.3, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.4, 1.4, 3.0], [-0.5, 1.35, 1.0], 48), k(sc.dur, [-0.4, 1.4, 2.6], [-0.5, 1.35, 1.0], 44)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Bonus: lambung perih', 'red', ease((lt - sc.wt('Lambung') + 0.1) / 0.3)); const a = ease((lt - sc.wt('Paket') + 0.1) / 0.3); if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 24); ctx.globalAlpha = a; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(230, 380, 620, 240, 30); ctx.fill(); ctx.fillStyle = '#e8453a'; ctx.beginPath(); ctx.roundRect(230, 380, 620, 70, [30, 30, 0, 0]); ctx.fill();
      ctx.font = '900 38px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PAKET COMBO', 540, 416); ctx.fillStyle = '#16161c'; ctx.font = '800 34px Inter, sans-serif'; ctx.fillText('🩸 Risiko perdarahan', 540, 498); ctx.fillText('🔥 Lambung perih', 540, 560); ctx.restore(); } } });

  // 6 · the right answer: paracetamol + lots of fluids; team B may brag
  sc3({ id: 'bener', text: 'Yang bener: parasetamol buat nurunin panas, sesuai aturan pakai. Plus minum yang banyak. Air putih, oralit, jus, kuah sayur. Yang milih B, selamat. Kalian boleh *sombong*.',
    world(W, lt, tg, sc, cam) { studio(W, '#e4f2e8'); const tb = lt > sc.wt('milih') - 0.2;
      capsule(W, 'para', [SX + 0.6, SY + 1.55 + Math.sin(tg * 2) * 0.05, SZ - 0.4], [0.2, 0, -0.8], 1.1, '#f28a2a', '#f4f4f0'); glass(W, 'gl', [SX - 0.7, SY + 0.0, SZ - 0.3], 1.4);
      if (!tb) W.actor('kamu', KAMU, SX, SZ + 0.4, { expr: 'smile', armR: 0.4 }, { y: SY + 0.02, dir: [0, 1], res: 640 });
      else for (let i = 0; i < 3; i++) W.actor('tb' + i, i === 1 ? { ...TIMB, robe: '#e8762a' } : TIMB, SX + (i - 1) * 0.8, SZ + 0.5 - Math.abs(i - 1) * 0.25, { expr: lt > sc.wt('sombong') ? 'smug' : 'laugh', hold: 'sign', signText: 'TIM B', armR: 0.62, armL: 0.62, signUp: Math.abs(Math.sin(tg * 4 + i)) * 0.15 }, { y: SY + 0.02, dir: [0, 1], res: 512 });
      W.cam(cam, [k(0, [SX, SY + 1.4, SZ + 6.4], [SX, SY + 1.25, SZ], 54), k(sc.dur, [SX, SY + 1.4, SZ + 6.0], [SX, SY + 1.25, SZ], 53)], lt); },
    ov(ctx, lt, p, sc) { const a = ease((lt - sc.wt('parasetamol') + 0.15) / 0.3) * (1 - ease((lt - sc.wt('milih') + 0.1) / 0.25)); if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 120, 240, 840, 430); ctx.globalAlpha = a; root.C3D.kicker(ctx, 160, 300, 'YANG BENER', 'green');
        [['parasetamol', '✓ Parasetamol', 'sesuai aturan pakai'], ['minum', '✓ Minum yang banyak', 'air putih · oralit · jus · kuah sayur']].forEach(([w, t, s2], i) => { const c = ease((lt - sc.wt(w) + 0.1) / 0.3); ctx.globalAlpha = a * c; ctx.font = '900 50px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#7ae582'; ctx.fillText(t, 160, 380 + i * 150); ctx.font = '700 32px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText(s2, 205, 436 + i * 150); }); ctx.restore(); }
      tag(ctx, 540, 300, 'Tim B: 46%, selamat', 'green', ease((lt - sc.wt('milih') + 0.1) / 0.3)); stampT(ctx, 540, 520, 'BOLEH SOMBONG', ease((lt - sc.wt('sombong') + 0.05) / 0.25), 0.55, '#7ae582'); } });

  // 7 · chapter: meet the virus partying in your body
  sc3({ id: 'virus', text: 'Oke. Sekarang kenalan sama yang lagi pesta di badan kamu: virus *dengue*.',
    world(W, lt, tg, sc, cam) { studio(W, '#f2e4ec'); virusP(W, 'v0', [SX, SY + 0.02 + Math.abs(Math.sin(tg * 3)) * 0.12, SZ], 1.8);
      W.fx((fx, t, hh) => { for (let i = 0; i < 160; i++) { const q = (t * 0.3 + hh(i * 1.3)) % 1; fx.put(SX + (hh(i * 2.1) - 0.5) * 5, SY + 3.4 - q * 3.4, SZ + (hh(i * 3.7) - 0.5) * 3, 0.05, 0.9, ['#ff6b6b', '#ffd166', '#5ec8ff', '#7ae582', '#ff8fc8'][i % 5]); } });
      W.cam(cam, [k(0, [SX + 0.3, SY + 1.3, SZ + 5.0], [SX, SY + 1.0, SZ], 52), k(sc.dur, [SX + 0.1, SY + 1.3, SZ + 4.3], [SX, SY + 1.0, SZ], 48)], lt); },
    ov(ctx, lt, p, sc) { title(ctx, ease((lt - 0.05) / 0.25), 'BAB 2', 'Virus dengue', 470); tag(ctx, 540, 300, 'Lagi pesta di badan kamu', 'pink', ease((lt - sc.wt('pesta') + 0.1) / 0.3)); } });

  // 8 · four serotypes = a boyband nobody watches
  sc3({ id: 'boyband', text: 'Virus ini punya empat saudara. Dengue satu, dua, tiga, empat. Kayak boyband. Tapi nggak ada yang mau *nonton*.',
    world(W, lt, tg, sc, cam) { studio(W, '#f2e4ec'); const cols = ['#e04050', '#e0802a', '#8a4ae0', '#2a8ae0'], ws = ['satu', 'dua', 'tiga', 'empat'];
      ws.forEach((w, i) => { const on = lt > sc.wt(w, w === 'empat' ? 1 : 0) - 0.1; if (on || lt > sc.wt('boyband') - 0.1) virusP(W, 'v' + i, [SX - 0.96 + i * 0.64, SY + 0.02 + Math.abs(Math.sin(tg * 4 + i)) * 0.15, SZ], 0.75, cols[i]); });
      W.cam(cam, [k(0, [SX, SY + 1.2, SZ + 5.4], [SX, SY + 0.8, SZ], 50), k(sc.dur, [SX, SY + 1.2, SZ + 4.9], [SX, SY + 0.8, SZ], 48)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, '4 tipe virus dengue', 'pink', ease((lt - sc.wt('empat') + 0.1) / 0.3));
      ['satu', 'dua', 'tiga', 'empat'].forEach((w, i) => { const t0 = sc.wt(w, w === 'empat' ? 1 : 0), c = ease((lt - t0 + 0.1) / 0.25); const p0 = toScreen(SX - 0.96 + i * 0.64, SY - 0.05, SZ + 0.5); if (!p0 || c <= 0) return; ctx.save(); ctx.globalAlpha = c; ctx.fillStyle = '#16161c'; ctx.beginPath(); ctx.roundRect(p0[0] - 62, p0[1] - 30, 124, 60, 16); ctx.fill(); ctx.font = '900 34px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('DEN-' + (i + 1), p0[0], p0[1] + 2); ctx.restore(); });
      stampT(ctx, 540, 520, 'BOYBAND', ease((lt - sc.wt('boyband') + 0.05) / 0.25), 0.7, '#ff8fc8'); tag(ctx, 540, 640, 'Penonton: 0', 'red', ease((lt - sc.wt('nonton') + 0.1) / 0.3)); } });

  // 9 · symptoms (night, feverish at the doorway like Ep1)
  sc3({ id: 'gejala', text: 'Gejalanya: panas tinggi mendadak. Kepala kayak dipukul palu. Mata sakit dari belakang, apalagi pas dilirikin. Otot sama sendi ngilu *semua*.',
    world(W, lt, tg, sc, cam) { W.time('night'); crowd(W, lt, tg, { skip: ['tr0', 'an0', 'an1', 'an2', 'an3'] });
      W.actor('kamu', KAMU, -3.3, 7.6, { noLegs: true, expr: lt > sc.wt('Kepala') ? 'dizzy' : 'sleepy', sweat: 1, flush: 0.8, armR: 2.5, armL: 2.4, lookY: -0.2 }, { y: 0.62, dir: [1, 0], res: 640 });
      W.focus(-3, 7, 14); W.cam(cam, [k(0, [-0.6, 1.65, 9.6], [-3.3, 1.25, 7.6], 48), k(sc.dur, [-1.2, 1.55, 8.9], [-3.3, 1.3, 7.6], 40)], lt); },
    ov(ctx, lt, p, sc) { const a = ease((lt - sc.wt('panas') + 0.15) / 0.3); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 120, 960, 840, 400); ctx.globalAlpha = a; root.C3D.kicker(ctx, 160, 1020, 'GEJALA DBD', 'red');
      [['panas', '🌡  Panas tinggi mendadak'], ['Kepala', '🔨  Sakit kepala berat'], ['Mata', '👁  Nyeri di belakang mata'], ['Otot', '🦴  Otot & sendi ngilu']].forEach(([w, t], i) => { const c = ease((lt - sc.wt(w) + 0.1) / 0.3); ctx.globalAlpha = a * c; ctx.font = '800 40px "DejaVu Sans", Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(t, 160, 1090 + i * 70); }); ctx.restore(); } });

  // 10 · "breakbone fever"
  sc3({ id: 'breakbone', text: 'Saking sakitnya, orang Inggris dulu nyebutnya breakbone fever. Demam patah tulang. Padahal tulangnya nggak patah. Lebay, tapi *jujur*.',
    world(W, lt, tg, sc, cam) { studio(W); W.actor('kamu', KAMU, SX, SZ + 0.3, { expr: lt > sc.wt('Lebay') ? 'smug' : lt > sc.wt('Demam') ? 'cry' : 'dizzy', sweat: 1, flush: 0.6, armR: 1.2, armL: 1.1 }, { y: SY + 0.02, dir: [0, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.45, SZ + 3.4], [SX, SY + 1.55, SZ], 50), k(sc.dur, [SX, SY + 1.45, SZ + 2.8], [SX, SY + 1.55, SZ], 46)], lt); },
    ov(ctx, lt, p, sc) { const a = ease((lt - sc.wt('breakbone') + 0.15) / 0.3); if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 150, 240, 780, 220); ctx.globalAlpha = a; ctx.font = 'italic 800 64px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('"Breakbone fever"', 540, 320);
        const b = ease((lt - sc.wt('Demam') + 0.1) / 0.3); ctx.globalAlpha = a * b; ctx.font = '800 44px Inter, sans-serif'; ctx.fillStyle = '#ffd23f'; ctx.fillText('= demam patah tulang', 540, 400); ctx.restore(); }
      tag(ctx, 540, 520, 'Tulangnya aman kok', 'green', ease((lt - sc.wt('Padahal') + 0.1) / 0.3)); stampT(ctx, 540, 660, 'LEBAY', ease((lt - sc.wt('Lebay') + 0.05) / 0.25), 0.8, '#ff8fc8'); } });

  // 11 · day two: still feverish, mum's look
  sc3({ id: 'hari2', text: 'Hari kedua. Panasnya masih nempel. Kamu masih rebahan. Ibu kamu mulai ngeliatin, pake tatapan *itu*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, -2.0, 1.4, 7, { meja: [-0.6, 0.02, 2.4], krj: [-1.0, 0.02, -0.6] }); const look = lt > sc.wt('tatapan') - 0.2;
      W.actor('kamu', KAMU, -2.9, 0.9, { expr: 'sleepy', sweat: 1, flush: 0.7, armR: 0.3 }, { y: 0.25, dir: [1, 0.2], res: 640 });
      W.actor('ibu', FAM[0], -1.6, 1.6, { expr: look ? 'frown' : 'worried', armR: look ? 1.6 : 0.3, armL: look ? 1.5 : 0.3 }, { y: 0.02, dir: look ? [0, 1] : [-1, -0.3], res: 640 });
      W.focus(-2, 1, 12); W.cam(cam, look ? [k(0, [-1.6, 1.5, 3.9], [-1.6, 1.5, 1.6], 40), k(sc.dur, [-1.6, 1.5, 3.7], [-1.6, 1.5, 1.6], 36)] : [k(0, [-0.6, 1.35, 3.6], [-2.4, 1.3, 1.0], 54), k(sc.dur, [-0.8, 1.35, 3.2], [-2.4, 1.35, 1.0], 50)], lt); },
    ov(ctx, lt, p, sc) { smallCard(ctx, ease(lt / 0.25) * (1 - ease((lt - sc.wt('Panasnya') + 0.1) / 0.25)), 'Hari ke-2'); tag(ctx, 540, 300, 'Masih demam', 'red', ease((lt - sc.wt('Panasnya') + 0.1) / 0.3) * (1 - ease((lt - sc.wt('tatapan') + 0.1) / 0.2)));
      speed(ctx, ease((lt - sc.wt('tatapan') + 0.05) / 0.15), lt); stampT(ctx, 540, 420, 'TATAPAN ITU', ease((lt - sc.wt('itu') + 0.05) / 0.25), 0.6, '#ffd23f'); } });

  // 12 · CTA: A Puskesmas / B wait
  sc3({ id: 'pilih', pulse: (lt, sc) => (lt > sc.wt('Nyawa') - 0.1 ? 1 : 0), text: 'Pilihan kamu: A, langsung ke Puskesmas, cek darah. B, tunggu tiga hari dulu. Paling masuk angin. Tulis A atau B di komen. Nyawa kamu tinggal tujuh puluh lima *persen*.',
    world(W, lt, tg, sc, cam) { W.time('night'); crowd(W, lt, tg); rame(W, 0.2, 1.6, 12, { night: true, meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] });
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('Tulis') ? 'worried' : 'dizzy', sweat: 1, flush: 0.8, armR: 1.4 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.1, 4.6], [-0.2, 1.3, 0.8], 56), k(sc.dur, [-0.2, 1.1, 4.3], [-0.2, 1.3, 0.8], 54)], lt); },
    ov(ctx, lt, p, sc) { const card = (x, letter, l1, l2, col, a, hot) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, 470 + (1 - a) * 40); const s = 1 + hot * 0.05 * Math.max(0, Math.sin(lt * 7)); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-220, -190, 440, 380, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 170px Inter, sans-serif'; ctx.fillText(letter, 0, -60); ctx.font = '900 44px Inter, sans-serif'; ctx.fillText(l1, 0, 70); ctx.font = '700 32px Inter, sans-serif'; ctx.fillText(l2, 0, 125); ctx.restore(); };
      const ask = lt > sc.wt('Tulis') - 0.1 ? 1 : 0; card(295, 'A', 'PUSKESMAS', 'cek darah sekarang', '#2a7ad8', ease((lt - sc.wt('Puskesmas') + 0.15) / 0.3), ask); card(785, 'B', 'TUNGGU 3 HARI', 'paling masuk angin', '#f28a2a', ease((lt - sc.wt('tunggu') + 0.15) / 0.3), ask);
      const c = ease((lt - sc.wt('Tulis') + 0.1) / 0.3); if (c > 0) { ctx.save(); ctx.globalAlpha = c; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(190, 720, 700, 110, 55); ctx.fill(); ctx.fillStyle = '#16161c'; ctx.font = '900 54px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('💬 KETIK A / B DI KOMEN', 540, 778); ctx.restore(); } } });

  S.sfx = [{ scene: 'qc', at: 0, type: 'swell', dur: 2.5, gain: 0.3 }, { scene: 'qc', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'qc', word: 'lima', type: 'slideUp', gain: 0.6 }, { scene: 'qc', word: 'enam', type: 'slideUp', gain: 0.6 }, { scene: 'qc', word: 'Tipis', type: 'infoPop', gain: 1 }, { scene: 'qc', word: 'salah', type: 'thump', gain: 0.9 }, { scene: 'qc', word: 'salah', type: 'scratch', gain: 0.5 },
    { scene: 'turun', word: 'turun', type: 'slideDown', gain: 0.8 }, { scene: 'turun', word: 'turun', type: 'thump', gain: 0.7 }, { scene: 'turun', word: 'diskon', type: 'boing', gain: 0.6 },
    { scene: 'trombosit', word: 'Ibuprofen', n: 1, type: 'infoPop', gain: 1 }, { scene: 'trombosit', word: 'ganggu', type: 'infoCard', gain: 1 }, { scene: 'trombosit', word: 'tukang', type: 'infoPop', gain: 1 }, { scene: 'trombosit', word: 'anjlok', type: 'slideDown', gain: 0.7 }, { scene: 'trombosit', word: 'anjlok', type: 'infoPop', gain: 1 },
    { scene: 'ban', word: 'tukang', type: 'infoPop', gain: 1 }, { scene: 'ban', word: 'bocor', type: 'infoPop', gain: 1 }, { scene: 'ban', at: 0.6, type: 'zip', gain: 0.5 }, { scene: 'ban', word: 'Pinter', type: 'thump', gain: 0.8 },
    { scene: 'lambung', word: 'Lambung', type: 'infoPop', gain: 1 }, { scene: 'lambung', word: 'Paket', type: 'infoCard', gain: 1 },
    { scene: 'bener', word: 'parasetamol', type: 'infoCard', gain: 1 }, { scene: 'bener', word: 'minum', type: 'infoPop', gain: 1 }, { scene: 'bener', word: 'milih', type: 'infoPop', gain: 1 }, { scene: 'bener', word: 'milih', type: 'chatter', dur: 2, gain: 0.5 }, { scene: 'bener', word: 'sombong', type: 'thump', gain: 0.7 },
    { scene: 'virus', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'virus', at: 0.05, type: 'gong', gain: 0.4 }, { scene: 'virus', word: 'pesta', type: 'infoPop', gain: 1 }, { scene: 'virus', word: 'dengue', type: 'pops', gain: 0.6 },
    { scene: 'boyband', word: 'satu', type: 'infoPop', gain: 1 }, { scene: 'boyband', word: 'dua', type: 'infoPop', gain: 1 }, { scene: 'boyband', word: 'tiga', type: 'infoPop', gain: 1 }, { scene: 'boyband', word: 'empat', n: 1, type: 'infoPop', gain: 1 }, { scene: 'boyband', word: 'boyband', type: 'chime', gain: 0.6 }, { scene: 'boyband', word: 'nonton', type: 'cicada', dur: 1.5, gain: 0.5 },
    { scene: 'gejala', word: 'panas', type: 'infoCard', gain: 1 }, { scene: 'gejala', word: 'Kepala', type: 'infoPop', gain: 1 }, { scene: 'gejala', word: 'palu', type: 'clang', gain: 0.5 }, { scene: 'gejala', word: 'Mata', type: 'infoPop', gain: 1 }, { scene: 'gejala', word: 'Otot', type: 'infoPop', gain: 1 },
    { scene: 'breakbone', word: 'breakbone', type: 'infoCard', gain: 1 }, { scene: 'breakbone', word: 'Demam', type: 'infoPop', gain: 1 }, { scene: 'breakbone', word: 'Padahal', type: 'infoPop', gain: 1 }, { scene: 'breakbone', word: 'Lebay', type: 'boing', gain: 0.6 },
    { scene: 'hari2', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'hari2', word: 'Panasnya', type: 'infoPop', gain: 1 }, { scene: 'hari2', word: 'tatapan', type: 'scratch', gain: 0.5 }, { scene: 'hari2', word: 'itu', type: 'thump', gain: 0.8 },
    { scene: 'pilih', word: 'Puskesmas', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'tunggu', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'Tulis', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'Nyawa', type: 'slideDown', gain: 0.5 }];
  S.music.mood = { qc: 'light', turun: 'tense', trombosit: 'tense', ban: 'light', lambung: 'light', bener: 'light', virus: 'light', boyband: 'light', gejala: 'tense', breakbone: 'light', hari2: 'calm', pilih: 'tense' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
