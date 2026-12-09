/* =========================================================================
 * stories/perawan2-id.js — seri "KAMU YANG MILIH: Kamu vs Mitos Perawan", Episode 2 "Tes" (3D, ~71 s) · set gang
 * Premise: Ep1's vote ended A (go along with the virginity test) 29 % vs B (refuse, ask a doctor) 71 % — correct; WARAS stays 100 %.
 * Facts:
 *  - WHO, UN Women & OHCHR, "Eliminating virginity testing: an interagency statement" (Oct 2018): virginity testing has no
 *    scientific merit or clinical indication — no examination can prove a history of intercourse; it is a human-rights violation
 *    and can cause physical and psychological harm (pain, humiliation, trauma); calls for it to be banned.
 *  - Indonesia: such tests were used in the selection of female military recruits (documented by Human Rights Watch); the Army
 *    (TNI AD, Chief of Staff Andika Perkasa) announced in 2021 that it no longer performs them.
 *  - CTA (fiance: "prove it on the wedding night" — A: stay silent, it'll be proven / B: talk now with the facts) is answered in Ep3
 *    (bleeding is not proof; communication & consent).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'perawan2-id', lang: 'id', title: 'Kamu vs Mitos Perawan · Ep 2',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['perawan2-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    // reference look: a short line of words, the spoken word on a yellow box
    caption: { mode: 'swap', karaoke: true, size: 62, y: 0.78, lead: 0.1, chunk: 4, chunkChars: 24, stroke: 0.14, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.5, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.2 }, light: null,
    post: { tags: ['#kesehatanreproduksi', '#mitos', '#kamuyangmilih', '#edukasi', '#perempuan'], caption: 'KAMU YANG MILIH · Kamu vs Mitos Perawan, Episode 2 🎀\n\nHasil voting Ep1: A 29% · B 71%. Kalian BENER ✅ Nggak ada pemeriksaan yang bisa membuktikan seseorang perawan atau nggak. WHO & badan PBB (2018): tes keperawanan nggak punya dasar ilmiah dan melanggar HAM. TNI AD menghapusnya tahun 2021.\n\nMalamnya calon suami chat: \"Nanti malam pertama buktiin ya.\" Kamu pilih:\nA: diem aja, nanti juga kebukti\nB: ajak ngobrol sekarang, kasih faktanya\n\nTulis A atau B di komen 👇\n\n(Edukasi kesehatan reproduksi, bukan pengganti konsultasi dokter.)\n\n#edukasiseks #kesehatanreproduksi #mitos #kamuyangmilih #perempuan #edukasi #animasi #faktaunik #reels' },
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

  const NAKES = { robe: '#f4f4f0', outfit: 'robe', hat: 'kerudung', hatColor: '#2a8a8a' };
  const DOK = { robe: '#f4f4f0', outfit: 'robe', hat: 'kerudung', hatColor: '#3a5ac8', glasses: true };
  const PRAJURIT = { robe: '#4a5a2a', outfit: 'uniform', hat: 'kerudung', hatColor: '#2e3a1a' };
  const TIMA = { ...KAMU, robe: '#2a7ad8' };
  const PZ = 27;
  const card = (ctx, a, x, y, w, h, fn, rot = 0) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y + (1 - a) * 24); ctx.rotate(rot); fn(ctx, w, h); ctx.restore(); };

  // 1 · quick count of Ep1's vote: A 29 % · B 71 % … the winner is right
  sc3({ id: 'qc', text: 'Hasil hitung cepat. A: dua puluh sembilan persen. B: tujuh puluh satu. Dan yang menang... *bener*.',
    world(W, lt, tg, sc, cam) { studio(W, '#f6e6ee'); const ok = lt > sc.wt('bener') - 0.05;
      W.actor('kamu', KAMU, SX, SZ + 0.2, { expr: ok ? 'laugh' : lt > sc.wt('menang') ? 'worried' : 'smug', armR: ok ? 2.4 : 0.4, armL: ok ? 2.3 : 0.3 }, { y: SY + 0.02, dir: [0, 1], res: 640 });
      if (ok) confetti(W, SX, SY, SZ);
      W.cam(cam, ok ? [k(0, [SX, SY + 1.45, SZ + 2.6], [SX, SY + 1.5, SZ], 46), k(sc.dur, [SX, SY + 1.45, SZ + 2.3], [SX, SY + 1.5, SZ], 44)] : [k(0, [SX, SY + 1.3, SZ + 5.6], [SX, SY + 1.2, SZ], 54), k(sc.dur, [SX, SY + 1.3, SZ + 4.6], [SX, SY + 1.25, SZ], 52)], lt); },
    ov(ctx, lt, p, sc) { const a = ease(lt / 0.3), ok = sc.wt('bener'); if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 30); panel(ctx, a, 110, 250, 860, 360); ctx.globalAlpha = a; ctx.font = '900 30px Inter, sans-serif'; const lw = ctx.measureText('● HITUNG CEPAT').width + 44; ctx.fillStyle = '#e83a3a'; ctx.beginPath(); ctx.roundRect(150, 280, lw, 48, 12); ctx.fill(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('● HITUNG CEPAT', 150 + lw / 2, 305);
        ctx.textAlign = 'left'; ctx.font = '700 30px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillText('Episode 1 · Tes keperawanan', 150 + lw + 22, 305);
        const qa = clamp((lt - sc.wt('dua') + 0.1) / 1.0), qb = clamp((lt - sc.wt('tujuh') + 0.1) / 1.0); bar(ctx, 250, 380, 660, 76, 0.29 * ease(qa), '#2a7ad8', 'A', Math.round(29 * ease(qa)) + '%'); bar(ctx, 250, 490, 660, 76, 0.71 * ease(qb), '#f28a2a', 'B', Math.round(71 * ease(qb)) + '%'); ctx.restore(); }
      tag(ctx, 540, 670, 'B menang: tolak dulu, tanya dokter', 'gold', fade(lt, sc.wt('menang')) * out(lt, ok)); stampT(ctx, 540, 700, 'BENER ✓', ease((lt - ok + 0.05) / 0.25), 0.9, '#7ae582'); } });

  // 2 · sanity safe; auntie still waiting on the porch with a folder
  sc3({ id: 'aman', pulse: (lt, sc) => (lt > sc.wt('aman') - 0.05 && lt < sc.wt('aman') + 1.2 ? 1 : 0), text: 'Kewarasan kamu aman. Tetap seratus persen. Tante? Masih nunggu di teras, bawa *map*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 2, { meja: [-2.4, 0.02, 2.4], krj: [2.3, 0.02, 2.4] }); const t = lt > sc.wt('Tante') - 0.1;
      W.actor('kamu', KAMU, -0.75, 0.9, { expr: t ? 'frown' : 'smug', armR: t ? 0.3 : 1.4 }, { y: 0.02, dir: [0.3, 1], res: 640 });
      W.actor('tante', TANTE, 0.35, 0.4, { expr: 'smile', hold: 'paper', armR: 1.2, lean: 0.1 }, { y: 0.02, dir: [-0.6, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.4, 4.8], [-0.2, 1.45, 0.5], 52), k(sc.dur, [-0.2, 1.4, 4.2], [-0.2, 1.5, 0.5], 50)], lt); },
    ov(ctx, lt, p, sc) { stampT(ctx, 540, 400, 'AMAN', ease((lt - sc.wt('aman') + 0.05) / 0.25) * out(lt, sc.wt('Tante')), 0.9, '#7ae582'); tag(ctx, 540, 300, 'Tante: masih nunggu', 'gold', fade(lt, sc.wt('Tante')));
      stampT(ctx, 540, 450, 'BAWA MAP', ease((lt - sc.wt('map') + 0.05) / 0.25), 0.6, '#ffd23f'); } });

  // 3 · the doctor: no examination can prove whether someone is a virgin
  sc3({ id: 'dokter', text: 'Kamu ke dokter, nanya soal tes itu. Jawabannya singkat: nggak ada pemeriksaan yang bisa buktiin seseorang perawan atau *nggak*.',
    world(W, lt, tg, sc, cam) { W.preset('puskesmas', lt, tg, { skip: ['kid', 'mom', 'dr'] });
      W.actor('dok', DOK, 0.4, PZ - 4.8, { expr: lt > sc.wt('singkat') ? 'calm' : 'smile', talk: lt > sc.wt('singkat') - 0.1, hold: 'paper', armR: 1.2 }, { y: 0.02, dir: [-1, -0.2], res: 640 });
      W.actor('kamu', KAMU, -0.6, PZ - 5.0, { expr: lt > sc.wt('nggak') ? 'shock' : 'worried', armR: 0.3 }, { y: 0.02, dir: [1, -0.2], res: 640 });
      W.focus(0, PZ - 4, 12); W.cam(cam, [k(0, [-0.1, 1.25, PZ - 8.1], [-0.1, 1.1, PZ - 4.9], 58), k(sc.dur, [-0.1, 1.25, PZ - 7.9], [-0.1, 1.15, PZ - 4.9], 56)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Nanya ke dokter', 'blue', ease(lt / 0.25) * out(lt, sc.wt('singkat')));
      card(ctx, fade(lt, sc.wt('pemeriksaan')), 540, 470, 0, 0, (c) => { panel(c, 1, -400, -170, 800, 300); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 36px "DejaVu Sans", Inter, sans-serif'; c.fillStyle = '#ffd23f'; c.fillText('KATA DOKTER', 0, -110); c.font = '900 48px "DejaVu Sans", Inter, sans-serif'; c.fillStyle = '#fff'; c.fillText('Nggak ada pemeriksaan', 0, -30); c.fillText('yang bisa membuktikan', 0, 35); c.fillStyle = '#ff8a8a'; c.fillText('perawan atau nggak', 0, 100); }); } });

  // 4 · why: shapes differ & tissue is elastic → the exam only guesses, like guessing a fritter's filling from outside
  sc3({ id: 'nebak', text: 'Kenapa? Inget episode kemarin. Bentuk selaput dara beda-beda dari lahir, dan dia elastis. Jadi pemeriksaan itu cuma nebak. Kayak nebak isi gorengan dari *luarnya*.',
    world(W, lt, tg, sc, cam) { studio(W, '#eae6f6'); const m = lt > sc.wt('elastis') - 0.2 && lt < sc.wt('Jadi') ? 1 + 0.5 * (0.5 - 0.5 * Math.cos((lt - sc.wt('elastis')) * 4.2)) : 1;
      if (lt > sc.wt('elastis') - 0.2 && lt < sc.wt('Jadi')) karet(W, [SX - 0.3, SY + 1.5, SZ - 0.3], m, 0.75);
      W.actor('kamu', KAMU, SX + 0.55, SZ + 0.3, { expr: lt > sc.wt('gorengan') ? 'smug' : 'calm', armR: lt > sc.wt('nebak') ? 1.5 : 0.4 }, { y: SY + 0.02, dir: [-0.4, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.3, SZ + 5.0], [SX, SY + 1.3, SZ], 52), k(sc.dur, [SX, SY + 1.3, SZ + 4.6], [SX, SY + 1.3, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Inget Ep 1', 'pink', ease(lt / 0.25) * out(lt, sc.wt('Jadi')));
      const b = fade(lt, sc.wt('Bentuk')) * out(lt, sc.wt('elastis')); if (b > 0) { panel(ctx, b, 90, 380, 900, 300); [['ring', 'Cincin'], ['moon', 'Bulan sabit'], ['thin', 'Tipis']].forEach(([kd, t], i) => { ring(ctx, 250 + i * 290, 500, 85, b, kd); label(ctx, 250 + i * 290, 630, t, b, '#fff', 32); }); }
      tag(ctx, 540, 380, 'Elastis · bisa melar', 'pink', fade(lt, sc.wt('elastis')) * out(lt, sc.wt('Jadi')));
      const g = fade(lt, sc.wt('nebak')); card(ctx, g, 540, 520, 0, 0, (c) => { panel(c, 1, -380, -200, 760, 420); c.fillStyle = '#c8822a'; c.beginPath(); for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2, r = 120 + (i % 2) * 18 + (i % 3) * 6; c.lineTo(Math.cos(an) * r * 1.3, -20 + Math.sin(an) * r * 0.7); } c.closePath(); c.fill(); c.fillStyle = '#a8621a'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(-90 + (i * 47) % 190, -40 + (i * 31) % 60, 12, 0, Math.PI * 2); c.fill(); }
        c.font = '900 120px Inter, sans-serif'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 10; c.strokeStyle = '#16161c'; c.strokeText('?', 0, -20); c.fillText('?', 0, -20); c.font = '800 38px "DejaVu Sans", Inter, sans-serif'; c.fillStyle = '#ffd23f'; c.fillText('Isinya apa? Nebak.', 0, 160); }); } });

  // 5 · WHO + UN agencies, 2018: no scientific basis, a human-rights violation
  sc3({ id: 'who', text: 'Dan ini bukan kata tante. Tahun dua ribu delapan belas, WHO bareng badan PBB lain bilang: tes keperawanan nggak punya dasar ilmiah. Dan itu pelanggaran hak *asasi*.',
    world(W, lt, tg, sc, cam) { studio(W, '#e2eef8'); W.actor('kamu', KAMU, SX + 0.55, SZ + 0.3, { expr: lt > sc.wt('pelanggaran') ? 'frown' : 'calm', armR: 0.4 }, { y: SY + 0.02, dir: [-0.3, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.35, SZ + 5.2], [SX, SY + 1.35, SZ], 52), k(sc.dur, [SX, SY + 1.35, SZ + 4.8], [SX, SY + 1.35, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Bukan kata tante', 'gold', ease(lt / 0.25) * out(lt, sc.wt('Tahun')));
      const a = fade(lt, sc.wt('Tahun')); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 90, 250, 900, 500); ctx.globalAlpha = a; root.C3D.kicker(ctx, 130, 305, '2018 · PERNYATAAN BERSAMA', 'blue');
      ctx.font = '900 54px Inter, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('WHO', 130, 385); ctx.font = '700 30px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.globalAlpha = a * fade(lt, sc.wt('badan')); ctx.fillText('+ UN Women + Kantor HAM PBB', 290, 388);
      ctx.font = '800 42px "DejaVu Sans", Inter, sans-serif'; ctx.globalAlpha = a * fade(lt, sc.wt('ilmiah')); ctx.fillStyle = '#ff8a8a'; ctx.fillText('✗  Nggak ada dasar ilmiah', 130, 490); ctx.globalAlpha = a * fade(lt, sc.wt('pelanggaran')); ctx.fillStyle = '#ffd23f'; ctx.fillText('⚠  Pelanggaran HAM', 130, 580);
      ctx.globalAlpha = a * fade(lt, sc.wt('asasi')); ctx.font = '700 30px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillText('→ harus dihentikan', 175, 650); ctx.restore(); } });

  // 6 · harms: pain, shame, trauma — for a test whose result is made up
  sc3({ id: 'efek', text: 'Efeknya? Bisa sakit, malu, sampai trauma. Buat tes yang hasilnya... *ngarang*.',
    world(W, lt, tg, sc, cam) { studio(W, '#f4e8e8'); W.actor('kamu', KAMU, SX, SZ + 0.3, { expr: lt > sc.wt('ngarang') ? 'frown' : lt > sc.wt('sakit') ? 'cry' : 'worried', sweat: 0.6, armR: 0.3 }, { y: SY + 0.02, dir: [0, 1], res: 640 });
      W.cam(cam, [k(0, [SX, SY + 1.45, SZ + 3.6], [SX, SY + 1.45, SZ], 50), k(sc.dur, [SX, SY + 1.45, SZ + 3.1], [SX, SY + 1.5, SZ], 48)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 270, 330, 'Sakit', 'red', fade(lt, sc.wt('sakit'))); tag(ctx, 540, 330, 'Malu', 'red', fade(lt, sc.wt('malu'))); tag(ctx, 810, 330, 'Trauma', 'red', fade(lt, sc.wt('trauma')));
      stampT(ctx, 540, 500, 'HASIL: NGARANG', ease((lt - sc.wt('ngarang') + 0.05) / 0.25), 0.6, '#ffd23f'); } });

  // 7 · Indonesia: once used in female military recruit selection; TNI AD stopped it in 2021
  sc3({ id: 'tni', text: 'Di Indonesia, tes kayak gini pernah dipakai buat seleksi calon prajurit perempuan. Tahun dua ribu dua puluh satu, TNI Angkatan Darat resmi *menghapusnya*.',
    world(W, lt, tg, sc, cam) { studio(W, '#e6ecdc'); const ok = lt > sc.wt('menghapusnya') - 0.1;
      for (let i = 0; i < 3; i++) W.actor('pr' + i, PRAJURIT, SX + (i - 1) * 0.85, SZ + 0.4 - Math.abs(i - 1) * 0.25, { expr: ok ? (i === 1 ? 'laugh' : 'smile') : 'worried', armR: ok && i === 1 ? 2.3 : 0.3, armL: ok && i === 1 ? 2.2 : 0.3 }, { y: SY + 0.02, dir: [0, 1], res: 512 });
      if (ok) confetti(W, SX, SY, SZ, 90);
      W.cam(cam, [k(0, [SX, SY + 1.1, SZ + 5.6], [SX, SY + 1.05, SZ], 52), k(sc.dur, [SX, SY + 1.1, SZ + 5.1], [SX, SY + 1.05, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Seleksi calon prajurit perempuan', 'gold', fade(lt, sc.wt('seleksi')) * out(lt, sc.wt('Tahun')));
      const a = fade(lt, sc.wt('Tahun')); card(ctx, a, 540, 440, 0, 0, (c) => { panel(c, 1, -380, -130, 760, 250); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 76px Inter, sans-serif'; c.fillStyle = '#ffd23f'; c.fillText('2021', 0, -50); c.font = '800 40px Inter, sans-serif'; c.fillStyle = '#fff'; c.fillText('TNI AD: tes keperawanan', 0, 30); c.fillStyle = '#7ae582'; c.fillText('DIHAPUS', 0, 82); });
      stampT(ctx, 540, 700, 'DIHAPUS ✓', ease((lt - sc.wt('menghapusnya') + 0.05) / 0.25), 0.6, '#7ae582'); } });

  // 8 · team A (29 %): no judgement, you just wanted family peace
  sc3({ id: 'tima', text: 'Yang milih A, dua puluh sembilan persen. Nggak apa-apa. Kalian cuma pengen keluarga *damai*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 5, { meja: [-2.4, 0.02, 2.4], krj: [2.3, 0.02, 2.4] }); const ok = lt > sc.wt('apa') - 0.1;
      for (let i = 0; i < 3; i++) W.actor('ta' + i, i === 1 ? { ...TIMA, robe: '#3a8ae8' } : TIMA, -0.2 + (i - 1) * 0.8, 0.9 - Math.abs(i - 1) * 0.25, { expr: ok ? 'smile' : 'worried', hold: 'sign', signText: 'TIM A', armR: 0.62, armL: 0.62, signUp: ok ? Math.abs(Math.sin(tg * 3 + i)) * 0.1 : 0 }, { y: 0.02, dir: [0, 1], res: 512 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.15, 5.6], [-0.2, 1.05, 0.6], 54), k(sc.dur, [-0.2, 1.15, 5.2], [-0.2, 1.05, 0.6], 52)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 300, 'Tim A: 29%', 'blue', ease(lt / 0.25)); stampT(ctx, 540, 450, 'NGGAK APA-APA', ease((lt - sc.wt('apa') + 0.05) / 0.25) * out(lt, sc.wt('Kalian')), 0.55, '#7ae582');
      tag(ctx, 540, 400, 'Niatnya: keluarga damai 🕊', 'green', fade(lt, sc.wt('damai'))); } });

  // 9 · that night: the fiance's chat — "prove it on the wedding night"
  sc3({ id: 'chat', text: 'Tapi malamnya, HP kamu bunyi. Calon suami chat: Sayang, kamu masih perawan kan? Nanti malam pertama buktiin *ya*.',
    world(W, lt, tg, sc, cam) { W.time('night'); crowd(W, lt, tg, { skip: ['tr0', 'an0', 'an1', 'an2', 'an3'] }); rame(W, 0.2, 1.6, 8, { night: true, meja: [-2.4, 0.02, 2.4], krj: [2.3, 0.02, 2.4] }); const hp = lt > sc.wt('HP') - 0.1;
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('buktiin') ? 'shock' : lt > sc.wt('perawan') ? 'frown' : hp ? 'smile' : 'calm', hold: hp ? 'hp' : undefined, armR: hp ? 1.3 : 0.3, sweat: lt > sc.wt('buktiin') ? 1 : 0 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.4, 3.4], [-0.2, 1.5, 0.9], 48), k(sc.dur, [-0.2, 1.45, 2.8], [-0.2, 1.55, 0.9], 44)], lt); },
    ov(ctx, lt, p, sc) { smallCard(ctx, ease(lt / 0.25) * out(lt, sc.wt('HP')), 'Malamnya…', 420);
      const a = fade(lt, sc.wt('Calon')); card(ctx, a, 540, 560, 0, 0, (c) => { c.fillStyle = '#16161c'; c.beginPath(); c.roundRect(-330, -330, 660, 640, 48); c.fill(); c.fillStyle = '#ece5dd'; c.beginPath(); c.roundRect(-306, -306, 612, 592, 32); c.fill();
        c.fillStyle = '#075e54'; c.beginPath(); c.roundRect(-306, -306, 612, 96, [32, 32, 0, 0]); c.fill(); c.fillStyle = '#fff'; c.font = '800 38px "DejaVu Sans", Inter, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Mas Calon 💍', -270, -258);
        const msg = (y, lines, t0) => { const m = fade(lt, t0); if (m <= 0) return; c.save(); c.globalAlpha = m; c.font = '700 34px "DejaVu Sans", Inter, sans-serif'; const w = Math.max(...lines.map((l) => c.measureText(l).width)) + 48, h = lines.length * 46 + 30; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-282, y, w, h, 20); c.fill(); c.fillStyle = '#16161c'; lines.forEach((l, i) => c.fillText(l, -258, y + 38 + i * 46)); c.restore(); };
        msg(-180, ['Sayang, kamu masih', 'perawan kan?'], sc.wt('Sayang')); msg(-20, ['Nanti malam pertama', 'buktiin ya 😘'], sc.wt('Nanti')); });
      speed(ctx, ease((lt - sc.wt('buktiin') + 0.05) / 0.15), lt); } });

  // 10 · CTA: A stay silent, it'll be "proven" / B talk now, give him the facts
  sc3({ id: 'pilih', pulse: (lt, sc) => (lt > sc.wt('Kewarasan') - 0.1 ? 1 : 0), text: 'Pilihan kamu: A, diem aja, nanti juga kebukti. B, ajak ngobrol sekarang, kasih faktanya. Tulis A atau B di komen. Kewarasan kamu masih seratus *persen*.',
    world(W, lt, tg, sc, cam) { W.time('night'); crowd(W, lt, tg); rame(W, 0.2, 1.6, 12, { night: true, meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] });
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('Tulis') ? 'worried' : 'calm', hold: 'hp', armR: 1.3 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.1, 4.6], [-0.2, 1.3, 0.8], 56), k(sc.dur, [-0.2, 1.1, 4.3], [-0.2, 1.3, 0.8], 54)], lt); },
    ov(ctx, lt, p, sc) { const cardAB = (x, letter, l1, l2, col, a, hot) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, 470 + (1 - a) * 40); const s = 1 + hot * 0.05 * Math.max(0, Math.sin(lt * 7)); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-220, -190, 440, 380, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 170px Inter, sans-serif'; ctx.fillText(letter, 0, -60); ctx.font = '900 44px Inter, sans-serif'; ctx.fillText(l1, 0, 70); ctx.font = '700 32px Inter, sans-serif'; ctx.fillText(l2, 0, 125); ctx.restore(); };
      const ask = lt > sc.wt('Tulis') - 0.1 ? 1 : 0; cardAB(295, 'A', 'DIEM AJA', 'nanti juga kebukti', '#2a7ad8', fade(lt, sc.wt('diem')), ask); cardAB(785, 'B', 'AJAK NGOBROL', 'kasih faktanya', '#f28a2a', fade(lt, sc.wt('ajak')), ask);
      const c = fade(lt, sc.wt('Tulis')); if (c > 0) { ctx.save(); ctx.globalAlpha = c; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(190, 720, 700, 110, 55); ctx.fill(); ctx.fillStyle = '#16161c'; ctx.font = '900 54px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('💬 KETIK A / B DI KOMEN', 540, 778); ctx.restore(); } } });

  S.sfx = [{ scene: 'qc', at: 0, type: 'swell', dur: 2.5, gain: 0.3 }, { scene: 'qc', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'qc', word: 'dua', type: 'slideUp', gain: 0.6 }, { scene: 'qc', word: 'tujuh', type: 'slideUp', gain: 0.6 }, { scene: 'qc', word: 'menang', type: 'infoPop', gain: 1 }, { scene: 'qc', word: 'bener', type: 'chime', gain: 0.8 }, { scene: 'qc', word: 'bener', type: 'pops', gain: 0.6 },
    { scene: 'aman', word: 'aman', type: 'infoPop', gain: 1 }, { scene: 'aman', word: 'aman', type: 'slideUp', gain: 0.5 }, { scene: 'aman', word: 'Tante', type: 'infoPop', gain: 1 }, { scene: 'aman', word: 'map', type: 'boing', gain: 0.5 }, { scene: 'aman', word: 'map', type: 'infoPop', gain: 1 },
    { scene: 'dokter', at: 0.05, type: 'infoPop', gain: 1 }, { scene: 'dokter', word: 'pemeriksaan', type: 'infoCard', gain: 1 }, { scene: 'dokter', word: 'nggak', type: 'thump', gain: 0.7 },
    { scene: 'nebak', at: 0.05, type: 'infoPop', gain: 1 }, { scene: 'nebak', word: 'Bentuk', type: 'infoCard', gain: 1 }, { scene: 'nebak', word: 'elastis', type: 'boing', gain: 0.6 }, { scene: 'nebak', word: 'elastis', type: 'infoPop', gain: 1 }, { scene: 'nebak', word: 'nebak', type: 'infoCard', gain: 1 }, { scene: 'nebak', word: 'luarnya', type: 'pop', gain: 0.8 },
    { scene: 'who', at: 0.05, type: 'infoPop', gain: 1 }, { scene: 'who', word: 'Tahun', type: 'infoCard', gain: 1 }, { scene: 'who', word: 'badan', type: 'infoPop', gain: 1 }, { scene: 'who', word: 'ilmiah', type: 'infoPop', gain: 1 }, { scene: 'who', word: 'pelanggaran', type: 'thump', gain: 0.7 }, { scene: 'who', word: 'pelanggaran', type: 'infoPop', gain: 1 }, { scene: 'who', word: 'asasi', type: 'infoPop', gain: 1 },
    { scene: 'efek', word: 'sakit', type: 'infoPop', gain: 1 }, { scene: 'efek', word: 'malu', type: 'infoPop', gain: 1 }, { scene: 'efek', word: 'trauma', type: 'infoPop', gain: 1 }, { scene: 'efek', word: 'ngarang', type: 'scratch', gain: 0.5 }, { scene: 'efek', word: 'ngarang', type: 'thump', gain: 0.8 },
    { scene: 'tni', word: 'seleksi', type: 'infoPop', gain: 1 }, { scene: 'tni', word: 'Tahun', type: 'infoCard', gain: 1 }, { scene: 'tni', word: 'menghapusnya', type: 'chime', gain: 0.6 }, { scene: 'tni', word: 'menghapusnya', type: 'infoPop', gain: 1 },
    { scene: 'tima', at: 0.05, type: 'infoPop', gain: 1 }, { scene: 'tima', word: 'apa', type: 'infoPop', gain: 1 }, { scene: 'tima', word: 'damai', type: 'infoPop', gain: 1 },
    { scene: 'chat', at: 0.05, type: 'infoCard', gain: 1 }, { scene: 'chat', word: 'HP', type: 'tick', gain: 0.8 }, { scene: 'chat', word: 'Calon', type: 'infoCard', gain: 1 }, { scene: 'chat', word: 'Sayang', type: 'pop', gain: 0.9 }, { scene: 'chat', word: 'Nanti', type: 'pop', gain: 0.9 }, { scene: 'chat', word: 'buktiin', type: 'scratch', gain: 0.5 }, { scene: 'chat', word: 'buktiin', type: 'thump', gain: 0.8 },
    { scene: 'pilih', word: 'diem', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'ajak', type: 'infoCard', gain: 1 }, { scene: 'pilih', word: 'Tulis', type: 'infoCard', gain: 1 }];
  S.music.mood = { qc: 'light', aman: 'light', dokter: 'calm', nebak: 'light', who: 'calm', efek: 'tense', tni: 'light', tima: 'light', chat: 'tense', pilih: 'tense' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
