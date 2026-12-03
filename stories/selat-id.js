/* =========================================================================
 * stories/selat-id.js — "Kenapa Jawa dan Bali Nggak Pernah Disambung Jembatan?" (3D, ~90 s)
 * Facts: the Bali Strait narrows to ~2–2.5 km in the north (Ketapang–Gilimanuk). Suramadu
 * (Surabaya–Madura, opened 2009) is ~5.4 km long. The Java–Bali bridge idea dates from the
 * 1960s; in 2012 Banyuwangi proposed it again and Jembrana regency (Bali) openly rejected it, as
 * did PHDI Jembrana. Reasons cited: the strait's cultural/spiritual meaning for Balinese Hindus
 * (the legend of Sidi Mantra and Manik Angkeran: to keep his gambling son from his old ways, the
 * brahmin cut the land with his staff and the sea rose — the Bali Strait), the wish to keep
 * everything entering Bali passing through the harbour where it can be watched, and fierce
 * currents (> 1 m/s were measured during the 2021 KMP Yunicee sinking).
 * Sources: id/en Wikipedia "Bali Strait Bridge" (Tempo: "terkendala aspek kultural"),
 * GoodNewsFromIndonesia, babelinsight, Bisnis (arus > 1 m/s), budayabali.com (legend).
 * World: src3d/sets/selat.js.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, seg, ease, act } = root.ENG;
  const M = () => root.W3D.mod;
  const k = (t, pos, look, fov = 40) => ({ t, pos, look, fov });

  const S = {
    ...root.STYLE.base(),
    id: 'selat-id', lang: 'id', title: 'Kenapa Jawa dan Bali Nggak Disambung Jembatan?',
    packs: ['bean'], voMode: 'continuous', vo: root.VO && root.VO['selat-id'],
    world3d: { set: 'selat', res: 0.667, bloom: 0.3 },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12,
    pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 },
    light: null,
    post: {
      tags: ['#selatbali', '#bali', '#jawa', '#jembatan', '#banyuwangi'],
      caption: 'Jawa dan Bali cuma dipisah laut sekitar 2,5 km. Indonesia sanggup bikin Suramadu yang dua kali lebih panjang… tapi kenapa Jawa–Bali nggak pernah disambung jembatan? 🌉\n\nJawabannya bukan cuma soal teknik.\n\nFollow untuk kisah unik lainnya 👀\n\n#selatbali #bali #jawa #jembatan #banyuwangi #gilimanuk #faktaunik #sejarah #kisahnyata #animasi #edukasi #reels',
    },
  };
  S.hype = { ...root.STYLE.hype };
  S.voice = { ...S.voice, speed: 1.15 };
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const scene3d = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const KX = -78, KZ = -8, GX = 80, GZ = 12; // harbours (match the set)

  // 1 ---------------------------------------------------------------- hook: two coasts, so close
  scene3d({
    id: 'hook', text: 'Jawa dan Bali cuma dipisah laut sekitar *2,5 kilometer*.', say: 'Jawa dan Bali cuma dipisah laut sekitar dua setengah kilometer.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.focus(0, 0, 90); W.cam(cam, [k(0, [-150, 95, 175], [35, 0, -25], 50), k(sc.dur, [-128, 80, 150], [35, 0, -25], 50)], lt); },
    overlay(ctx, lt, p, sc) { label(ctx, lt, sc, sc.wt('kilometer') - 0.1, [['JAWA', 220, 1290], ['BALI', 820, 560]]); },
  });
  // 2 ---------------------------------------------------------------- the bridge that isn't there
  scene3d({
    id: 'nggak', text: 'Tapi sampai sekarang, *nggak ada* jembatannya.',
    world(W, lt, tg, sc, cam) {
      const tn = sc.wt('nggak'); W.time('day'); W.focus(0, 60, 90);
      const b = ease.inOut(seg(lt, 0, tn)); W.bridge({ build: b, ghost: true, alpha: lt < tn ? 0.6 : 0.6 * (1 - seg(lt, tn, tn + 0.35)) * (Math.sin(lt * 60) > 0 ? 1 : 0.3) });
      W.cam(cam, [k(0, [125, 42, 190], [0, 12, 70], 46), k(sc.dur, [112, 38, 178], [0, 12, 70], 46)], lt);
    },
  });
  // 3 ---------------------------------------------------------------- Suramadu comparison card
  scene3d({
    id: 'suramadu', text: 'Padahal kita sanggup bikin *Suramadu*, panjangnya 5,4 kilometer. Dua kali lipat!', say: 'Padahal kita sanggup bikin Suramadu, panjangnya lima koma empat kilometer. Dua kali lipat!',
    world(W, lt, tg, sc, cam) { W.time('day'); W.focus(0, 60, 90); W.bridge({ build: 1, ghost: false }); W.cam(cam, [k(0, [70, 20, 130], [0, 14, 70], 42), k(sc.dur, [60, 18, 120], [0, 14, 70], 42)], lt); },
    overlay(ctx, lt, p, sc) { compareCard(ctx, lt, sc); },
  });
  // 4 ---------------------------------------------------------------- why?
  scene3d({
    id: 'kenapa', text: 'Jadi, *kenapa*?',
    world(W, lt, tg, sc, cam) {
      const { looks } = M(); W.time('day'); W.focus(KX, KZ, 40); W.preset('ketapang', lt, tg);
      W.actor('ayah', looks.MEN[1], -64.5, KZ + 2.2, { expr: 'calm' }, { h: 1.62, y: 2.0, dir: [1, 0.15] });
      W.actor('anak', looks.KID, -63.8, KZ + 3.4, act(lt, [[0, { expr: 'worried', armR: 0.3 }], [sc.wt('kenapa') - 0.1, { expr: 'shock', armR: 2.6, _d: 0.2 }]]), { h: 1.1, y: 2.0 });
      W.cam(cam, [k(0, [-56.5, 3.2, KZ + 8.5], [-64, 2.6, KZ + 2.5], 40), k(sc.dur, [-57.5, 3.0, KZ + 7.5], [-64, 2.6, KZ + 2.5], 38)], lt);
    },
  });
  // 5 ---------------------------------------------------------------- history of the idea
  scene3d({
    id: 'ide', text: 'Idenya sudah ada sejak *tahun 60-an*. Tahun 2012, Banyuwangi mengusulkannya *lagi*.', say: 'Idenya sudah ada sejak tahun enam puluhan. Tahun dua ribu dua belas, Banyuwangi mengusulkannya lagi.',
    world(W, lt, tg, sc, cam) {
      W.time('day'); W.focus(KX, KZ, 50); W.preset('ketapang', lt, tg);
      const tl = sc.wt('lagi'); W.bridge({ build: 0.15 + 0.6 * ease.inOut(seg(lt, tl - 1.2, tl + 0.4)), ghost: true, alpha: 0.35 });
      W.cam(cam, [k(0, [-112, 9, KZ - 22], [-80, 3, KZ + 4], 44), k(sc.dur, [-104, 12, KZ - 26], [-60, 8, KZ + 30], 46)], lt);
    },
  });
  // 6 ---------------------------------------------------------------- the answer: no
  scene3d({
    id: 'tidak', text: 'Tapi dari seberang, jawabannya selalu sama: *tidak*.',
    world(W, lt, tg, sc, cam) {
      const { looks } = M(), tt = sc.wt('tidak'); W.time('day'); W.focus(GX + 25, GZ, 40); W.preset('gilimanuk', lt, tg);
      W.bridge({ build: 0.75, ghost: true, alpha: 0.35 * (1 - seg(lt, tt, tt + 0.5)) });
      W.actor('tua1', looks.BALI[0], 108.5, GZ - 2.5, act(lt, [[0, { expr: 'calm' }], [tt - 0.1, { expr: 'determined', armR: 1.5, armL: 1.5, _d: 0.2 }]]), { h: 1.6 });
      W.actor('tua2', looks.BALI[1], 110.2, GZ + 1.2, act(lt, [[0, { expr: 'neutral' }], [tt, { expr: 'determined', armL: 1.3, _d: 0.2 }]]), { h: 1.62 });
      W.cam(cam, [k(0, [95, 3.4, GZ - 4], [110, 3.2, GZ - 0.5], 42), k(sc.dur, [97, 3.2, GZ - 3], [110, 3.2, GZ - 0.5], 38)], lt);
    },
  });
  // 7 ---------------------------------------------------------------- reason 1: currents
  scene3d({
    id: 'arus', text: 'Alasan pertama, arus. Selat Bali terkenal *ganas*, arusnya bisa lebih dari *satu meter per detik*.',
    world(W, lt, tg, sc, cam) {
      W.time('day'); W.sea(1 + 1.6 * seg(lt, 0, sc.wt('ganas'))); const f = W.ferry(0, tg); W.focus(f.position.x, f.position.z, 50);
      W.cam(cam, [k(0, [f.position.x + 24, 6, f.position.z + 26], [f.position.x, 1.2, f.position.z], 42), k(sc.dur, [f.position.x + 19, 5, f.position.z + 21], [f.position.x, 1.4, f.position.z], 42)], lt);
    },
  });
  // 7b --------------------------------------------------------------- quakes and cost
  scene3d({
    id: 'mahal', text: 'Belum lagi risiko gempa, dan biayanya yang luar biasa *mahal*.',
    world(W, lt, tg, sc, cam) {
      W.time('day'); W.focus(0, 60, 90); const q = seg(lt, 0, 1.6) * (1 - seg(lt, 1.6, 2.2)); W.bridge({ build: 1, ghost: true, alpha: 0.35 });
      W.cam(cam, [k(0, [-40, 22, 130], [0, 14, 70], 44), k(sc.dur, [-34, 20, 122], [0, 14, 70], 44)], lt);
      cam.position.x += Math.sin(lt * 41) * 0.5 * q; cam.position.y += Math.sin(lt * 37) * 0.4 * q;
    },
  });
  // 8 ---------------------------------------------------------------- the bigger reason isn't engineering
  scene3d({
    id: 'teknik', text: 'Tapi alasan terbesarnya justru bukan soal *teknik*.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.focus(112, GZ, 40); W.preset('gilimanuk', lt, tg); W.cam(cam, [k(0, [88, 3.4, GZ - 1.2], [112, 6, GZ], 50), k(sc.dur, [91, 3.2, GZ - 1], [112, 6.5, GZ], 50)], lt); },
  });
  // 9 ---------------------------------------------------------------- spiritual meaning
  scene3d({
    id: 'spiritual', text: 'Bagi umat Hindu Bali, selat ini punya makna *spiritual*.',
    world(W, lt, tg, sc, cam) {
      const { looks } = M(); W.time('day'); W.focus(124, -18, 40);
      [[121, -5.2, 0], [123.2, -5.6, 3], [125.4, -5.3, 1], [127.4, -5.7, 4]].forEach(([x, z, i], n) => W.actor('sb' + n, looks.BALI[i], x, z, { expr: 'calm', armL: 2.9, armR: 2.9 }, { h: i > 2 ? 1.54 : 1.6, res: 320, step: 12, dir: [0, -1] }));
      W.cam(cam, [k(0, [125, 3.6, 4.5], [124, 5.5, -20], 46), k(sc.dur, [124.5, 4.0, 2.5], [124, 6.5, -20], 46)], lt);
    },
  });
  // 10 --------------------------------------------------------------- legend: once one land
  scene3d({
    id: 'menyatu', text: 'Konon, dulu Jawa dan Bali masih *menyatu*.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.focus(0, -50, 90); W.legend({ land: 1, crack: 0 }); W.preset('kuno', lt, tg); W.cam(cam, [k(0, [-60, 60, 70], [0, 0, -50], 46), k(sc.dur, [-45, 48, 50], [0, 0, -50], 46)], lt); },
  });
  // 11 --------------------------------------------------------------- Sidi Mantra and his gambling son
  scene3d({
    id: 'sidi', text: 'Seorang brahmana sakti, Sidi Mantra, punya anak bernama Manik Angkeran yang *gemar berjudi*.',
    world(W, lt, tg, sc, cam) {
      const { looks } = M(), tj = sc.wt('gemar'); W.time('sepia'); W.focus(0, -50, 30); W.legend({ land: 1, crack: 0 }); W.preset('kuno', lt, tg);
      W.actor('sidi', looks.SIDI, -1.1, -48, { expr: lt > tj ? 'frown' : 'calm' }, { h: 1.66, y: 1.95 });
      W.actor('manik', looks.MANIK, 1.2, -47.4, { expr: lt > tj ? 'laugh' : 'smug', laugh: lt > tj, armR: lt > tj ? 2.4 : 0.4 }, { h: 1.6, y: 1.95 });
      W.cam(cam, [k(0, [0, 3.2, -39.5], [0, 2.9, -47.6], 44), k(sc.dur, [0, 3.1, -40.5], [0, 2.9, -47.6], 42)], lt);
    },
  });
  // 11b -------------------------------------------------------------- the dragon's treasure
  scene3d({
    id: 'naga', text: 'Demi bayar utang judi, Manik nekat mencuri harta *Naga Besukih* di Gunung Agung, dan nyaris *tewas*.',
    world(W, lt, tg, sc, cam) {
      const { looks } = M(), tw = sc.wt('tewas'); W.time('sepia'); W.focus(10, -50, 40); W.legend({ land: 1, crack: 0 }); W.preset('kuno', lt, tg);
      const run = Math.max(0, lt - 0.3) * 2.2;
      W.actor('manik', looks.MANIK, 22 - run, -49, { walk: true, expr: lt > tw - 0.2 ? 'scream' : 'panic', sweat: 1, armR: 2.4, armL: 2.2, fume: lt > tw - 0.2 ? 1 : 0 }, { h: 1.6, y: 1.95, dir: [-1, 0] });
      W.cam(cam, [k(0, [10, 3.4, -40], [24, 6, -52], 46), k(sc.dur, [8, 3.2, -41], [18, 5, -52], 46)], lt);
    },
    overlay(ctx, lt, p, sc) { naga(ctx, lt, sc); },
  });
  // 12 --------------------------------------------------------------- the staff cuts the land
  scene3d({
    id: 'tongkat', text: 'Setelah menyelamatkan anaknya, Sidi Mantra menorehkan *tongkatnya* ke tanah, agar Manik tinggal di Bali dan tak kembali ke jalan lama.',
    world(W, lt, tg, sc, cam) {
      const { looks } = M(), tk = sc.wt('tongkatnya'); W.time('sepia'); W.focus(0, -50, 30); W.legend({ land: 1, crack: ease.inOut(seg(lt, tk - 0.1, sc.dur)) });
      W.actor('sidi', looks.SIDI, -1.4, -48, act(lt, [[0, { expr: 'determined', staffAngle: 0.1 }], [tk - 0.15, { expr: 'determined', staffAngle: 0.55, armR: 0.7, staffGlow: 1, _d: 0.25 }]]), { h: 1.66, y: 1.95 });
      W.actor('manik', looks.MANIK, 1.9, -47.2, { expr: lt > tk ? 'shock' : 'worried' }, { h: 1.6, y: 1.95 });
      W.cam(cam, [k(0, [-1.5, 3.4, -40], [0, 2.7, -48], 44), k(sc.dur, [-4, 6.5, -37], [0, 2.0, -50], 46)], lt);
    },
  });
  // 13 --------------------------------------------------------------- the sea rises: the strait is born
  scene3d({
    id: 'terbelah', text: 'Air laut naik, daratan *terbelah*. Jadilah *Selat Bali*.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.focus(0, -50, 90); const s = ease.inOut(seg(lt, 0.2, sc.wt('terbelah') + 0.6)); W.legend({ land: 1 - s, crack: 1 }); W.sea(1 + s * 0.8); W.cam(cam, [k(0, [-40, 40, 20], [0, 0, -50], 46), k(sc.dur, [-30, 70, 60], [0, 0, -40], 48)], lt); },
  });
  // 14 --------------------------------------------------------------- not a small matter
  scene3d({
    id: 'sepele', text: 'Menyambung lagi yang sudah dipisahkan, bagi sebagian orang Bali, bukan *perkara kecil*.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.focus(112, GZ, 40); W.preset('gilimanuk', lt, tg); W.cam(cam, [k(0, [125, 14, GZ + 22], [110, 4, GZ], 44), k(sc.dur, [128, 18, GZ + 26], [100, 2, GZ - 4], 46)], lt); },
  });
  // 15 --------------------------------------------------------------- everything passes the harbour
  scene3d({
    id: 'awasi', text: 'Alasan lain: dengan selat, semua yang masuk Bali harus lewat *pelabuhan*. Orang, kendaraan, hewan, sampai barang, lebih mudah *diawasi*.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.focus(GX + 12, GZ, 40); W.preset('gilimanuk', lt, tg, { check: lt > sc.wt('diawasi') - 0.2, strict: true }); W.cam(cam, [k(0, [86, 3.0, GZ - 11], [95, 2.6, GZ - 3], 42), k(sc.dur, [88, 2.8, GZ - 9.5], [95.5, 2.6, GZ - 2.5], 38)], lt); },
  });
  // 16 --------------------------------------------------------------- the official no
  scene3d({
    id: 'tolak', text: 'Pemerintah Jembrana dan PHDI setempat pun pernah terang-terangan *menolak*.', say: 'Pemerintah Jembrana dan Pe Ha De I setempat pun pernah terang-terangan menolak.',
    world(W, lt, tg, sc, cam) {
      const { looks } = M(), tm = sc.wt('menolak'); W.time('day'); W.focus(112, GZ, 40);
      [[108.5, GZ - 3.5, 0], [110.3, GZ - 2.2, 1], [112.1, GZ - 3.4, 2], [109.4, GZ + 1.2, 1], [111.6, GZ + 1.8, 0]].forEach(([x, z, i], n) => W.actor('tl' + n, looks.BALI[i], x, z, act(lt, [[0, { expr: 'neutral' }], [tm - 0.1 + n * 0.05, { expr: 'determined', armR: 1.4, armL: 1.4, _d: 0.2 }]]), { h: 1.6, res: 320, step: 12 }));
      W.cam(cam, [k(0, [96.5, 3.1, GZ - 0.8], [110, 2.8, GZ - 0.8], 50), k(sc.dur, [98, 3.0, GZ - 0.8], [110, 2.8, GZ - 0.8], 48)], lt);
    },
  });
  // 17 --------------------------------------------------------------- not because we can't
  scene3d({
    id: 'mampu', text: 'Jadi selat ini dibiarkan. Bukan karena kita tak *mampu*…',
    world(W, lt, tg, sc, cam) { W.time('sore'); W.focus(0, 60, 90); W.bridge({ build: 1, ghost: true, alpha: 0.28 * (1 - seg(lt, sc.dur - 0.6, sc.dur)) }); W.cam(cam, [k(0, [0, 18, 160], [0, 14, 70], 44), k(sc.dur, [0, 16, 140], [0, 13, 70], 44)], lt); },
  });
  // 18 --------------------------------------------------------------- but because some things are kept apart
  scene3d({
    id: 'dijaga', text: 'Tapi karena ada yang sengaja *dijaga* tetap terpisah.',
    world(W, lt, tg, sc, cam) { W.time('sore'); W.focus(0, 0, 90); W.cam(cam, [k(0, [130, 55, 140], [-35, 0, -30], 50), k(sc.dur, [150, 75, 165], [-35, 0, -30], 50)], lt); },
  });
  // 19 --------------------------------------------------------------- the only way: cross the sea
  scene3d({
    id: 'seberang', text: 'Dan jalan ke Bali tetap sama: *menyeberang*.',
    world(W, lt, tg, sc, cam) { W.time('sore'); const f = W.ferry(1, tg); W.focus(f.position.x, f.position.z, 40); W.preset('dek', lt, tg, 1); const p = f.position; W.cam(cam, [k(0, [p.x - 9, p.y + 7.5, p.z + 7], [p.x + 4, p.y + 1, p.z], 46), k(sc.dur, [p.x - 13, p.y + 10, p.z + 10], [p.x + 30, p.y + 1, p.z], 46)], lt); },
  });

  // ---------------------------------------------------------------- overlays
  function label(ctx, lt, sc, t0, items) {
    const a = ease.outBack(seg(lt, t0, t0 + 0.35)); if (a <= 0) return;
    for (const [txt, x, y] of items) { ctx.save(); ctx.translate(x, y); ctx.scale(a, a); ctx.font = '900 70px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = 16; ctx.strokeStyle = '#1a1420'; ctx.strokeText(txt, 0, 0); ctx.fillStyle = '#fff'; ctx.fillText(txt, 0, 0); ctx.restore(); }
    // the gap arrow
    ctx.save(); ctx.globalAlpha = clamp(a); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 10; ctx.setLineDash([22, 14]); ctx.beginPath(); ctx.moveTo(380, 980); ctx.lineTo(700, 980); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#ffd23f'; for (const [x, d] of [[380, -1], [700, 1]]) { ctx.beginPath(); ctx.moveTo(x + d * 26, 980); ctx.lineTo(x - d * 4, 958); ctx.lineTo(x - d * 4, 1002); ctx.closePath(); ctx.fill(); }
    ctx.font = '900 54px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 12; ctx.strokeStyle = '#1a1420'; ctx.strokeText('± 2,5 km', 540, 1060); ctx.fillStyle = '#ffd23f'; ctx.fillText('± 2,5 km', 540, 1060); ctx.restore();
  }
  function naga(ctx, lt, sc) {
    const a = ease.outCubic(seg(lt, 0.1, 0.9)); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = 0.92 * a; const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([760 - u * 520 + Math.sin(u * 9 + lt * 2) * 50, 260 + Math.sin(u * 6 + lt * 1.5) * 90 + u * 120]); }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
    path(); ctx.lineWidth = 92; ctx.strokeStyle = '#2b2233'; ctx.stroke(); path(); ctx.lineWidth = 76; ctx.strokeStyle = '#6a8a5a'; ctx.stroke(); path(); ctx.lineWidth = 30; ctx.strokeStyle = '#c8b878'; ctx.stroke();
    for (let i = 2; i < 40; i += 2) { const [x, y] = pts[i]; ctx.beginPath(); ctx.moveTo(x - 14, y - 30); ctx.lineTo(x, y - 52); ctx.lineTo(x + 14, y - 30); ctx.fillStyle = '#c8a24a'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2b2233'; ctx.stroke(); }
    const [hx, hy] = pts[0]; ctx.save(); ctx.translate(hx, hy); ctx.beginPath(); ctx.ellipse(30, 0, 80, 55, -0.2, 0, 7); ctx.fillStyle = '#6a8a5a'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#2b2233'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-10, -50); ctx.lineTo(10, -110); ctx.lineTo(30, -55); ctx.lineTo(55, -120); ctx.lineTo(70, -45); ctx.closePath(); ctx.fillStyle = '#d8b04a'; ctx.fill(); ctx.stroke(); // crown
    ctx.beginPath(); ctx.arc(55, -10, 13, 0, 7); ctx.fillStyle = '#ffe9a0'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(58, -10, 5, 0, 7); ctx.fillStyle = '#2b2233'; ctx.fill();
    const fire = seg(lt, sc.wt('tewas') - 0.4, sc.wt('tewas')); if (fire > 0) { const g = ctx.createRadialGradient(150, 30, 10, 150, 30, 220 * fire); g.addColorStop(0, 'rgba(255,240,180,.95)'); g.addColorStop(0.5, 'rgba(255,140,60,.7)'); g.addColorStop(1, 'rgba(255,80,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(100, 20); ctx.lineTo(380, -60 * fire); ctx.lineTo(380, 160 * fire); ctx.closePath(); ctx.fill(); }
    ctx.restore(); ctx.restore();
  }
  function compareCard(ctx, lt, sc) {
    const a = ease.outBack(seg(lt, 0.05, 0.4)); if (a <= 0) return; const x0 = 110, y0 = 360, w = 860, h = 520;
    ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(540, y0 + h / 2); ctx.scale(0.85 + 0.15 * a, 0.85 + 0.15 * a); ctx.translate(-540, -(y0 + h / 2));
    ctx.fillStyle = 'rgba(16,40,60,.86)'; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#f4efe2'; ctx.stroke();
    const lab = (t, x, y, c = '#fff', sz = 44, al = 'left') => { ctx.font = `800 ${sz}px Inter, sans-serif`; ctx.textAlign = al; ctx.lineWidth = 9; ctx.strokeStyle = '#1a1420'; ctx.strokeText(t, x, y); ctx.fillStyle = c; ctx.fillText(t, x, y); };
    const maxW = 700, g1 = ease.outCubic(seg(lt, 0.3, 1.0)), g2 = ease.outCubic(seg(lt, 0.8, 1.9));
    lab('Selat Bali (tersempit)', x0 + 70, y0 + 110); ctx.fillStyle = '#5fb8e8'; ctx.beginPath(); ctx.roundRect(x0 + 70, y0 + 135, maxW * (2.5 / 5.4) * g1, 60, 14); ctx.fill(); lab('± 2,5 km', x0 + 80 + maxW * (2.5 / 5.4) * g1 + 16, y0 + 182, '#9fe0ff', 46);
    lab('Jembatan Suramadu', x0 + 70, y0 + 300); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(x0 + 70, y0 + 325, maxW * g2, 60, 14); ctx.fill(); if (g2 > 0.9) lab('5,4 km', x0 + 70 + maxW * g2 - 10, y0 + 445, '#ffd23f', 52, 'right');
    ctx.restore();
  }

  S.sfx = [
    { scene: 'hook', at: 0, type: 'waves', dur: 8, gain: 0.6 },
    { scene: 'hook', word: 'kilometer', type: 'pop' },
    { scene: 'nggak', word: 'nggak', type: 'powerdown', gain: 0.5 },
    { scene: 'suramadu', at: 0.05, type: 'whoosh', gain: 0.5 },
    { scene: 'suramadu', word: 'dua', type: 'pop' },
    { scene: 'kenapa', word: 'kenapa', type: 'boing', gain: 0.4 },
    { scene: 'ide', at: 0, type: 'brush', dur: 1.2, gain: 0.4 },
    { scene: 'tidak', word: 'tidak', type: 'thump', gain: 0.7 },
    { scene: 'arus', at: 0, type: 'waves', dur: 6, gain: 1.0 },
    { scene: 'arus', word: 'ganas', type: 'swell', dur: 2, gain: 0.7 },
    { scene: 'teknik', word: 'teknik', type: 'chime', gain: 0.5 },
    { scene: 'spiritual', at: 0, type: 'gong', gain: 0.4 },
    { scene: 'menyatu', at: 0.1, type: 'swell', dur: 2.4, gain: 0.5 },
    { scene: 'sidi', word: 'gemar', type: 'pops', dur: 0.6, gain: 0.4 },
    { scene: 'naga', word: 'naga', type: 'gong', gain: 0.5 },
    { scene: 'naga', word: 'tewas', type: 'boom', gain: 0.6 },
    { scene: 'mahal', at: 0, type: 'rumble', dur: 1.8, gain: 0.7 },
    { scene: 'tongkat', word: 'tongkatnya', type: 'boom', gain: 0.7 },
    { scene: 'terbelah', at: 0.2, type: 'rumble', dur: 2.6, gain: 1.0 },
    { scene: 'terbelah', word: 'terbelah', type: 'crumble', gain: 0.6 },
    { scene: 'awasi', word: 'diawasi', type: 'whistle', gain: 0.5 },
    { scene: 'tolak', word: 'menolak', type: 'thump', gain: 0.6 },
    { scene: 'dijaga', at: 0, type: 'waves', dur: 6, gain: 0.5 },
    { scene: 'seberang', at: 0, type: 'waves', dur: 6, gain: 0.6 },
  ];
  S.music.mood = { hook: 'light', nggak: 'light', suramadu: 'light', kenapa: 'light', ide: 'light', tidak: 'tense', arus: 'action', mahal: 'tense', teknik: 'calm', spiritual: 'calm', menyatu: 'calm', sidi: 'calm', naga: 'action', tongkat: 'tense', terbelah: 'action', sepele: 'calm', awasi: 'light', tolak: 'tense', mampu: 'calm', dijaga: 'calm', seberang: 'calm' };

  root.ENG.buildTimeline(S);
  root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
