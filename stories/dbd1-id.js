/* =========================================================================
 * stories/dbd1-id.js — seri "KAMU YANG MILIH: Kamu vs Nyamuk", Episode 1 "Kenapa Kamu yang Digigit?" (3D, ~89 s) · set gang
 * Interactive series: each episode ends on an A/B choice voted in the comments (Ep7 = finale, no choice).
 * Facts (WHO dengue fact sheet; CDC "Mosquito bites"; WHO Aedes aegypti vector notes):
 *  - only female mosquitoes bite: they need blood protein to develop eggs; males feed on nectar / plant sugar.
 *  - Aedes aegypti: black with white bands/markings; bites in the daytime, peaks early morning and late afternoon before dusk.
 *  - mosquitoes find people by exhaled CO2 (sensed from a distance), body heat, sweat & skin odour, and dark clothing.
 *  - Ae. aegypti often takes several partial blood meals from different people in one feeding cycle (multiple-host feeding).
 *  - dengue: symptoms 4–10 days after the bite; high fever (~40 °C) with headache, pain behind the eyes, muscle/joint pain.
 *  - choice at the end (paracetamol vs ibuprofen) is resolved in Ep2: WHO/CDC advise paracetamol and fluids; avoid
 *    NSAIDs (ibuprofen, aspirin) in suspected dengue because of bleeding risk. No dosing is given anywhere.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'dbd1-id', lang: 'id', title: 'Kamu vs Nyamuk · Ep 1',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['dbd1-id'],
    world3d: { set: 'gang', res: 0.667, bloom: 0.32, opts: {} },
    // reference look: a short line of words, the spoken word on a yellow box
    caption: { mode: 'swap', karaoke: true, size: 62, y: 0.78, lead: 0.1, chunk: 4, chunkChars: 24, stroke: 0.14, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.5, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.2 }, light: null,
    post: { tags: ['#dbd', '#nyamuk', '#kamuyangmilih', '#edukasi', '#kesehatan'],
      caption: 'KAMU YANG MILIH · Kamu vs Nyamuk, Episode 1 🦟\n\nKamu demam 39°C. Di laci ada dua obat. Pilih yang mana?\nA: ibuprofen\nB: parasetamol + banyak minum\n\nTulis A atau B di komen 👇 Pilihan terbanyak nentuin Episode 2.\n\n(Edukasi, bukan pengganti dokter. Demam tinggi? Periksa ke faskes.)\n\n#dbd #demamberdarah #nyamuk #kamuyangmilih #edukasi #kesehatan #animasi #faktaunik #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.1 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const ease = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };

  // ---- HUD: the NYAWA (life) bar of the series, top-left, from the moment it is introduced ----
  const hud = (ctx, lt, a = 1, pulse = 0) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const x = 56, y = 120, w = 420, h = 92; const s = 1 + pulse * 0.08 * Math.max(0, Math.sin(lt * 9)); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.translate(-(x + w / 2), -(y + h / 2));
    ctx.fillStyle = 'rgba(12,12,18,.72)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 22); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
    // heart
    ctx.save(); ctx.translate(x + 50, y + 48); ctx.scale(1.6, 1.6); ctx.fillStyle = '#ff4a5a'; ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-18, -2, -12, -18, 0, -8); ctx.bezierCurveTo(12, -18, 18, -2, 0, 10); ctx.fill(); ctx.restore();
    ctx.font = '900 30px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText('NYAWA', x + 88, y + 30);
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.roundRect(x + 88, y + 52, 300, 22, 11); ctx.fill(); ctx.fillStyle = '#5ee07a'; ctx.beginPath(); ctx.roundRect(x + 88, y + 52, 300, 22, 11); ctx.fill();
    ctx.font = '800 26px Inter, sans-serif'; ctx.textAlign = 'right'; ctx.fillStyle = '#fff'; ctx.fillText('100%', x + 388, y + 30); ctx.restore(); };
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
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); }, overlay(ctx, lt, p, sc) { if (o.ov) o.ov(ctx, lt, p, sc); if (o.hud !== false) hud(ctx, lt, o.hudA ? o.hudA(lt, sc) : 1, o.pulse ? o.pulse(lt, sc) : 0); } });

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

  // 1 · hook: five people, only "kamu" gets the mosquitoes
  sc3({ id: 'hook', hud: false, text: 'Satu rumah ada lima orang. Yang digigit nyamuk? Kamu. Terus. Itu bukan sial. Kamu *dipilih*.',
    world(W, lt, tg, sc, cam) { W.preset('warga', lt, tg, { skip: Array.from({ length: 10 }, (_, i) => 'wk' + i) }); rame(W, 0.2, 1.6, 1, { meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] }); const bit = lt > sc.wt('Kamu') - 0.1;
      family(W, lt, { expr: bit ? (lt > sc.wt('dipilih') ? 'shock' : 'frown') : 'smile', sweat: bit ? 0.5 : 0 }); if (bit) W.swarm(-0.2, 1.55, 0.9, 0.42, 30 + Math.floor(clamp((lt - sc.wt('Kamu')) / 2) * 40));
      W.focus(0, 0, 12); const z = lt > sc.wt('dipilih') - 0.05 ? 1 : 0; W.cam(cam, z ? [k(0, [-0.2, 1.45, 2.4], [-0.2, 1.55, 0.9], 40), k(sc.dur, [-0.2, 1.45, 2.3], [-0.2, 1.55, 0.9], 38)] : [k(0, [-0.2, 1.2, 6.8], [-0.2, 1.15, 0.8], 56), k(sc.dur, [-0.2, 1.25, 6.1], [-0.2, 1.2, 0.8], 54)], lt); },
    ov(ctx, lt, p, sc) { const a = ease((lt - sc.wt('lima') + 0.1) / 0.3) * (1 - ease((lt - sc.wt('Kamu') + 0.1) / 0.2)); tag(ctx, 540, 300, '1 rumah · 5 orang', 'gold', a);
      tag(ctx, 540, 300, 'Yang digigit: KAMU', 'red', ease((lt - sc.wt('Kamu') + 0.1) / 0.3) * (1 - ease((lt - sc.wt('dipilih') + 0.15) / 0.2))); pointer(ctx, lt, -0.2, 1.72, 0.9, ease((lt - sc.wt('Kamu') + 0.1) / 0.25) * (1 - ease((lt - sc.wt('dipilih') + 0.1) / 0.15))); speed(ctx, ease((lt - sc.wt('dipilih') + 0.05) / 0.15), lt); stampT(ctx, 540, 420, 'DIPILIH', ease((lt - sc.wt('dipilih') + 0.05) / 0.25), 0.8, '#ffd23f'); } });

  // 2 · series card + NYAWA bar is born
  sc3({ id: 'seri', hudA: (lt, sc) => ease((lt - sc.wt('Nyawa') + 0.1) / 0.3), pulse: (lt, sc) => (lt > sc.wt('berkurang') - 0.1 ? 1 : 0), text: 'Selamat datang di seri: Kamu Yang Milih. Tiap akhir episode, kamu yang nentuin nasib kamu sendiri. Salah pilih? *Nyawa* kamu berkurang.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 1, { meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] }); W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('Salah') ? 'worried' : 'smug', armR: 0.5, armL: 0.4 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.prop('papA', (L) => L.R.papan('A', { w: 0.7, h: 0.7, bg: '#2a7ad8', fg: '#fff', font: 'bold 300px Arial' }), { pos: [-1.6, 0.02, 0.3], rot: [0, 0.25, 0] }); W.prop('papB', (L) => L.R.papan('B', { w: 0.7, h: 0.7, bg: '#f28a2a', fg: '#fff', font: 'bold 300px Arial' }), { pos: [1.2, 0.02, 0.3], rot: [0, -0.25, 0] });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.4, 4.6], [-0.2, 1.4, 0.6], 54), k(sc.dur, [-0.25, 1.4, 3.8], [-0.2, 1.45, 0.6], 50)], lt); },
    ov(ctx, lt, p, sc) { title(ctx, ease(lt / 0.3) * (1 - ease((lt - sc.wt('Tiap') + 0.2) / 0.3)), 'SERI BARU', 'KAMU YANG MILIH', 560);
      tag(ctx, 540, 360, 'Akhir episode: kamu pilih A / B', 'blue', ease((lt - sc.wt('Tiap') + 0.1) / 0.3) * (1 - ease((lt - sc.wt('Salah') + 0.1) / 0.2))); tag(ctx, 540, 360, 'Salah pilih = nyawa berkurang', 'red', ease((lt - sc.wt('Salah') + 0.1) / 0.3)); } });

  // 3 · the villain: a car-sized Aedes over the gang
  sc3({ id: 'aedes', text: 'Kenalan dulu sama penjahatnya: nyamuk Aedes. Badannya belang hitam putih. Kayak zebra versi *sachet*.',
    world(W, lt, tg, sc, cam) { studio(W); giant(W, 'boss', { evil: true }, [SX, SY + 1.7 + Math.sin(tg * 1.5) * 0.06, SZ], [0, -Math.PI / 2 + 0.55 + Math.sin(tg * 0.4) * 0.1, 0.1], 2.2);
      W.cam(cam, [k(0, [SX + 0.4, SY + 1.5, SZ + 5.2], [SX, SY + 1.75, SZ], 50), k(sc.dur, [SX + 0.2, SY + 1.55, SZ + 4.2], [SX, SY + 1.75, SZ], 48)], lt); },
    ov(ctx, lt, p, sc) { title(ctx, ease(lt / 0.25) * (1 - ease((lt - 1.6) / 0.25)), 'PENJAHATNYA', 'Aedes aegypti', 560); tag(ctx, 540, 330, 'Belang hitam-putih', 'gold', ease((lt - sc.wt('belang') + 0.1) / 0.3)); tag(ctx, 540, 430, 'Zebra versi sachet', 'pink', ease((lt - sc.wt('zebra') + 0.1) / 0.3)); } });

  // 4 · only the female bites; the male is a vegan at a flower stall
  sc3({ id: 'betina', text: 'Dan yang gigit kamu? Pasti betina. Yang jantan cuma ngisep sari bunga. *Vegan*.',
    world(W, lt, tg, sc, cam) { studio(W); const j = lt > sc.wt('jantan') - 0.2;
      giant(W, 'fem', { veil: true, evil: true }, [SX - 0.9, SY + 1.85 + Math.sin(tg * 2) * 0.05, SZ], [0, -Math.PI / 2 + 0.5, 0.1], 1.2);
      giant(W, 'mal', { shades: true }, [SX + 0.95, SY + 1.6 + Math.sin(tg * 2 + 1) * 0.05, SZ], [0, -Math.PI / 2 - 0.5, -0.05], 1.0);
      flower(W, 'fl0', SX + 1.45, SZ - 0.2, '#ff6aa8'); flower(W, 'fl1', SX + 1.8, SZ + 0.25, '#ff8a3a'); flower(W, 'fl2', SX + 0.6, SZ - 0.5, '#e83a8a');
      W.cam(cam, j ? [k(0, [SX + 0.6, SY + 1.5, SZ + 3.6], [SX + 0.9, SY + 1.45, SZ], 48), k(sc.dur, [SX + 0.65, SY + 1.5, SZ + 3.2], [SX + 0.9, SY + 1.45, SZ], 46)] : [k(0, [SX, SY + 1.55, SZ + 6.0], [SX, SY + 1.6, SZ], 52), k(sc.dur, [SX - 0.1, SY + 1.55, SZ + 5.3], [SX - 0.1, SY + 1.65, SZ], 50)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 330, 'Betina → minum darah', 'red', ease((lt - sc.wt('betina') + 0.1) / 0.3) * (1 - ease((lt - sc.wt('jantan') + 0.2) / 0.2))); tag(ctx, 540, 330, 'Jantan → sari bunga', 'green', ease((lt - sc.wt('jantan') + 0.1) / 0.3)); stampT(ctx, 540, 520, 'VEGAN', ease((lt - sc.wt('Vegan') + 0.05) / 0.25), 0.9, '#7ad87a'); } });

  // 5 · she needs your blood protein for eggs: you are the catering
  sc3({ id: 'katering', text: 'Betina butuh protein dari darah kamu, buat bikin telur. Jadi kamu itu bukan korban. Kamu *katering*.',
    world(W, lt, tg, sc, cam) { studio(W); const kat = lt > sc.wt('katering') - 0.1;
      W.actor('kamu', KAMU, SX - 0.55, SZ + 0.3, { expr: kat ? 'shock' : 'frown', armR: kat ? 2.4 : 0.4, armL: kat ? 2.2 : 0.3, sweat: 0.4 }, { y: SY + 0.02, dir: [0.2, 1], res: 640 });
      giant(W, 'fem', { veil: true, evil: true }, [SX + 0.6, SY + 1.95 + Math.sin(tg * 2) * 0.04, SZ - 0.1], [0, -Math.PI / 2 - 0.5, 0.2], 1.0);
      W.cam(cam, [k(0, [SX, SY + 1.5, SZ + 4.6], [SX, SY + 1.6, SZ], 52), k(sc.dur, [SX, SY + 1.5, SZ + 3.9], [SX, SY + 1.65, SZ], 48)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 330, 'Protein darah → telur', 'red', ease((lt - sc.wt('protein') + 0.1) / 0.3)); tag(ctx, 540, 430, 'Bukan korban…', 'gold', ease((lt - sc.wt('korban') + 0.1) / 0.3) * (1 - ease((lt - sc.wt('katering') + 0.1) / 0.2))); stampT(ctx, 540, 560, 'KATERING', ease((lt - sc.wt('katering') + 0.05) / 0.25), 0.75, '#ffd23f'); } });

  // 6 · works the day shift; you are scrolling on the lincak
  sc3({ id: 'siang', text: 'Dan dia kerjanya siang, bukan malam. Jam sibuknya pagi abis matahari terbit, sama sore menjelang maghrib. Pas kamu lagi rebahan, scroll *HP*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, -2.0, 1.4, 7, { meja: [-0.6, 0.02, 2.4], krj: [-1.0, 0.02, -0.6] }); const reb = lt > sc.wt('rebahan') - 0.3;
      W.actor('kamu', KAMU, -2.9, 0.9, { expr: reb ? 'laugh' : 'smile', hold: 'hp', armR: 1.3, lookY: -0.1 }, { y: 0.25, dir: [1, 0.2], res: 640 });
      giant(W, 'fem', { veil: true, evil: true }, [-2.3 + clamp((lt - sc.wt('rebahan')) / 1.6) * 0.3, 2.25 + Math.sin(tg * 2.4) * 0.06, 0.2], [0, -Math.PI / 2 + 0.9, 0.2], 0.7);
      W.focus(-2, 1, 12); W.cam(cam, [k(0, [-0.6, 1.35, 3.4], [-2.7, 1.45, 0.7], 54), k(sc.dur, [-0.8, 1.35, 3.0], [-2.7, 1.5, 0.7], 50)], lt); },
    ov(ctx, lt, p, sc) { const a = ease((lt - sc.wt('siang') + 0.1) / 0.3); stampT(ctx, 540, 360, 'SHIFT SIANG', a * (1 - ease((lt - sc.wt('Jam') + 0.1) / 0.2)), 0.6, '#ffd23f');
      const b = ease((lt - sc.wt('Jam') + 0.1) / 0.3); if (b > 0) { ctx.save(); ctx.translate(0, (1 - b) * 20); panel(ctx, b, 140, 250, 800, 230); ctx.globalAlpha = b; root.C3D.kicker(ctx, 540, 305, 'JAM SIBUK AEDES', 'gold', 'center');
        [['pagi', 'Pagi', 'abis matahari terbit', 340], ['sore', 'Sore', 'menjelang maghrib', 740]].forEach(([w, t, s, x]) => { const c = ease((lt - sc.wt(w) + 0.1) / 0.3); ctx.globalAlpha = b * c; ctx.font = '900 64px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd23f'; ctx.fillText('☀ ' + t, x, 395); ctx.font = '700 30px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.fillText(s, x, 445); }); ctx.restore(); } } });

  // 7 · why you: rule of three (CO2, sweat, dark tee)
  sc3({ id: 'kenapa', text: 'Terus, kenapa milih kamu? Satu: napas kamu. Karbon dioksida yang kamu buang, kecium dari jauh. Dua: keringat sama bau badan. Tiga: baju kamu *gelap*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 8, { meja: [-2.0, 0.02, 2.2], krj: [2.0, 0.02, 1.6] }); const sw = lt > sc.wt('keringat') - 0.1;
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('gelap') ? 'shock' : sw ? 'worried' : 'calm', sweat: sw ? 1 : 0, flush: sw ? 0.3 : 0, armR: 0.3 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.swarm(-0.2, 1.6, 0.9, 0.5 + clamp((lt - sc.wt('Satu')) / 6) * 0.3, 20 + Math.floor(clamp((lt - sc.wt('Satu')) / 6) * 60));
      W.fx((fx, t, hh) => { if (lt < sc.wt('napas') - 0.1 || lt > sc.wt('Dua')) return; for (let i = 0; i < 90; i++) { const q = (t * 0.5 + hh(i * 1.7)) % 1; fx.put(-0.2 + q * 1.6 + (hh(i * 2.3) - 0.5) * q * 0.8, 1.62 + (hh(i * 3.1) - 0.5) * q * 0.6, 1.1 + q * 0.6, 0.05 + q * 0.12, (1 - q) * 0.6, '#cfe8ff'); } });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [0.4, 1.5, 3.4], [-0.2, 1.55, 0.9], 50), k(sc.dur, [0.3, 1.5, 2.6], [-0.2, 1.55, 0.9], 44)], lt); },
    ov(ctx, lt, p, sc) { const a = ease((lt - sc.wt('Satu') + 0.1) / 0.3); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 150, 230, 780, 330); ctx.globalAlpha = a; root.C3D.kicker(ctx, 196, 290, 'KENAPA KAMU?', 'gold');
      [['Satu', '1', 'Napas (CO₂) — kecium dari jauh'], ['Dua', '2', 'Keringat & bau badan'], ['Tiga', '3', 'Baju gelap']].forEach(([w, n, t], i) => { const c = ease((lt - sc.wt(w) + 0.1) / 0.3); ctx.globalAlpha = a * c; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(226, 350 + i * 70, 24, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#16161c'; ctx.font = '900 30px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, 226, 352 + i * 70); ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.font = '800 36px Inter, sans-serif'; ctx.fillText(t, 268, 352 + i * 70); }); ctx.restore(); } });

  // 8 · a food-app review: you, five stars
  sc3({ id: 'menu', text: 'Buat nyamuk, kamu itu menu. Bintang *lima*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 8, { meja: [-2.0, 0.02, 2.2], krj: [2.0, 0.02, 1.6] }); W.actor('kamu', KAMU, -0.2, 0.9, { expr: 'dizzy', sweat: 1 }, { y: 0.02, dir: [0.05, 1], res: 640 }); W.swarm(-0.2, 1.6, 0.9, 0.8, 80);
      giant(W, 'critic', { shades: true, veil: true }, [0.75, 1.9 + Math.sin(tg * 2) * 0.05, 1.3], [0, -Math.PI / 2 - 0.4, 0.15], 1.1); W.focus(0, 0, 12); W.cam(cam, [k(0, [0.2, 1.55, 3.3], [0.1, 1.65, 0.9], 50), k(sc.dur, [0.15, 1.55, 3.0], [0.1, 1.7, 0.9], 47)], lt); },
    ov(ctx, lt, p, sc) { const a = ease((lt - sc.wt('menu') + 0.1) / 0.3); if (a <= 0) return; ctx.save(); ctx.translate(0, (1 - a) * 24); ctx.globalAlpha = a; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(170, 240, 740, 300, 30); ctx.fill(); ctx.fillStyle = '#e8453a'; ctx.beginPath(); ctx.roundRect(170, 240, 740, 80, [30, 30, 0, 0]); ctx.fill();
      ctx.font = '900 40px Inter, sans-serif'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NYAMUK FOOD · Menu Hari Ini', 540, 282); ctx.fillStyle = '#16161c'; ctx.font = '900 64px Inter, sans-serif'; ctx.fillText('🍽  KAMU', 540, 378);
      const n = clamp((lt - sc.wt('Bintang') + 0.1) / 0.6) * 5; ctx.font = '900 66px "DejaVu Sans", sans-serif'; for (let i = 0; i < 5; i++) { ctx.fillStyle = i < n ? '#ffb400' : '#ddd'; ctx.fillText('★', 380 + i * 80, 470); } ctx.restore(); } });

  // 9 · the multiple-host twist: a buffet at a wedding
  sc3({ id: 'prasmanan', text: 'Tapi tunggu. Ini gilanya. Aedes itu nggak puas sama satu orang. Sekali makan, dia bisa nyicip darah beberapa orang. Kayak prasmanan *kondangan*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg, { expr: 'laugh' }, -22, -12); rame(W, 0.2, -18.2, 9, { meja: [1.6, 0.02, -17.6] }); W.prop('pel', (L) => L.GAG.pelaminan(), { pos: [0, 0.02, -23.5] });
      const xs = [-1.6, -0.55, 0.55, 1.6], s0 = sc.wt('Sekali'), hop = lt < s0 ? 0 : Math.min(3, Math.floor((lt - s0) / 0.9)), fr = lt < s0 ? 0 : clamp(((lt - s0) % 0.9) / 0.35);
      xs.forEach((x, i) => W.actor('tm' + i, i === 1 ? KAMU : FAM[i % 4], x, -19.6, { expr: i <= hop && lt > s0 ? 'shock' : 'smile', hold: i === 2 ? 'paper' : undefined, armR: i === 2 ? 1.1 : 0.3 }, { y: 0.02, dir: [0, 1], res: 512 }));
      const mx = hop < 3 ? xs[hop] + (xs[hop + 1] - xs[hop]) * (lt > s0 ? fr : 0) * 0 + (fr > 0.99 ? 0 : 0) : xs[3], hx = lt < s0 ? xs[0] : xs[hop] * (1 - (hop < 3 ? 0 : 0)), bob = Math.abs(Math.sin(fr * Math.PI)) * 0.35;
      giant(W, 'fem', { veil: true, evil: true }, [hx + 0.25, 2.15 + bob, -19.3], [0, -Math.PI / 2 + 0.3, 0.2], 0.75); void mx;
      W.focus(0, -21, 14); W.cam(cam, [k(0, [0.2, 1.5, -14.2], [0, 1.6, -19.8], 56), k(sc.dur, [0.15, 1.5, -15.2], [0, 1.6, -19.8], 52)], lt); },
    ov(ctx, lt, p, sc) { title(ctx, ease((lt - 0.05) / 0.2) * (1 - ease((lt - sc.wt('Aedes') + 0.1) / 0.25)), 'TAPI TUNGGU', 'Ini gilanya', 560); tag(ctx, 540, 330, '1 kali makan · banyak orang', 'red', ease((lt - sc.wt('Sekali') + 0.1) / 0.3)); stampT(ctx, 540, 500, 'PRASMANAN', ease((lt - sc.wt('kondangan') + 0.05) / 0.25), 0.7, '#ffd23f'); } });

  // 10 · fake ending
  sc3({ id: 'tamat', text: 'Oke. Digigit doang. Gatel. Tamat. Eh, *belum*.',
    world(W, lt, tg, sc, cam) { crowd(W, lt, tg); rame(W, 0.2, 1.6, 10, { meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] }); W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('Eh') ? 'shock' : 'smug', armR: lt < sc.wt('Gatel') ? 0.3 : 2.6, armL: 0.3 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.45, 3.4], [-0.2, 1.5, 0.9], 50), k(sc.dur, [-0.2, 1.45, 2.6], [-0.2, 1.55, 0.9], 44)], lt); },
    ov(ctx, lt, p, sc) { tag(ctx, 540, 330, 'Cuma gatel?', 'gold', ease((lt - sc.wt('Gatel') + 0.1) / 0.3)); const t0 = sc.wt('Tamat'), e = sc.wt('Eh'); const a = lt < t0 - 0.05 ? 0 : lt < e - 0.05 ? 1 : 1 - ease((lt - e + 0.05) / 0.15);
      if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#060608'; ctx.fillRect(0, 0, 1080, 1920); ctx.font = '400 120px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#f4efe2'; ctx.fillText('Tamat.', 540, 960); ctx.restore(); } speed(ctx, ease((lt - e) / 0.15) * (1 - ease((lt - e - 0.9) / 0.3)), lt); } });

  // 11 · five days later: dengue fever (night, on the lincak)
  sc3({ id: 'demam', text: 'Lima hari kemudian, badan kamu panas. Tiga puluh sembilan derajat. Kepala muter, mata pegel, tulang kayak abis dipake *kuli*.',
    world(W, lt, tg, sc, cam) { W.time('night'); crowd(W, lt, tg, { skip: ['tr0', 'an0', 'an1', 'an2', 'an3'] }); W.light && 0;
      W.actor('kamu', KAMU, -3.3, 7.6, { noLegs: true, expr: lt > sc.wt('Kepala') ? 'dizzy' : 'sleepy', sweat: 1, flush: 0.8, armR: 2.5, armL: 2.4, lookY: -0.2 }, { y: 0.62, dir: [1, 0], res: 640 });
      W.focus(-3, 7, 14); W.cam(cam, [k(0, [-0.6, 1.65, 9.6], [-3.3, 1.25, 7.6], 48), k(sc.dur, [-1.2, 1.55, 8.9], [-3.3, 1.3, 7.6], 40)], lt); },
    ov(ctx, lt, p, sc) { { const a = ease(lt / 0.25) * (1 - ease((lt - sc.wt('badan') + 0.1) / 0.25)); if (a > 0) { ctx.save(); ctx.translate(0, (1 - a) * 20); panel(ctx, a, 250, 1150, 580, 120); ctx.globalAlpha = a; ctx.font = '900 58px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('5 hari kemudian', 540, 1212); ctx.restore(); } }
      const a = ease((lt - sc.wt('Tiga') + 0.1) / 0.3); if (a > 0) { ctx.save(); ctx.globalAlpha = a; panel(ctx, a, 330, 240, 420, 170); ctx.globalAlpha = a; ctx.font = '900 96px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#ff5a5a'; ctx.fillText('39°C', 540, 360); ctx.restore(); }
      [['Kepala', 'Kepala muter', 480], ['mata', 'Mata pegel', 560], ['tulang', 'Ngilu tulang', 640]].forEach(([w, t, y]) => tag(ctx, 540, y, t, 'red', ease((lt - sc.wt(w) + 0.1) / 0.3))); } });

  // 12 · the medicine drawer
  sc3({ id: 'laci', text: 'Kamu buka laci obat. Ada dua *pilihan*.',
    world(W, lt, tg, sc, cam) { W.time('night'); crowd(W, lt, tg); rame(W, 0.2, 1.6, 12, { night: true, meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] }); boards(W);
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: 'dizzy', sweat: 1, flush: 0.8, armR: 1.4 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.4, 4.4], [-0.2, 1.4, 0.8], 54), k(sc.dur, [-0.2, 1.4, 3.8], [-0.2, 1.45, 0.8], 50)], lt); },
    ov(ctx, lt, p, sc) { stampT(ctx, 540, 420, '2 PILIHAN', ease((lt - sc.wt('pilihan') + 0.05) / 0.25), 0.7, '#ffd23f'); } });

  // 13 · CTA: A / B (no hint of the answer: both cards neutral blue/orange)
  sc3({ id: 'pilih', pulse: (lt, sc) => (lt > sc.wt('berkurang') - 0.1 ? 1 : 0), text: 'A: ibuprofen. B: parasetamol, plus minum air yang banyak. Kamu pilih yang mana? Tulis A atau B di komen. Kalau salah, nyawa kamu *berkurang*.',
    world(W, lt, tg, sc, cam) { W.time('night'); crowd(W, lt, tg); rame(W, 0.2, 1.6, 12, { night: true, meja: [-2.3, 0.02, 2.2], krj: [2.2, 0.02, 2.0] }); boards(W);
      W.actor('kamu', KAMU, -0.2, 0.9, { expr: lt > sc.wt('pilih') ? 'worried' : 'dizzy', sweat: 1, flush: 0.8, armR: 1.4 }, { y: 0.02, dir: [0.05, 1], res: 640 });
      W.focus(0, 0, 12); W.cam(cam, [k(0, [-0.2, 1.1, 4.6], [-0.2, 1.3, 0.8], 56), k(sc.dur, [-0.2, 1.1, 4.3], [-0.2, 1.3, 0.8], 54)], lt); },
    ov(ctx, lt, p, sc) { const card = (x, letter, l1, l2, col, a, hot) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, 470 + (1 - a) * 40); const s = 1 + hot * 0.05 * Math.max(0, Math.sin(lt * 7)); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-220, -190, 440, 380, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 170px Inter, sans-serif'; ctx.fillText(letter, 0, -60); ctx.font = '900 46px Inter, sans-serif'; ctx.fillText(l1, 0, 70); ctx.font = '700 32px Inter, sans-serif'; ctx.fillText(l2, 0, 125); ctx.restore(); };
      const ask = lt > sc.wt('Tulis') - 0.1 ? 1 : 0; card(295, 'A', 'IBUPROFEN', ' ', '#2a7ad8', ease((lt - sc.wt('ibuprofen') + 0.15) / 0.3), ask); card(785, 'B', 'PARASETAMOL', '+ banyak minum', '#f28a2a', ease((lt - sc.wt('parasetamol') + 0.15) / 0.3), ask);
      const c = ease((lt - sc.wt('Tulis') + 0.1) / 0.3); if (c > 0) { ctx.save(); ctx.globalAlpha = c; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(190, 720, 700, 110, 55); ctx.fill(); ctx.fillStyle = '#16161c'; ctx.font = '900 54px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('💬 KETIK A / B DI KOMEN', 540, 778); ctx.restore(); }
      const d = ease((lt - sc.wt('pilih') + 0.1) / 0.3) * (1 - c); if (d > 0) { ctx.save(); ctx.globalAlpha = d; ctx.font = '800 44px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0d0d12'; ctx.lineWidth = 8; ctx.strokeText('Pilih yang mana?', 540, 760); ctx.fillText('Pilih yang mana?', 540, 760); ctx.restore(); } } });

  S.sfx = [{ scene: 'hook', at: 0, type: 'swell', dur: 3, gain: 0.3 }, { scene: 'hook', word: 'Kamu', type: 'hum', dur: 2, gain: 0.5 }, { scene: 'hook', word: 'dipilih', type: 'thump', gain: 0.8 },
    { scene: 'seri', at: 0.05, type: 'gong', gain: 0.4 }, { scene: 'seri', word: 'Nyawa', type: 'chime', gain: 0.5 }, { scene: 'seri', word: 'berkurang', type: 'slideDown', gain: 0.5 },
    { scene: 'aedes', at: 0.05, type: 'gong', gain: 0.4 }, { scene: 'aedes', word: 'sachet', type: 'boing', gain: 0.6 }, { scene: 'betina', word: 'betina', type: 'pop', gain: 0.5 }, { scene: 'betina', word: 'Vegan', type: 'thump', gain: 0.8 },
    { scene: 'katering', word: 'katering', type: 'boing', gain: 0.6 }, { scene: 'siang', word: 'siang', type: 'pop', gain: 0.5 }, { scene: 'siang', word: 'HP', type: 'pops', gain: 0.5 },
    { scene: 'kenapa', word: 'Satu', type: 'pop', gain: 0.5 }, { scene: 'kenapa', word: 'Dua', type: 'pop', gain: 0.5 }, { scene: 'kenapa', word: 'Tiga', type: 'pop', gain: 0.5 }, { scene: 'kenapa', word: 'gelap', type: 'thump', gain: 0.7 },
    { scene: 'menu', word: 'Bintang', type: 'pops', gain: 0.6 }, { scene: 'prasmanan', at: 0.05, type: 'scratch', gain: 0.6 }, { scene: 'prasmanan', word: 'kondangan', type: 'chime', gain: 0.5 },
    { scene: 'tamat', word: 'Eh', type: 'scratch', gain: 0.7 }, { scene: 'demam', at: 0.1, type: 'hum', dur: 4, gain: 0.3 }, { scene: 'demam', word: 'kuli', type: 'thump', gain: 0.7 },
    { scene: 'laci', word: 'pilihan', type: 'gong', gain: 0.4 }, { scene: 'pilih', word: 'ibuprofen', type: 'pop', gain: 0.6 }, { scene: 'pilih', word: 'parasetamol', type: 'pop', gain: 0.6 }, { scene: 'pilih', word: 'berkurang', type: 'slideDown', gain: 0.6 }];

  // every infographic / popup gets a clear UI sound (user note): small tags = infoPop, panels & title cards = infoCard
  const INFO = [['hook', 'lima', 'infoPop'], ['hook', 'Kamu', 'infoPop'], ['seri', 'Tiap', 'infoPop'], ['seri', 'Salah', 'infoPop'], ['seri', 'Nyawa', 'infoCard'], ['aedes', 'belang', 'infoPop'], ['aedes', 'zebra', 'infoPop'],
    ['betina', 'betina', 'infoPop'], ['betina', 'jantan', 'infoPop'], ['katering', 'protein', 'infoPop'], ['katering', 'korban', 'infoPop'], ['siang', 'Jam', 'infoCard'], ['siang', 'pagi', 'infoPop'], ['siang', 'sore', 'infoPop'],
    ['kenapa', 'Satu', 'infoCard'], ['kenapa', 'Dua', 'infoPop'], ['kenapa', 'Tiga', 'infoPop'], ['menu', 'menu', 'infoCard'], ['prasmanan', 'Sekali', 'infoPop'], ['tamat', 'Gatel', 'infoPop'],
    ['demam', 'Tiga', 'infoCard'], ['demam', 'Kepala', 'infoPop'], ['demam', 'mata', 'infoPop'], ['demam', 'tulang', 'infoPop'], ['pilih', 'ibuprofen', 'infoCard'], ['pilih', 'parasetamol', 'infoCard'], ['pilih', 'Tulis', 'infoCard']];
  const TITLES = [['seri', 0.02], ['aedes', 0.02], ['prasmanan', 0.08], ['demam', 0.02]]; // title cards that open a scene
  // the old quiet pops on these words are replaced by the new popup sounds
  S.sfx = S.sfx.filter((x) => !(x.type === 'pop' && INFO.some(([sc, w]) => sc === x.scene && w === x.word)));
  S.sfx.push(...INFO.map(([scene, word, type]) => ({ scene, word, type, gain: 1 })), ...TITLES.map(([scene, at]) => ({ scene, at, type: 'infoCard', gain: 1 })));
  S.music.mood = { hook: 'light', seri: 'light', aedes: 'tense', betina: 'light', katering: 'light', siang: 'light', kenapa: 'light', menu: 'light', prasmanan: 'light', tamat: 'silent', demam: 'tense', laci: 'tense', pilih: 'tense' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
