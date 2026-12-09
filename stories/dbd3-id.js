/* =========================================================================
 * stories/dbd3-id.js — seri "KAMU YANG MILIH: Kamu vs Nyamuk", Episode 3 "Kamu Milih Bener" (3D, ~75 s) · set gang
 * Story premise: Ep2's vote ended A (Puskesmas now, blood test) 71 % vs B (wait 3 days) 29 % — correct; NYAWA stays 75 %.
 * Facts (WHO dengue clinical guidance; CDC "Dengue: testing guidance"; Kemenkes PNPK tata laksana dengue):
 *  - NS1 antigen test detects a viral protein; it is positive from the first day of fever up to about day 5 (best early in illness).
 *  - normal platelet count 150,000–450,000 per µL; dengue often lowers it (130,000 = below normal, illustrative).
 *  - hematocrit = share of blood volume made of red cells; a RISING hematocrit means plasma is leaking out of the vessels (warning sign).
 *  - outpatient advice: plenty of fluids, rest, daily review with repeat blood counts until past the critical phase.
 *  - the fever dropping around day 3–7 (defervescence) is when the CRITICAL phase starts — the CTA trap, paid off in Ep4.
 *  - no dosing anywhere. Education, not a substitute for a doctor.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'dbd3-id', lang: 'id', title: 'Kamu vs Nyamuk · Ep 3',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['dbd3-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    // reference look: a short line of words, the spoken word on a yellow box
    caption: { mode: 'swap', karaoke: true, size: 62, y: 0.78, lead: 0.1, chunk: 4, chunkChars: 24, stroke: 0.14, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.5, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.2 }, light: null,
    post: { tags: ['#dbd', '#nyamuk', '#kamuyangmilih', '#edukasi', '#kesehatan'],
      caption: 'KAMU YANG MILIH · Kamu vs Nyamuk, Episode 3 🦟\n\nHasil voting Ep2: A 71% · B 29%. Dan kali ini kalian BENER ✅ Ke Puskesmas & cek darah di hari-hari awal demam.\n\nHari ke-4: demam turun, badan enteng. Kamu pilih:\nA: udah sembuh, langsung masuk kerja\nB: tetep istirahat & terus dipantau\n\nTulis A atau B di komen 👇\n\n(Edukasi, bukan pengganti dokter. Demam tinggi? Periksa ke faskes.)\n\n#dbd #demamberdarah #nyamuk #kamuyangmilih #edukasi #kesehatan #animasi #faktaunik #reels' },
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

  // ---- shared props ----
  const virusP = (W, id, pos, s, col) => W.prop(id, (L) => L.GAG.virus(col ? { col } : {}), { pos, rot: [0, 0.3, 0], scale: s });
  const bar = (ctx, x, y, w, h, q, col, label, val) => { ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill(); if (q > 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, w * q), h, h / 2); ctx.fill(); }
    ctx.font = '900 54px Inter, sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText(label, x - 72, y + h / 2 + 2); ctx.textAlign = 'right'; ctx.fillText(val, x + w - 18, y + h / 2 + 2); };
  const smallCard = (ctx, a, t, y = 1212) => { if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 270, y - 62, 540, 120); ctx.globalAlpha = a; ctx.font = '900 58px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(t, 540, y); ctx.restore(); };
  const TIMB = { robe: '#f28a2a', outfit: 'tee', hair: 'side', hairColor: '#2a2022', bottom: '#3a3a42' };

  const NAKES = { robe: '#f4f4f0', outfit: 'robe', hat: 'kerudung', hatColor: '#2a8a8a' };
  const DOK = { robe: '#f4f4f0', outfit: 'robe', hair: 'side', hairColor: '#1a1418', glasses: true };
  const PZ = 27; // Puskesmas anchor (set gang: facade at z = 23, benches at z = 22)
  const confetti = (W, cx, cy, cz, n = 140) => W.fx((fx, t, hh) => { for (let i = 0; i < n; i++) { const q = (t * 0.35 + hh(i * 1.3)) % 1; fx.put(cx + (hh(i * 2.1) - 0.5) * 5, cy + 3.2 - q * 3.2, cz + (hh(i * 3.7) - 0.5) * 3, 0.05, 0.9, ['#ff6b6b', '#ffd166', '#5ec8ff', '#7ae582', '#ff8fc8'][i % 5]); } });
  const ball = (W, pos) => W.prop('ball', (L) => { const T = L.THREE, g = new T.Group(); const b = new T.Mesh(new T.SphereGeometry(0.16, 20, 14), new T.MeshStandardMaterial({ color: '#f4f4f0', roughness: 0.5 })); g.add(b);
      for (let i = 0; i < 6; i++) { const p = new T.Mesh(new T.CircleGeometry(0.05, 5), new T.MeshStandardMaterial({ color: '#16161c', side: T.DoubleSide })); const a = i / 6 * Math.PI * 2, e = (i % 2 ? 0.5 : -0.3); const v = new T.Vector3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)); p.position.copy(v.multiplyScalar(0.161)); p.lookAt(v.multiplyScalar(2)); g.add(p); } return g; }, { pos });
  const fade = (lt, t0, d = 0.3) => ease((lt - t0 + 0.1) / d);

  // 1 · quick count of Ep2's vote: A 71 % · B 29 % … and this time the majority is right
  sc3({ id: 'qc', text: 'Hasil hitung cepat. A: tujuh puluh satu persen. B: dua puluh sembilan. Dan kali ini... kalian *bener*.',
    world(W, lt, tg, sc, cam) { studio(W, '#e4f2e8'); const ok = lt > sc.wt('bener') - 0.05;
      W.actor('kamu', KAMU, SX, SZ + 0.2, { expr: ok ? 'laugh' : lt > sc.wt('kali') ? 'worried' : 'smug', armR: ok ? 2.4 : 0.4, armL: ok ? 2.3 : 0.3 }, { y: SY + 0.02, dir: [0, 1], res: 640 });
      if (ok) confetti(W, SX, SY, SZ);
      W.cam(cam, ok ? [k(0, [SX, SY + 1.45, SZ + 2.6], [SX, SY + 1.5, SZ], 46), k(sc.dur, [SX, SY + 1.45, SZ + 2.3], [SX, SY + 1.5, SZ], 44)] : [k(0, [SX, SY + 1.3, SZ + 5.6], [SX, SY + 1.2, SZ], 54), k(sc.dur, [SX, SY + 1.3, SZ + 4.6], [SX, SY + 1.25, SZ], 52)], lt); },
    ov(ctx, lt, p, sc) { const a = ease(lt / 0.3), ok = sc.wt('bener'); if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 30); panel(ctx, a, 110, 250, 860, 360); ctx.globalAlpha = a; ctx.font = '900 30px Inter, sans-serif'; const lw = ctx.measureText('● HITUNG CEPAT').width + 44; ctx.fillStyle = '#e83a3a'; ctx.beginPath(); ctx.roundRect(150, 280, lw, 48, 12); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('● HITUNG CEPAT', 150 + lw / 2, 305);
        ctx.textAlign = 'left'; ctx.font = '700 30px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillText('Episode 2 · Cek darah', 150 + lw + 22, 305);
        const qa = clamp((lt - sc.wt('tujuh') + 0.1) / 1.0), qb = clamp((lt - sc.wt('dua') + 0.1) / 1.0); bar(ctx, 250, 380, 660, 76, 0.71 * ease(qa), '#2a7ad8', 'A', Math.round(71 * ease(qa)) + '%'); bar(ctx, 250, 490, 660, 76, 0.29 * ease(qb), '#f28a2a', 'B', Math.round(29 * ease(qb)) + '%'); ctx.restore(); }
      tag(ctx, 540, 670, 'Menang telak', 'gold', fade(lt, sc.wt('kali')) * (1 - ease((lt - ok + 0.1) / 0.2))); stampT(ctx, 540, 700, 'BENER ✓', ease((lt - ok + 0.05) / 0.25), 0.9, '#7ae582'); } });

  // 2 · life bar safe: neither up nor down
  sc3({ id: 'aman', pulse: (lt, sc) => (lt > sc.wt('aman') - 0.05 && lt < sc.wt('aman') + 1.2 ? 1 : 0), text: 'Nyawa kamu aman. Nggak nambah, tapi nggak kurang. Kayak *gaji*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 2, { meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] }); const g = lt > sc.wt('gaji') - 0.05;
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: g ? 'frown' : lt > sc.wt('Nggak') ? 'smug' : 'smile', sweat: 0.4, flush: 0.3, armR: g ? 0.2 : 1.3, hold: g ? 'paper' : undefined }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, g ? [k(0, [-0.2, 1.5, 2.7], [-0.2, 1.55, 0.9], 44), k(sc.dur, [-0.2, 1.5, 2.5], [-0.2, 1.55, 0.9], 42)] : [k(0, [-0.2, 1.4, 3.6], [-0.2, 1.45, 0.9], 50), k(sc.dur, [-0.2, 1.4, 3.1], [-0.2, 1.5, 0.9], 48)], lt); },
    ov(ctx, lt, p, sc) { stampT(ctx, 540, 400, 'AMAN', ease((lt - sc.wt('aman') + 0.05) / 0.25), 0.9, '#7ae582'); tag(ctx, 540, 560, 'Nggak naik · nggak turun', 'gold', fade(lt, sc.wt('Nggak')) * (1 - ease((lt - sc.wt('gaji') + 0.1) / 0.2)));
      stampT(ctx, 540, 600, 'KAYAK GAJI', ease((lt - sc.wt('gaji') + 0.05) / 0.25), 0.7, '#ffd23f'); } });

  // 3 · team B: you wasted the golden window (NS1 works best in the first days of fever)
  sc3({ id: 'b29', text: 'Yang milih tunggu tiga hari? Kalian buang waktu emas. Tes dengue paling jitu justru di hari-hari awal *demam*.',
    world(W, lt, tg, sc, cam) { studio(W, '#f4ece0');
      for (let i = 0; i < 3; i++) W.actor('tb' + i, i === 1 ? { ...TIMB, robe: '#e8762a' } : TIMB, SX + (i - 1) * 0.8, SZ + 0.5 - Math.abs(i - 1) * 0.25, { expr: lt > sc.wt('buang') ? (i === 1 ? 'cry' : 'worried') : 'calm', sweat: lt > sc.wt('buang') ? 0.8 : 0, hold: 'sign', signText: 'TIM B', armR: 0.62, armL: 0.62, signUp: 0 }, { y: SY + 0.02, dir: [0, 1], res: 512 });
      W.cam(cam, [k(0, [SX, SY + 1.0, SZ + 6.2], [SX, SY + 0.95, SZ], 54), k(sc.dur, [SX, SY + 1.0, SZ + 5.8], [SX, SY + 0.95, SZ], 53)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Tim B: 29%', 'gold', ease(lt / 0.25)); const a = fade(lt, sc.wt('tunggu')); if (a <= 0) return;
      ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 90, 360, 900, 350); ctx.globalAlpha = a; root.C3D.kicker(ctx, 130, 410, 'HARI DEMAM', 'gold');
      const gold = fade(lt, sc.wt('jitu')), wait = fade(lt, sc.wt('tunggu'));
      for (let i = 0; i < 7; i++) { const x = 130 + i * 118, y = 450, w = 100, h = 110; const inWin = i < 5;
        ctx.globalAlpha = a; ctx.fillStyle = inWin && gold > 0 ? `rgba(255,210,63,${0.25 + 0.65 * gold})` : 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill();
        if (inWin && gold > 0) { ctx.lineWidth = 5; ctx.strokeStyle = '#ffd23f'; ctx.stroke(); }
        ctx.font = '900 44px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = inWin && gold > 0.5 ? '#16161c' : '#fff'; ctx.fillText('H' + (i + 1), x + w / 2, y + h / 2 + 2);
        if (i < 3 && wait > 0) { ctx.globalAlpha = a * wait; ctx.font = '900 34px "DejaVu Sans", sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText('⏳', x + w / 2, y + h + 30); } }
      ctx.globalAlpha = a * gold; ctx.font = '800 36px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd23f'; ctx.fillText('Tes paling jitu: awal demam', 540, 668); ctx.restore();
      stampT(ctx, 540, 1270, 'WAKTU EMAS', ease((lt - sc.wt('emas') + 0.05) / 0.25) * (1 - ease((lt - sc.wt('jitu') + 0.1) / 0.2)), 0.6, '#ffd23f'); } });

  // 4 · at the Puskesmas: blood drawn again, but this one gives a receipt
  sc3({ id: 'puskes', text: 'Di Puskesmas, darah kamu diambil lagi. Bedanya sama nyamuk: yang ini ngasih *struk*.',
    world(W, lt, tg, sc, cam) { W.preset('puskesmas', lt, tg, { skip: ['kid', 'mom', 'dr'] }); const nz = lt > sc.wt('Bedanya') - 0.1;
      W.actor('kamu', KAMU, 0.05, PZ - 6.8, { expr: lt > sc.wt('diambil') ? 'worried' : 'calm', sweat: 0.6, flush: 0.4, armR: 0.9 }, { y: 0.02, dir: [0.6, -1], res: 640 });
      W.actor('nakes', NAKES, -0.9, PZ - 6.6, { expr: lt > sc.wt('struk') ? 'smile' : 'calm', hold: lt > sc.wt('struk') - 0.1 ? 'paper' : undefined, armR: 1.2, armL: 0.9 }, { y: 0.02, dir: [1, -0.3], res: 512 });
      if (nz) giant(W, 'nz', { evil: true }, [-0.4, 2.0 + Math.sin(tg * 5) * 0.06, PZ - 6.2], [0, 0.4, 0], 0.32);
      W.focus(0, PZ - 5, 12); W.cam(cam, [k(0, [-0.4, 1.25, PZ - 11.4], [-0.4, 1.1, PZ - 6.7], 54), k(sc.dur, [-0.4, 1.25, PZ - 10.9], [-0.4, 1.15, PZ - 6.7], 52)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Ambil darah lagi', 'red', fade(lt, sc.wt('darah')) * (1 - ease((lt - sc.wt('Bedanya') + 0.1) / 0.2))); tag(ctx, 540, 300, 'Nyamuk: ngambil doang', 'pink', fade(lt, sc.wt('nyamuk')) * (1 - ease((lt - sc.wt('struk') + 0.1) / 0.2)));
      const a = fade(lt, sc.wt('struk')); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(540, 470 + (1 - a) * 30); ctx.rotate(-0.05);
      ctx.fillStyle = '#fbfaf4'; ctx.beginPath(); ctx.moveTo(-230, -190); ctx.lineTo(230, -190); for (let i = 0; i <= 12; i++) ctx.lineTo(230 - i * 460 / 12, 190 - (i % 2) * 16); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#16161c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 46px "DejaVu Sans Mono", monospace'; ctx.fillText('STRUK', 0, -140); ctx.font = '700 30px "DejaVu Sans Mono", monospace';
      ctx.fillText('PUSKESMAS', 0, -92); ctx.fillText('- - - - - - - - - -', 0, -56); ctx.textAlign = 'left'; ctx.fillText('Darah   1 tabung', -190, -14); ctx.fillText('Cek     NS1 + DL', -190, 32); ctx.fillText('Hasil   nyusul', -190, 78); ctx.textAlign = 'center'; ctx.fillText('Terima kasih :)', 0, 134); ctx.restore(); } });

  // 5 · test 1: NS1 antigen (in the lab)
  sc3({ id: 'ns1', text: 'Pertama, tes NS satu. Ini nyari jejak protein si virus. Bisa ketauan dari hari pertama, sampai sekitar hari kelima *demam*.',
    world(W, lt, tg, sc, cam) { W.preset('lab', lt, tg, {});
      // the room floor sits at the terrain height and z-fights with the yard ground: lay a tiled floor just above it
      W.prop('labFloor', (L) => { const T = L.THREE, cv = document.createElement('canvas'); cv.width = cv.height = 256; const c = cv.getContext('2d'); c.fillStyle = '#d6dad6'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#b4bab6'; c.lineWidth = 4; c.strokeRect(2, 2, 252, 252);
        for (let i = 0; i < 260; i++) { const h = ((i * 9301 + 49297) % 233280) / 233280, q = ((i * 4093 + 7919) % 1000) / 1000; c.fillStyle = q > 0.5 ? 'rgba(120,128,124,.35)' : 'rgba(255,255,255,.4)'; c.fillRect(h * 256, q * 256, 2, 2); }
        const tx = new T.CanvasTexture(cv); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(10, 14); tx.colorSpace = T.SRGBColorSpace;
        const m = new T.Mesh(new T.PlaneGeometry(10.2, 14), new T.MeshStandardMaterial({ map: tx, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; const g = new T.Group(); g.add(m); return g; }, { pos: [70, 0.012, 3] }); W.actor('lbx', { robe: '#f4f4f0', outfit: 'robe', hat: 'kerudung', hatColor: '#c83a6a' }, 70.6, 0.4, { expr: lt > sc.wt('protein') ? 'smile' : 'calm', hold: 'paper', armR: 1.3 }, { y: 0.02, dir: [-0.3, 1], res: 640 });
      virusP(W, 'vlab', [69.6, 0.95 + Math.sin(tg * 3) * 0.05, 0.2], 0.55);
      W.focus(70, 0, 8); W.cam(cam, [k(0, [70.0, 1.2, 3.6], [70.1, 1.32, 0.2], 54), k(sc.dur, [70.1, 1.2, 3.2], [70.1, 1.36, 0.2], 50)], lt); },
    ov(ctx, lt, p, sc) { const a = fade(lt, sc.wt('NS')); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 100, 240, 880, 400); ctx.globalAlpha = a; root.C3D.kicker(ctx, 140, 295, 'TES 1 · NS1', 'gold');
      const b = fade(lt, sc.wt('Ini')); ctx.globalAlpha = a * b; ctx.font = '800 40px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('Nyari protein si virus', 140, 370);
      const c = fade(lt, sc.wt('ketauan')); ctx.globalAlpha = a * c; for (let i = 0; i < 7; i++) { const x = 140 + i * 114, on = i < 5 && lt > sc.wt('pertama', 1) + (i / 4) * Math.max(0.2, sc.wt('kelima') - sc.wt('pertama', 1)) - 0.1;
        ctx.fillStyle = on ? '#7ae582' : 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.roundRect(x, 430, 98, 80, 14); ctx.fill(); ctx.fillStyle = on ? '#16161c' : '#fff'; ctx.font = '900 36px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('H' + (i + 1), x + 49, 472); }
      ctx.fillStyle = '#7ae582'; ctx.font = '800 34px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Bisa terdeteksi: hari 1 – ±5', 540, 580); ctx.restore(); } });

  // 6 · result: positive; congratulations, no trophy
  sc3({ id: 'hasil', text: 'Hasilnya: positif. Selamat, kamu resmi positif dengue. Nggak ada *piala*.',
    world(W, lt, tg, sc, cam) { studio(W, '#f2e4ec'); const s = lt > sc.wt('Selamat') - 0.05;
      W.actor('kamu', KAMU, SX - 0.4, SZ + 0.3, { expr: lt > sc.wt('piala') ? 'frown' : s ? 'smug' : lt > sc.wt('positif') ? 'shock' : 'worried', armR: s && lt < sc.wt('piala') ? 2.4 : 0.4, armL: s && lt < sc.wt('piala') ? 2.3 : 0.3 }, { y: SY + 0.02, dir: [0.2, 1], res: 640 });
      virusP(W, 'vh', [SX + 0.75, SY + 0.02 + Math.abs(Math.sin(tg * 3)) * 0.1, SZ - 0.2], 0.9); if (s && lt < sc.wt('piala')) confetti(W, SX, SY, SZ, 100);
      W.cam(cam, [k(0, [SX + 0.15, SY + 1.35, SZ + 4.2], [SX + 0.15, SY + 1.3, SZ], 52), k(sc.dur, [SX + 0.15, SY + 1.4, SZ + 3.6], [SX + 0.15, SY + 1.35, SZ], 48)], lt); },
    ov(ctx, lt, p, sc) { const pa = ease((lt - sc.wt('positif') + 0.05) / 0.25); stampT(ctx, 540, 380, 'POSITIF', pa, 0.9, '#ff4a5a');
      tag(ctx, 540, 560, 'Resmi: pasien dengue', 'red', fade(lt, sc.wt('resmi'))); const t = fade(lt, sc.wt('piala')); if (t > 0) { ctx.save(); ctx.globalAlpha = t; ctx.font = '900 110px "DejaVu Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🏆', 540, 700); ctx.strokeStyle = '#ff4a5a'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(540, 700, 78, 0, Math.PI * 2); ctx.moveTo(485, 645); ctx.lineTo(595, 755); ctx.stroke(); ctx.restore(); } } });

  // 7 · test 2: platelets below the normal range
  sc3({ id: 'trombosit', text: 'Kedua, trombosit. Normalnya seratus lima puluh ribu, sampai empat ratus lima puluh ribu. Punya kamu? Seratus tiga puluh ribu. Turun. Kayak followers, abis bikin konten *jelek*.',
    world(W, lt, tg, sc, cam) { studio(W); const f = lt > sc.wt('followers') - 0.1;
      W.actor('kamu', KAMU, SX, SZ + 0.3, { expr: lt > sc.wt('jelek') ? 'cry' : lt > sc.wt('Seratus', 1) ? 'shock' : 'worried', hold: f ? 'hp' : undefined, armR: f ? 1.3 : 0.4 }, { y: SY + 0.02, dir: [0, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.45, SZ + 4.0], [SX, SY + 1.4, SZ], 52), k(sc.dur, [SX, SY + 1.45, SZ + 3.5], [SX, SY + 1.45, SZ], 48)], lt); },
    ov(ctx, lt, p, sc) { const a = ease(lt / 0.3), f = fade(lt, sc.wt('followers')); if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 100, 240, 880, 380); ctx.globalAlpha = a; root.C3D.kicker(ctx, 140, 295, 'TES 2 · TROMBOSIT', 'gold');
        const X0 = 150, X1 = 930, v2x = (v) => X0 + (v / 500) * (X1 - X0), n = fade(lt, sc.wt('Normalnya'), 0.5);
        ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.beginPath(); ctx.roundRect(X0, 400, X1 - X0, 56, 28); ctx.fill();
        if (n > 0) { ctx.globalAlpha = a * n; ctx.fillStyle = '#5ee07a'; ctx.fillRect(v2x(150), 400, (v2x(450) - v2x(150)) * fade(lt, sc.wt('Normalnya'), 1.4), 56); ctx.font = '800 30px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('150 rb', v2x(150), 366); ctx.globalAlpha = a * fade(lt, sc.wt('empat')); ctx.fillText('450 rb', v2x(450), 366); ctx.globalAlpha = a * n; ctx.fillStyle = '#16161c'; ctx.font = '900 30px Inter, sans-serif'; ctx.fillText('NORMAL', v2x(300), 429); }
        const m = fade(lt, sc.wt('Seratus', 1)); if (m > 0) { ctx.globalAlpha = a * m; const x = v2x(130); ctx.fillStyle = '#ff4a5a'; ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x - 22, 508); ctx.lineTo(x + 22, 508); ctx.closePath(); ctx.fill(); ctx.fillRect(x - 4, 392, 8, 72);
          ctx.font = '900 40px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('Kamu: 130 rb', x - 30, 552); ctx.globalAlpha = a * fade(lt, sc.wt('Turun')); ctx.fillStyle = '#ff6b6b'; ctx.fillText('⬇ TURUN', 680, 552); }
        ctx.restore(); }
      if (f > 0) { ctx.save(); ctx.globalAlpha = f; ctx.translate(0, (1 - f) * 20); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(300, 660, 480, 150, 28); ctx.fill(); ctx.fillStyle = '#16161c'; ctx.font = '700 32px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('Followers', 340, 705);
        const d = fade(lt, sc.wt('konten'), 0.8), v = Math.round(1200 - 260 * d); ctx.font = '900 54px Inter, sans-serif'; ctx.fillText(v >= 1000 ? (v / 1000).toFixed(2).replace('.', ',') + ' rb' : v + '', 340, 765); ctx.fillStyle = '#ff4a5a'; ctx.textAlign = 'right'; ctx.font = '900 54px "DejaVu Sans", sans-serif'; ctx.fillText('⬇', 740, 740); ctx.restore(); } } });

  // 8 · test 3: hematocrit (blood "thickness"); rising = plasma leaking
  sc3({ id: 'hematokrit', text: 'Ketiga, hematokrit. Ini ngukur seberapa kental darah kamu. Kalau naik, artinya cairan darah kamu mulai bocor keluar pembuluh. Inget-inget ini. *Penting*.',
    world(W, lt, tg, sc, cam) { studio(W, '#f4e8e8'); W.actor('kamu', KAMU, SX + 0.55, SZ + 0.3, { expr: lt > sc.wt('Inget') ? 'shock' : lt > sc.wt('bocor') ? 'worried' : 'calm', armR: 0.4, sweat: lt > sc.wt('bocor') ? 0.8 : 0 }, { y: SY + 0.02, dir: [-0.3, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.4, SZ + 4.2], [SX, SY + 1.35, SZ], 52), k(sc.dur, [SX, SY + 1.4, SZ + 3.8], [SX, SY + 1.4, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { const a = ease(lt / 0.3); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(-(1 - a) * 40, 0); ctx.restore(); panel(ctx, a, 70, 240, 940, 560); ctx.save(); ctx.globalAlpha = a; root.C3D.kicker(ctx, 110, 290, 'TES 3 · HEMATOKRIT', 'gold');
      const up = fade(lt, sc.wt('naik'), 1.4), tx = 150, ty = 350, tw = 140, th = 400; ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.beginPath(); ctx.roundRect(tx - 14, ty - 20, tw + 28, th + 40, [12, 12, 75, 75]); ctx.fill();
      const red = 0.42 + 0.16 * up, ry = ty + th * (1 - red); ctx.fillStyle = '#ffd87a'; ctx.beginPath(); ctx.roundRect(tx, ty + 60, tw, ry - ty - 60, 4); ctx.fill(); ctx.fillStyle = '#c8283a'; ctx.beginPath(); ctx.roundRect(tx, ry, tw, ty + th - ry, [0, 0, 70, 70]); ctx.fill();
      const lb = fade(lt, sc.wt('kental')); ctx.globalAlpha = a * lb; ctx.font = '800 38px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineWidth = 0.01; ctx.strokeStyle = 'rgba(0,0,0,0)';
      for (const [t, y, c] of [['Cairan (plasma)', (ty + 60 + ry) / 2, '#ffd87a'], ['Sel darah merah', (ry + ty + th) / 2, '#ff8a8a']]) { ctx.strokeText(t, tx + tw + 30, y); ctx.fillStyle = c; ctx.fillText(t, tx + tw + 30, y); }
      if (up > 0) { ctx.globalAlpha = a * up; ctx.font = '900 50px "DejaVu Sans", Inter, sans-serif'; ctx.strokeText('Hematokrit ⬆', tx + tw + 30, ty + 40); ctx.fillStyle = '#ff6b6b'; ctx.fillText('Hematokrit ⬆', tx + tw + 30, ty + 40); }
      const lk = fade(lt, sc.wt('bocor')); if (lk > 0) { for (let i = 0; i < 6; i++) { const q = (lt * 0.8 + i / 6) % 1; ctx.globalAlpha = a * lk * (1 - q); ctx.fillStyle = '#ffd87a'; ctx.beginPath(); ctx.ellipse(tx - 30 - q * 60, ty + 150 + i * 40 + q * 80, 12, 16, 0, 0, Math.PI * 2); ctx.fill(); } }
      ctx.restore(); stampT(ctx, 330, 960, 'INGET INI!', ease((lt - sc.wt('Inget') + 0.05) / 0.25), 0.7, '#ffd23f'); } });

  // 9 · doctor's orders: fluids, rest, repeat blood test tomorrow; daily monitoring
  sc3({ id: 'dokter', text: 'Dokter bilang: minum yang banyak, istirahat, dan cek darah lagi besok. Kamu dipantau tiap hari. Kayak mantan yang belum move *on*.',
    world(W, lt, tg, sc, cam) { W.preset('puskesmas', lt, tg, { skip: ['kid', 'mom', 'dr'] });
      W.actor('dok', DOK, 0.4, PZ - 6.6, { expr: lt > sc.wt('mantan') ? 'smug' : 'calm', talk: lt < sc.wt('besok') + 0.3, hold: 'paper', armR: 1.2 }, { y: 0.02, dir: [-1, -0.2], res: 640 });
      W.actor('kamu', KAMU, -0.6, PZ - 6.8, { expr: lt > sc.wt('mantan') ? 'frown' : 'worried', sweat: 0.6, flush: 0.4, armR: 0.3 }, { y: 0.02, dir: [1, -0.2], res: 640 });
      W.focus(0, PZ - 5, 12); W.cam(cam, [k(0, [-0.1, 1.25, PZ - 11.2], [-0.1, 1.1, PZ - 6.7], 54), k(sc.dur, [-0.1, 1.25, PZ - 10.7], [-0.1, 1.15, PZ - 6.7], 52)], lt); },
    ov(ctx, lt, p, sc) { const a = fade(lt, sc.wt('minum')) * (1 - ease((lt - sc.wt('dipantau') + 0.1) / 0.25)); if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 120, 240, 840, 330); ctx.globalAlpha = a; root.C3D.kicker(ctx, 160, 295, 'KATA DOKTER', 'green');
        [['minum', '💧  Minum yang banyak'], ['istirahat', '🛏  Istirahat'], ['cek', '🩸  Cek darah lagi besok']].forEach(([w, t], i) => { ctx.globalAlpha = a * fade(lt, sc.wt(w)); ctx.font = '800 42px "DejaVu Sans", Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(t, 160, 370 + i * 68); }); ctx.restore(); }
      tag(ctx, 540, 300, 'Dipantau tiap hari', 'gold', fade(lt, sc.wt('dipantau'))); stampT(ctx, 540, 470, 'BELUM MOVE ON', ease((lt - sc.wt('mantan') + 0.05) / 0.25), 0.55, '#ff8fc8'); } });

  // 10 · day 4: fever drops, feels fine, wants to play futsal (the trap)
  sc3({ id: 'hari4', text: 'Hari keempat. Tiba-tiba demamnya turun. Badan enteng. Kamu ngerasa sembuh. Bahkan pengen main *futsal*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 9, { meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] }); const fu = lt > sc.wt('futsal') - 0.15;
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: fu ? 'laugh' : lt > sc.wt('Badan') ? 'smile' : 'calm', armR: fu ? 2.4 : lt > sc.wt('sembuh') ? 1.6 : 0.3, armL: fu ? 2.2 : 0.3 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      if (fu) ball(W, [0.35, 0.18 + Math.abs(Math.sin(tg * 5)) * 0.5, 1.4]);
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.3, 4.0], [-0.2, 1.3, 0.9], 52), k(sc.dur, [-0.2, 1.3, 3.4], [-0.2, 1.35, 0.9], 50)], lt); },
    ov(ctx, lt, p, sc) { smallCard(ctx, ease(lt / 0.25) * (1 - ease((lt - sc.wt('demamnya') + 0.1) / 0.25)), 'Hari ke-4', 420);
      tag(ctx, 540, 300, '🌡 Demam turun', 'green', fade(lt, sc.wt('demamnya'))); tag(ctx, 540, 380, 'Badan enteng', 'green', fade(lt, sc.wt('Badan')));
      stampT(ctx, 540, 540, 'SEMBUH?', ease((lt - sc.wt('sembuh') + 0.05) / 0.25), 0.8, '#ffd23f'); } });

  // 11 · CTA: A back to work / B keep resting & monitored
  sc3({ id: 'pilih', pulse: (lt, sc) => (lt > sc.wt('Nyawa') - 0.1 ? 1 : 0), text: 'Pilihan kamu: A, udah sembuh, langsung masuk kerja. B, tetep istirahat, dan terus dipantau. Tulis A atau B di komen. Nyawa kamu masih tujuh puluh lima *persen*.',
    world(W, lt, tg, sc, cam) { W.time('night'); crowd(W, lt, tg); rame(W, 0.2, 1.6, 12, { night: true, meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] });
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('Tulis') ? 'worried' : 'smile', armR: 1.4 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.1, 4.6], [-0.2, 1.3, 0.8], 56), k(sc.dur, [-0.2, 1.1, 4.3], [-0.2, 1.3, 0.8], 54)], lt); },
    ov(ctx, lt, p, sc) { const card = (x, letter, l1, l2, col, a, hot) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, 470 + (1 - a) * 40); const s = 1 + hot * 0.05 * Math.max(0, Math.sin(lt * 7)); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-220, -190, 440, 380, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 170px Inter, sans-serif'; ctx.fillText(letter, 0, -60); ctx.font = '900 44px Inter, sans-serif'; ctx.fillText(l1, 0, 70); ctx.font = '700 32px Inter, sans-serif'; ctx.fillText(l2, 0, 125); ctx.restore(); };
      const ask = lt > sc.wt('Tulis') - 0.1 ? 1 : 0; card(295, 'A', 'MASUK KERJA', 'udah sembuh!', '#2a7ad8', fade(lt, sc.wt('udah')), ask); card(785, 'B', 'ISTIRAHAT', 'tetep dipantau', '#f28a2a', fade(lt, sc.wt('tetep')), ask);
      const c = fade(lt, sc.wt('Tulis')); if (c > 0) { ctx.save(); ctx.globalAlpha = c; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(190, 720, 700, 110, 55); ctx.fill(); ctx.fillStyle = '#16161c'; ctx.font = '900 54px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('💬 KETIK A / B DI KOMEN', 540, 778); ctx.restore(); } } });

  S.sfx = [{ scene: 'qc', at: 0, type: 'swell', dur: 2.5, gain: 0.3 }, { scene: 'qc', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'qc', word: 'tujuh', type: 'slideUp', gain: 0.6 }, { scene: 'qc', word: 'dua', type: 'slideUp', gain: 0.6 }, { scene: 'qc', word: 'kali', type: 'infoPop', gain: 1 }, { scene: 'qc', word: 'bener', type: 'chime', gain: 0.8 }, { scene: 'qc', word: 'bener', type: 'pops', gain: 0.6 },
    { scene: 'aman', word: 'aman', type: 'infoPop', gain: 1 }, { scene: 'aman', word: 'aman', type: 'slideUp', gain: 0.5 }, { scene: 'aman', word: 'Nggak', type: 'infoPop', gain: 1 }, { scene: 'aman', word: 'gaji', type: 'thump', gain: 0.8 },
    { scene: 'b29', at: 0.05, type: 'infoPop', gain: 1 }, { scene: 'b29', word: 'tunggu', type: 'infoCard', gain: 1 }, { scene: 'b29', word: 'emas', type: 'infoPop', gain: 1 }, { scene: 'b29', word: 'emas', type: 'scratch', gain: 0.4 }, { scene: 'b29', word: 'jitu', type: 'chime', gain: 0.6 },
    { scene: 'puskes', word: 'darah', type: 'infoPop', gain: 1 }, { scene: 'puskes', word: 'nyamuk', type: 'infoPop', gain: 1 }, { scene: 'puskes', word: 'Bedanya', type: 'zip', gain: 0.4 }, { scene: 'puskes', word: 'struk', type: 'infoCard', gain: 1 },
    { scene: 'ns1', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'ns1', word: 'jejak', type: 'infoPop', gain: 1 }, { scene: 'ns1', word: 'ketauan', type: 'infoPop', gain: 1 }, { scene: 'ns1', word: 'kelima', type: 'pops', gain: 0.5 },
    { scene: 'hasil', word: 'positif', type: 'thump', gain: 0.9 }, { scene: 'hasil', word: 'positif', type: 'infoPop', gain: 1 }, { scene: 'hasil', word: 'Selamat', type: 'pops', gain: 0.6 }, { scene: 'hasil', word: 'resmi', type: 'infoPop', gain: 1 }, { scene: 'hasil', word: 'piala', type: 'scratch', gain: 0.5 }, { scene: 'hasil', word: 'piala', type: 'infoPop', gain: 1 },
    { scene: 'trombosit', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'trombosit', word: 'Normalnya', type: 'slideUp', gain: 0.5 }, { scene: 'trombosit', word: 'Seratus', n: 1, type: 'infoPop', gain: 1 }, { scene: 'trombosit', word: 'Turun', type: 'slideDown', gain: 0.7 }, { scene: 'trombosit', word: 'followers', type: 'infoCard', gain: 1 }, { scene: 'trombosit', word: 'jelek', type: 'boing', gain: 0.5 },
    { scene: 'hematokrit', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'hematokrit', word: 'kental', type: 'infoPop', gain: 1 }, { scene: 'hematokrit', word: 'naik', type: 'slideUp', gain: 0.6 }, { scene: 'hematokrit', word: 'naik', type: 'infoPop', gain: 1 }, { scene: 'hematokrit', word: 'bocor', type: 'pop', gain: 0.6 }, { scene: 'hematokrit', word: 'Inget', type: 'thump', gain: 0.8 }, { scene: 'hematokrit', word: 'Inget', type: 'infoPop', gain: 1 },
    { scene: 'dokter', word: 'minum', type: 'infoCard', gain: 1 }, { scene: 'dokter', word: 'istirahat', type: 'infoPop', gain: 1 }, { scene: 'dokter', word: 'cek', type: 'infoPop', gain: 1 }, { scene: 'dokter', word: 'dipantau', type: 'infoPop', gain: 1 }, { scene: 'dokter', word: 'mantan', type: 'infoPop', gain: 1 }, { scene: 'dokter', word: 'mantan', type: 'boing', gain: 0.5 },
    { scene: 'hari4', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'hari4', word: 'demamnya', type: 'infoPop', gain: 1 }, { scene: 'hari4', word: 'Badan', type: 'infoPop', gain: 1 }, { scene: 'hari4', word: 'sembuh', type: 'infoPop', gain: 1 }, { scene: 'hari4', word: 'futsal', type: 'boing', gain: 0.6 },
    { scene: 'pilih', word: 'udah', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'tetep', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'Tulis', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'Nyawa', type: 'slideDown', gain: 0.5 }];
  S.music.mood = { qc: 'light', aman: 'light', b29: 'light', puskes: 'calm', ns1: 'calm', hasil: 'tense', trombosit: 'tense', hematokrit: 'tense', dokter: 'calm', hari4: 'light', pilih: 'tense' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
