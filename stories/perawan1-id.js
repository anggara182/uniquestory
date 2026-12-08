/* =========================================================================
 * stories/perawan1-id.js — seri "KAMU YANG MILIH: Kamu vs Mitos Perawan", Episode 1 "Segel" (3D, ~77 s) · set gang
 * Female narrator (ElevenLabs "Cikal Bakal", eleven_v4, one take, atempo 1.2). HUD bar = WARAS (sanity), starts at 100 %.
 * Facts (ACOG / RCOG patient info on the hymen; WHO, UN Women & OHCHR 2018 "Eliminating virginity testing"):
 *  - the hymen is a thin fold of tissue at the vaginal opening; it is NOT a seal: it normally has an opening (menstrual blood
 *    must pass); a fully closed (imperforate) hymen is a rare anomaly that needs medical care.
 *  - shapes vary from birth (annular/ring, crescentic, thin/minimal, ...); the tissue is elastic and can stretch.
 *  - many people do not bleed at first intercourse; bleeding or not proves nothing.
 *  - "virginity testing" has no scientific merit (WHO et al. 2018) — the CTA (A: go along with the test / B: refuse, ask a
 *    doctor) is answered in Ep2 (WHO 2018; TNI AD stopped virginity tests for female recruits in 2021).
 *  - tone: the jokes target the myth, never the woman; abstract symbols only (ring, rubber band, bottle cap), no anatomy.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'perawan1-id', lang: 'id', title: 'Kamu vs Mitos Perawan · Ep 1',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['perawan1-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    // reference look: a short line of words, the spoken word on a yellow box
    caption: { mode: 'swap', karaoke: true, size: 62, y: 0.78, lead: 0.1, chunk: 4, chunkChars: 24, stroke: 0.14, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.5, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.2 }, light: null,
    post: { tags: ['#kesehatanreproduksi', '#mitos', '#kamuyangmilih', '#edukasi', '#perempuan'], caption: 'KAMU YANG MILIH · Kamu vs Mitos Perawan, Episode 1 🎀\n\nKatanya badan cewek ada \"segel\"-nya. Faktanya: selaput dara itu bukan segel, bentuknya beda-beda dari lahir, elastis, dan banyak perempuan nggak berdarah waktu pertama kali.\n\nBesoknya tante nyuruh kamu tes keperawanan. Kamu pilih:\nA: ikut aja, biar aman\nB: tolak dulu, tanya ke dokter\n\nTulis A atau B di komen 👇\n\n(Edukasi kesehatan reproduksi, bukan pengganti konsultasi dokter.)\n\n#edukasiseks #kesehatanreproduksi #mitos #kamuyangmilih #perempuan #edukasi #animasi #faktaunik #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.2 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };

  // ---- HUD: the NYAWA (life) bar of the series, top-left, from the moment it is introduced ----
  const hud = (ctx, lt, a = 1, pulse = 0, v = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const x = 56, y = 120, w = 420, h = 92; const s = 1 + pulse * 0.08 * Math.max(0, Math.sin(lt * 9)); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-(x + w / 2), -(y + h / 2));
    ctx.fillStyle = 'rgba(12,12,18,.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
    ctx.save(); ctx.translate(x + 50, y + 48); ctx.scale(1.6, 1.6); ctx.fillStyle = '#ff4a5a'; ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-18, -2, -12, -18, 0, -8); ctx.bezierCurveTo(12, -18, 18, -2, 0, 10); ctx.fill(); ctx.restore();
    ctx.font = '900 30px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText('WARAS', x + 88, y + 30);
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
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); }, overlay(ctx, lt, p, sc) { if (o.ov) o.ov(ctx, lt, p, sc); if (o.hud !== false) hud(ctx, lt, o.hudA ? o.hudA(lt, sc) : 1, o.pulse ? o.pulse(lt, sc) : 0, o.life ? o.life(lt, sc) : 1); } });

  // ---- cast & dressing ----
  const KAMU = { robe: '#e8577a', outfit: 'dress', hair: 'bob', hairColor: '#1a1418' }; // the viewer: a 24-year-old bride-to-be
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

  const TANTE = { robe: '#7a3aa8', outfit: 'dress', hat: 'kerudung', hatColor: '#2a8a7a' };
  const NENEK = { robe: '#5a4a6a', outfit: 'dress', hat: 'kerudung', hatColor: '#f4f4f0' };
  const KEBAYA = { ...KAMU, robe: '#f4e2c8', trim: '#d8b048' };
  const fade = (lt, t0, d = 0.3) => ease((lt - t0 + 0.1) / d);
  const out = (lt, t0, d = 0.2) => 1 - ease((lt - t0 + 0.1) / d);
  const confetti = (W, cx, cy, cz, n = 140) => W.fx((fx, t, hh) => { for (let i = 0; i < n; i++) { const q = (t * 0.35 + hh(i * 1.3)) % 1; fx.put(cx + (hh(i * 2.1) - 0.5) * 5, cy + 3.2 - q * 3.2, cz + (hh(i * 3.7) - 0.5) * 3, 0.05, 0.9, ['#ff6b6b', '#ffd166', '#5ec8ff', '#7ae582', '#ff8fc8'][i % 5]); } });
  // giant soy-sauce bottle: the "seal" myth; its cap pops off (cap is a separate prop)
  const kecap = (W, pos, s) => W.prop('kecap', (L) => { const T = L.THREE, g = new T.Group(); const glass = new T.MeshStandardMaterial({ color: '#2a1408', roughness: 0.15, metalness: 0.1 });
      const body = new T.Mesh(new T.CylinderGeometry(0.42, 0.45, 1.6, 28), glass); body.position.y = 0.8; const sh = new T.Mesh(new T.CylinderGeometry(0.16, 0.42, 0.5, 28), glass); sh.position.y = 1.85; const nk = new T.Mesh(new T.CylinderGeometry(0.15, 0.16, 0.35, 20), glass); nk.position.y = 2.27; g.add(body, sh, nk);
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const c = cv.getContext('2d'); c.fillStyle = '#f2d24a'; c.fillRect(0, 0, 512, 256); c.fillStyle = '#c8282a'; c.fillRect(0, 0, 512, 46); c.fillRect(0, 210, 512, 46); c.fillStyle = '#16161c'; c.font = 'bold 64px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('KECAP', 256, 132);
      const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; const lab = new T.Mesh(new T.CylinderGeometry(0.455, 0.455, 0.75, 28, 1, true, -Math.PI * 0.55, Math.PI * 1.1), new T.MeshStandardMaterial({ map: tx, roughness: 0.6 })); lab.position.y = 0.85; g.add(lab); return g; }, { pos, scale: s });
  const tutup = (W, pos, rot, s) => W.prop('tutup', (L) => { const T = L.THREE, g = new T.Group(); const m = new T.MeshStandardMaterial({ color: '#d8282a', roughness: 0.3, metalness: 0.4 });
      const cp = new T.Mesh(new T.CylinderGeometry(0.19, 0.19, 0.14, 24), m); g.add(cp); for (let i = 0; i < 18; i++) { const r = new T.Mesh(new T.BoxGeometry(0.03, 0.14, 0.04), m); const a = i / 18 * Math.PI * 2; r.position.set(Math.cos(a) * 0.195, 0, Math.sin(a) * 0.195); r.rotation.y = -a; g.add(r); } return g; }, { pos, rot, scale: s });
  const karet = (W, pos, sx, s) => W.prop('karet', (L) => { const T = L.THREE, g = new T.Group(); const t = new T.Mesh(new T.TorusGeometry(0.55, 0.07, 14, 48), new T.MeshStandardMaterial({ color: '#ff7a9a', roughness: 0.45 })); g.add(t); return g; }, { pos, scale: [s * sx, s / Math.sqrt(sx), s] });
  const pelaminan = (W, pos, s = 0.85) => W.prop('pelam', (L) => L.GAG.pelaminan(), { pos, scale: s });
  // abstract icons (never anatomy): ring with an opening, crescent, thin ring, fingerprint
  const ring = (ctx, x, y, r, a, kind = 'ring') => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.fillStyle = '#ff8fb0'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
    if (kind === 'ring') { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2, true); ctx.fill('evenodd'); ctx.stroke(); }
    else if (kind === 'moon') { ctx.beginPath(); ctx.ellipse(0, 0, r, r, 0, 0, Math.PI * 2); ctx.ellipse(0, -r * 0.28, r * 0.62, r * 0.66, 0, 0, Math.PI * 2, true); ctx.fill('evenodd'); ctx.stroke(); }
    else if (kind === 'thin') { ctx.lineWidth = r * 0.12; ctx.strokeStyle = '#ff8fb0'; ctx.setLineDash([r * 0.22, r * 0.14]); ctx.beginPath(); ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); }
    else if (kind === 'finger') { ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 5; for (let i = 1; i <= 6; i++) { ctx.beginPath(); ctx.ellipse(0, r * 0.1, r * 0.16 * i, r * 0.2 * i, 0, Math.PI * (1.05 + i * 0.02), Math.PI * (2.95 - i * 0.03)); ctx.stroke(); } }
    ctx.restore(); };
  const label = (ctx, x, y, t, a, col = '#fff', size = 36) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = `800 ${size}px "DejaVu Sans", Inter, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(t, x, y); ctx.restore(); };

  // 1 · hook: the body has a "seal", like a soy-sauce bottle cap; once opened... busted
  sc3({ id: 'hook', hud: false, text: 'Katanya, badan cewek ada segelnya. Kayak tutup botol kecap. Sekali dibuka... *ketauan*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 1, { meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.4] }); const pop = clamp((lt - sc.wt('ketauan') + 0.1) / 1.2);
      kecap(W, [0.7, 0.02, -0.5], 1.15); const cy = 2.73 + (pop > 0 ? Math.sin(pop * Math.PI * 0.8) * 0.9 : 0); tutup(W, [0.7 - pop * 0.5, cy, -0.5 + pop * 0.8], [pop * 9, pop * 4, pop * 3], 1.15);
      W.actor('kamu', KAMU, -0.85, 0.9, { expr: pop > 0 ? 'shock' : lt > sc.wt('tutup') ? 'worried' : 'calm', armR: pop > 0 ? 2.4 : 0.4, armL: pop > 0 ? 2.3 : 0.3 }, { y: 0.02, dir: [0.3, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.05, 1.35, 6.4], [-0.05, 1.6, -0.2], 56), k(sc.dur, [-0.05, 1.35, 5.8], [-0.05, 1.65, -0.2], 54)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Katanya: badan cewek ada "segel"', 'pink', fade(lt, sc.wt('segelnya')) * out(lt, sc.wt('ketauan')));
      speed(ctx, ease((lt - sc.wt('ketauan') + 0.05) / 0.15), lt); stampT(ctx, 540, 420, 'KETAUAN?!', ease((lt - sc.wt('ketauan') + 0.05) / 0.25), 0.8, '#ff8fc8'); } });

  // 2 · series intro: you are the woman, 24, getting married next month
  sc3({ id: 'seri', hudA: (lt, sc) => fade(lt, sc.wt('cewek')), text: 'Ini Kamu Yang Milih. Kamu cewek, dua puluh empat tahun, nikah bulan *depan*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 2, { meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.4] }); pelaminan(W, [-0.2, 0.02, -2.6], 0.8);
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('nikah') ? 'laugh' : 'smile', armR: lt > sc.wt('nikah') ? 1.6 : 0.4, armL: 0.3 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.3, 4.8], [-0.2, 1.5, 0.2], 54), k(sc.dur, [-0.2, 1.3, 4.0], [-0.2, 1.5, 0.2], 52)], lt); },
    ov(ctx, lt, p, sc) { title(ctx, ease(lt / 0.3) * out(lt, sc.wt('Kamu', 1)), 'SERI BARU', 'KAMU YANG MILIH', 470);
      const pa = fade(lt, sc.wt('Kamu', 1)); pointer(ctx, lt, -0.2, 1.72, 0.9, pa);
      tag(ctx, 540, 300, '24 tahun · nikah bulan depan', 'gold', fade(lt, sc.wt('nikah'))); } });

  // 3 · fitting the kebaya: auntie whispers the "must bleed" rule next to a giant wedding stage
  sc3({ id: 'tante', text: 'Lagi fitting kebaya, tante kamu bisik: malam pertama harus berdarah ya. Kalau nggak, keluarga cowok bisa *curiga*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 3, { meja: [-2.4, 0.02, 2.4], krj: [2.3, 0.02, 2.4] }); pelaminan(W, [-0.2, 0.02, -2.2], 0.85); const wh = lt > sc.wt('bisik') - 0.1;
      W.actor('kamu', KEBAYA, -0.75, 0.9, { expr: lt > sc.wt('curiga') ? 'shock' : wh ? 'worried' : 'smile', armR: 0.3, armL: 0.3 }, { y: 0.02, dir: [0.2, 1], res: 640 });
      W.actor('tante', TANTE, 0.0, 0.75, { expr: lt > sc.wt('curiga') ? 'smug' : 'talk', talk: wh, lean: wh ? 0.2 : 0, armR: wh ? 1.5 : 0.3, say: wh && lt < sc.wt('Kalau') ? 'Harus berdarah!' : undefined }, { y: 0.02, dir: [-1, 0.3], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.4, 5.0], [-0.2, 1.45, 0.4], 52), k(sc.dur, [-0.2, 1.4, 4.5], [-0.2, 1.5, 0.4], 50)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Fitting kebaya', 'gold', ease(lt / 0.25) * out(lt, sc.wt('bisik'))); tag(ctx, 540, 300, 'Kata tante: malam pertama harus berdarah', 'red', fade(lt, sc.wt('malam')));
      stampT(ctx, 540, 460, 'CURIGA?!', ease((lt - sc.wt('curiga') + 0.05) / 0.25), 0.7, '#ff6b6b'); } });

  // 4 · cold sweat over "a single thin layer of tissue"
  sc3({ id: 'dingin', pulse: (lt, sc) => (lt > sc.wt('keringet') - 0.1 && lt < sc.wt('keringet') + 1.4 ? 1 : 0), life: (lt, sc) => 1 - 0.04 * Math.max(0, Math.sin(lt * 14)) * (lt > sc.wt('keringet') && lt < sc.wt('Padahal') ? 1 : 0), text: 'Kamu langsung keringet dingin. Padahal yang diributin cuma selembar jaringan *tipis*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 3, { meja: [-2.4, 0.02, 2.4], krj: [2.3, 0.02, 2.4] }); pelaminan(W, [-0.2, 0.02, -2.2], 0.85);
      W.actor('kamu', KEBAYA, -0.65, 0.9, { expr: lt > sc.wt('Padahal') ? 'frown' : 'shock', sweat: 1, flush: 0.5, armR: lt > sc.wt('Padahal') ? 0.3 : 2.3, armL: lt > sc.wt('Padahal') ? 0.3 : 2.2 }, { y: 0.02, dir: [0.2, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.65, 1.5, 2.7], [-0.65, 1.55, 0.9], 44), k(sc.dur, [-0.65, 1.5, 2.4], [-0.65, 1.55, 0.9], 42)], lt); },
    ov(ctx, lt, p, sc) { speed(ctx, ease((lt - sc.wt('keringet') + 0.05) / 0.15) * out(lt, sc.wt('Padahal')), lt); tag(ctx, 540, 300, 'Cuma selembar jaringan tipis', 'pink', fade(lt, sc.wt('selembar'))); } });

  // 5 · chapter: meet the "seal"
  sc3({ id: 'bab', text: 'Oke, kenalan dulu sama si segel ini. Namanya, selaput *dara*.',
    world(W, lt, tg, sc, cam) { studio(W, '#f6e6ee'); W.actor('kamu', KAMU, SX + 0.7, SZ + 0.3, { expr: lt > sc.wt('dara') ? 'smile' : 'calm', armR: 1.3 }, { y: SY + 0.02, dir: [-0.3, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.4, SZ + 5.0], [SX, SY + 1.3, SZ], 52), k(sc.dur, [SX, SY + 1.4, SZ + 4.4], [SX, SY + 1.35, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { title(ctx, ease(lt / 0.3), 'BAB 1', 'Si "segel"', 470); ring(ctx, 330, 1000, 130, fade(lt, sc.wt('selaput'))); label(ctx, 330, 1190, 'Selaput dara', fade(lt, sc.wt('selaput')), '#fff', 44); } });

  // 6 · not a seal: a thin fold of tissue with an opening (otherwise where would period blood go?)
  sc3({ id: 'segel', text: 'Faktanya, dia bukan segel. Dia lipatan jaringan tipis di pintu masuk vagina. Dan normalnya, dia punya lubang. Kalau ketutup rapat, darah haid kamu mau keluar lewat *mana*?',
    world(W, lt, tg, sc, cam) { studio(W, '#f6e6ee'); W.actor('kamu', KAMU, SX + 0.75, SZ + 0.3, { expr: lt > sc.wt('mana') ? 'smug' : lt > sc.wt('haid') ? 'worried' : 'calm', armR: lt > sc.wt('mana') ? 1.6 : 0.4 }, { y: SY + 0.02, dir: [-0.3, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.15, SZ + 5.0], [SX, SY + 1.15, SZ], 52), k(sc.dur, [SX, SY + 1.15, SZ + 4.6], [SX, SY + 1.15, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { const a = ease(lt / 0.3); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 90, 240, 900, 560); ctx.restore();
      stampT(ctx, 540, 420, 'BUKAN SEGEL', ease((lt - sc.wt('bukan') + 0.05) / 0.25) * out(lt, sc.wt('lipatan')), 0.7, '#ff6b6b');
      const r = fade(lt, sc.wt('lipatan')); ring(ctx, 330, 500, 140, r); label(ctx, 330, 690, 'Lipatan jaringan tipis', r, '#fff', 34);
      const h = fade(lt, sc.wt('lubang')); if (h > 0) { ctx.save(); ctx.globalAlpha = h; ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(330, 500, 70, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); label(ctx, 720, 450, '✓ Normalnya', h, '#7ae582', 44); label(ctx, 720, 510, 'ada lubangnya', h, '#7ae582', 44); }
      const d = fade(lt, sc.wt('haid')); if (d > 0) { const q = (lt * 0.9) % 1; ctx.save(); ctx.globalAlpha = d; for (let i = 0; i < 3; i++) { const y = 380 + ((q + i / 3) % 1) * 260; ctx.fillStyle = '#e83a4a'; ctx.beginPath(); ctx.ellipse(330, y, 13, 18, 0, 0, Math.PI * 2); ctx.fill(); } ctx.restore(); label(ctx, 720, 600, 'Darah haid', d, '#ff8a8a', 40); label(ctx, 720, 652, 'lewat sini ⬅', d, '#ff8a8a', 40); } } });

  // 7 · shapes differ from birth, like fingerprints
  sc3({ id: 'bentuk', text: 'Bentuknya beda-beda dari lahir. Ada yang kayak cincin. Ada yang kayak bulan sabit. Ada yang tipis banget. Kayak sidik jari, nggak ada yang *sama*.',
    world(W, lt, tg, sc, cam) { studio(W, '#eae6f6'); W.actor('kamu', KAMU, SX, SZ + 0.3, { expr: lt > sc.wt('sidik') ? 'smile' : 'calm', armR: 0.4 }, { y: SY + 0.02, dir: [0, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.15, SZ + 5.2], [SX, SY + 1.1, SZ], 52), k(sc.dur, [SX, SY + 1.15, SZ + 4.8], [SX, SY + 1.1, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { const a = ease(lt / 0.3); if (a <= 0) return; panel(ctx, a, 70, 240, 940, 480); label(ctx, 540, 300, 'BEDA-BEDA DARI LAHIR', a, '#ffd23f', 38);
      [['cincin', 'ring', 'Cincin'], ['bulan', 'moon', 'Bulan sabit'], ['tipis', 'thin', 'Tipis banget']].forEach(([w, kind, t], i) => { const c = fade(lt, sc.wt(w, w === 'tipis' ? 0 : 0)); ring(ctx, 230 + i * 310, 470, 105, c, kind); label(ctx, 230 + i * 310, 640, t, c, '#fff', 36); });
      const f = fade(lt, sc.wt('sidik')); if (f > 0) { ctx.save(); ctx.globalAlpha = f; panel(ctx, f, 300, 760, 480, 150); ctx.restore(); ring(ctx, 400, 845, 90, f, 'finger'); label(ctx, 620, 835, 'Sidik jari', f, '#ffd23f', 40); }
      stampT(ctx, 540, 1000, 'NGGAK ADA YANG SAMA', ease((lt - sc.wt('sama') + 0.05) / 0.25), 0.5, '#7ae582'); } });

  // 8 · elastic: a giant rubber band stretching; not a paper seal that's void once torn
  sc3({ id: 'melar', text: 'Dan dia elastis, bisa melar. Bukan kertas segel yang sekali sobek langsung *hangus*.',
    world(W, lt, tg, sc, cam) { studio(W, '#f6e6ee'); const m = lt > sc.wt('melar') - 0.2 ? 1 + 0.55 * (0.5 - 0.5 * Math.cos((lt - sc.wt('melar')) * 4.2)) : 1;
      karet(W, [SX - 0.25, SY + 1.5, SZ - 0.3], m, 0.85); W.actor('kamu', KAMU, SX + 0.95, SZ + 0.3, { expr: lt > sc.wt('hangus') ? 'smug' : 'smile', armR: 1.4 }, { y: SY + 0.02, dir: [-0.4, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.3, SZ + 5.0], [SX, SY + 1.3, SZ], 52), k(sc.dur, [SX, SY + 1.3, SZ + 4.6], [SX, SY + 1.3, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Elastis · bisa melar', 'pink', fade(lt, sc.wt('elastis')));
      const c = fade(lt, sc.wt('kertas')); if (c > 0) { ctx.save(); ctx.globalAlpha = c; ctx.translate(470, 1230); ctx.rotate(0.04); ctx.fillStyle = '#fbfaf4'; ctx.beginPath(); ctx.roundRect(-210, -70, 420, 140, 12); ctx.fill(); ctx.strokeStyle = '#c8282a'; ctx.lineWidth = 6; ctx.setLineDash([16, 10]); ctx.strokeRect(-190, -52, 380, 104); ctx.setLineDash([]);
        ctx.fillStyle = '#c8282a'; ctx.font = '900 46px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SEGEL KERTAS', 0, 4); const x = fade(lt, sc.wt('Bukan')); ctx.strokeStyle = '#16161c'; ctx.lineWidth = 14; ctx.globalAlpha = c * x; ctx.beginPath(); ctx.moveTo(-190, -60); ctx.lineTo(190, 60); ctx.moveTo(190, -60); ctx.lineTo(-190, 60); ctx.stroke(); ctx.restore(); }
      stampT(ctx, 540, 450, 'NGGAK HANGUS', ease((lt - sc.wt('hangus') + 0.05) / 0.25), 0.6, '#7ae582'); } });

  // 9 · many don't bleed the first time: normal, not lying
  sc3({ id: 'darah', text: 'Terus, harus berdarah? Banyak perempuan nggak berdarah sama sekali waktu pertama kali. Itu normal. Bukan *bohong*.',
    world(W, lt, tg, sc, cam) { studio(W, '#e4f2e8'); W.actor('kamu', KAMU, SX, SZ + 0.3, { expr: lt > sc.wt('normal') ? 'laugh' : lt > sc.wt('Banyak') ? 'smile' : 'worried', armR: lt > sc.wt('normal') ? 2.3 : 0.4, armL: lt > sc.wt('normal') ? 2.2 : 0.3 }, { y: SY + 0.02, dir: [0, 1], res: 640 });
      if (lt > sc.wt('normal')) confetti(W, SX, SY, SZ, 90);
      W.cam(cam, [k(0, [SX, SY + 1.35, SZ + 4.2], [SX, SY + 1.35, SZ], 52), k(sc.dur, [SX, SY + 1.35, SZ + 3.8], [SX, SY + 1.4, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { const a = fade(lt, sc.wt('harus')); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 110, 240, 860, 300); ctx.globalAlpha = a; root.C3D.kicker(ctx, 150, 295, 'MALAM PERTAMA', 'pink');
      ctx.font = '800 42px "DejaVu Sans", Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ff8a8a'; ctx.fillText('✗  "Harus berdarah"', 150, 370); const x = fade(lt, sc.wt('Banyak'));
      if (x > 0) { ctx.strokeStyle = '#ff4a5a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(150, 372); ctx.lineTo(150 + 520 * x, 372); ctx.stroke(); ctx.globalAlpha = a * x; ctx.fillStyle = '#7ae582'; ctx.fillText('✓  Banyak yang nggak berdarah', 150, 460); } ctx.restore();
      stampT(ctx, 540, 640, 'NORMAL', ease((lt - sc.wt('normal') + 0.05) / 0.25), 0.7, '#7ae582'); tag(ctx, 540, 780, 'Bukan bohong', 'green', fade(lt, sc.wt('bohong'))); } });

  // 10 · auntie isn't evil: she learned it from her aunt; passed down like a rendang recipe
  sc3({ id: 'resep', text: 'Tante kamu jahat? Nggak juga. Tante diajarin gitu sama tantenya. Mitos turun-temurun, kayak resep *rendang*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, -1.6, 1.4, 7, { meja: [-0.2, 0.02, 2.4], krj: [-2.8, 0.02, 2.2] }); const nk = lt > sc.wt('tantenya') - 0.2;
      W.actor('tante', TANTE, -1.1, 0.9, { expr: lt > sc.wt('Nggak') ? 'smile' : 'calm', armR: 0.4 }, { y: 0.02, dir: [0.2, 1], res: 640 });
      if (nk) W.actor('nenek', NENEK, -1.8, 0.6, { expr: 'smile', talk: lt < sc.wt('Mitos'), lean: 0.15, armR: 1.4 }, { y: 0.02, dir: [1, 0.4], res: 640 });
      W.actor('kamu', KEBAYA, -0.15, 1.0, { expr: lt > sc.wt('rendang') ? 'laugh' : 'calm', armR: 0.3 }, { y: 0.02, dir: [-0.3, 1], res: 640 });
      W.focus(-1, 1, 12); W.cam(cam, [k(0, [-0.95, 1.35, 5.3], [-0.95, 1.4, 0.8], 52), k(sc.dur, [-0.95, 1.35, 4.8], [-0.95, 1.45, 0.8], 50)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Tante: korban mitos juga', 'gold', fade(lt, sc.wt('Nggak')) * out(lt, sc.wt('Mitos')));
      const c = fade(lt, sc.wt('Mitos')); if (c > 0) { ctx.save(); ctx.globalAlpha = c; ctx.translate(540, 470 + (1 - c) * 20); ctx.rotate(-0.03); ctx.fillStyle = '#fbf4e2'; ctx.beginPath(); ctx.roundRect(-300, -170, 600, 340, 18); ctx.fill(); ctx.strokeStyle = '#a8642a'; ctx.lineWidth = 6; ctx.stroke();
        ctx.fillStyle = '#5a3418'; ctx.font = 'italic 800 44px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Resep Turun-Temurun', 0, -110); ctx.font = '800 40px "DejaVu Sans", Inter, sans-serif'; ctx.textAlign = 'left';
        const r = fade(lt, sc.wt('rendang')); ctx.fillStyle = '#2a8a3a'; ctx.globalAlpha = c * r; ctx.fillText('✓  Rendang', -230, -20); ctx.fillStyle = '#c8282a'; ctx.fillText('✗  Mitos "segel"', -230, 60); ctx.restore(); } } });

  // 11 · next day: auntie comes back with the "virginity test" idea
  sc3({ id: 'besok', text: 'Tapi besoknya, tante dateng lagi. Bawa ide baru: kamu disuruh tes keperawanan, biar calon mertua *tenang*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 9, { meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.4] }); const t = clamp((lt - 0.1) / 1.6), tes = lt > sc.wt('tes') - 0.1;
      W.actor('tante', TANTE, 1.9 - t * 1.4, 0.7, { walk: t > 0 && t < 1, expr: tes ? 'smug' : 'smile', hold: tes ? 'sign' : undefined, signText: 'TES?', armR: tes ? 0.62 : 0.4, armL: tes ? 0.62 : 0.3 }, { y: 0.02, dir: t < 1 ? [-1, 0.2] : [-0.3, 1], res: 640 });
      W.actor('kamu', KAMU, -0.6, 0.9, { expr: tes ? 'shock' : 'worried', sweat: tes ? 1 : 0.3, armR: tes ? 2.3 : 0.3, armL: tes ? 2.2 : 0.3 }, { y: 0.02, dir: [0.4, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.05, 1.35, 4.4], [-0.05, 1.45, 0.6], 52), k(sc.dur, [-0.05, 1.35, 3.8], [-0.05, 1.5, 0.6], 50)], lt); },
    ov(ctx, lt, p, sc) { smallCard(ctx, ease(lt / 0.25) * out(lt, sc.wt('Bawa')), 'Besoknya…', 420); speed(ctx, ease((lt - sc.wt('tes') + 0.05) / 0.15) * out(lt, sc.wt('biar')), lt);
      tag(ctx, 540, 300, 'Biar calon mertua tenang', 'gold', fade(lt, sc.wt('calon'))); stampT(ctx, 540, 460, 'TES KEPERAWANAN?!', ease((lt - sc.wt('keperawanan') + 0.05) / 0.25), 0.5, '#ff6b6b'); } });

  // 12 · CTA: A go along with the test / B refuse first, ask a doctor
  sc3({ id: 'pilih', pulse: (lt, sc) => (lt > sc.wt('Kewarasan') - 0.1 ? 1 : 0), text: 'Pilihan kamu: A, ikut aja, biar aman. B, tolak dulu, tanya ke dokter. Tulis A atau B di komen. Kewarasan kamu masih seratus *persen*.',
    world(W, lt, tg, sc, cam) { W.time('night'); crowd(W, lt, tg); rame(W, 0.2, 1.6, 12, { night: true, meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] });
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('Tulis') ? 'worried' : 'calm', armR: 1.4 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.1, 4.6], [-0.2, 1.3, 0.8], 56), k(sc.dur, [-0.2, 1.1, 4.3], [-0.2, 1.3, 0.8], 54)], lt); },
    ov(ctx, lt, p, sc) { const card = (x, letter, l1, l2, col, a, hot) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, 470 + (1 - a) * 40); const s = 1 + hot * 0.05 * Math.max(0, Math.sin(lt * 7)); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-220, -190, 440, 380, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 170px Inter, sans-serif'; ctx.fillText(letter, 0, -60); ctx.font = '900 44px Inter, sans-serif'; ctx.fillText(l1, 0, 70); ctx.font = '700 32px Inter, sans-serif'; ctx.fillText(l2, 0, 125); ctx.restore(); };
      const ask = lt > sc.wt('Tulis') - 0.1 ? 1 : 0; card(295, 'A', 'IKUT AJA', 'biar aman', '#2a7ad8', fade(lt, sc.wt('ikut')), ask); card(785, 'B', 'TOLAK DULU', 'tanya ke dokter', '#f28a2a', fade(lt, sc.wt('tolak')), ask);
      const c = fade(lt, sc.wt('Tulis')); if (c > 0) { ctx.save(); ctx.globalAlpha = c; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(190, 720, 700, 110, 55); ctx.fill(); ctx.fillStyle = '#16161c'; ctx.font = '900 54px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('💬 KETIK A / B DI KOMEN', 540, 778); ctx.restore(); } } });

  S.sfx = [{ scene: 'hook', at: 0, type: 'swell', dur: 2.0, gain: 0.3 }, { scene: 'hook', word: 'segelnya', type: 'infoPop', gain: 1 }, { scene: 'hook', word: 'ketauan', type: 'pop', gain: 1 }, { scene: 'hook', word: 'ketauan', type: 'scratch', gain: 0.5 }, { scene: 'hook', word: 'ketauan', type: 'thump', gain: 0.8 },
    { scene: 'seri', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'seri', word: 'Kamu', n: 1, type: 'infoPop', gain: 1 }, { scene: 'seri', word: 'nikah', type: 'infoPop', gain: 1 }, { scene: 'seri', word: 'nikah', type: 'chime', gain: 0.5 },
    { scene: 'tante', at: 0.05, type: 'infoPop', gain: 1 }, { scene: 'tante', word: 'malam', type: 'infoPop', gain: 1 }, { scene: 'tante', word: 'curiga', type: 'thump', gain: 0.8 }, { scene: 'tante', word: 'curiga', type: 'infoPop', gain: 1 },
    { scene: 'dingin', word: 'keringet', type: 'scratch', gain: 0.5 }, { scene: 'dingin', word: 'selembar', type: 'infoPop', gain: 1 },
    { scene: 'bab', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'bab', at: 0.05, type: 'gong', gain: 0.35 }, { scene: 'bab', word: 'selaput', type: 'infoPop', gain: 1 },
    { scene: 'segel', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'segel', word: 'bukan', type: 'thump', gain: 0.7 }, { scene: 'segel', word: 'lipatan', type: 'infoPop', gain: 1 }, { scene: 'segel', word: 'lubang', type: 'infoPop', gain: 1 }, { scene: 'segel', word: 'haid', type: 'infoPop', gain: 1 },
    { scene: 'bentuk', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'bentuk', word: 'cincin', type: 'infoPop', gain: 1 }, { scene: 'bentuk', word: 'bulan', type: 'infoPop', gain: 1 }, { scene: 'bentuk', word: 'tipis', type: 'infoPop', gain: 1 }, { scene: 'bentuk', word: 'sidik', type: 'infoCard', gain: 1 }, { scene: 'bentuk', word: 'sama', type: 'chime', gain: 0.5 },
    { scene: 'melar', word: 'elastis', type: 'infoPop', gain: 1 }, { scene: 'melar', word: 'melar', type: 'boing', gain: 0.7 }, { scene: 'melar', word: 'kertas', type: 'infoCard', gain: 1 }, { scene: 'melar', word: 'hangus', type: 'infoPop', gain: 1 },
    { scene: 'darah', word: 'harus', type: 'infoCard', gain: 1 }, { scene: 'darah', word: 'Banyak', type: 'infoPop', gain: 1 }, { scene: 'darah', word: 'normal', type: 'pops', gain: 0.6 }, { scene: 'darah', word: 'normal', type: 'infoPop', gain: 1 }, { scene: 'darah', word: 'bohong', type: 'infoPop', gain: 1 },
    { scene: 'resep', word: 'Nggak', type: 'infoPop', gain: 1 }, { scene: 'resep', word: 'Mitos', type: 'infoCard', gain: 1 }, { scene: 'resep', word: 'rendang', type: 'infoPop', gain: 1 },
    { scene: 'besok', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'besok', word: 'tes', type: 'scratch', gain: 0.5 }, { scene: 'besok', word: 'keperawanan', type: 'thump', gain: 0.8 }, { scene: 'besok', word: 'keperawanan', type: 'infoPop', gain: 1 }, { scene: 'besok', word: 'calon', type: 'infoPop', gain: 1 },
    { scene: 'pilih', word: 'ikut', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'tolak', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'Tulis', type: 'infoCard', gain: 1 }];
  S.music.mood = { hook: 'tense', seri: 'light', tante: 'light', dingin: 'tense', bab: 'light', segel: 'calm', bentuk: 'light', melar: 'light', darah: 'light', resep: 'light', besok: 'tense', pilih: 'tense' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
