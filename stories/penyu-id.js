/* =========================================================================
 * stories/penyu-id.js — "Penyu Pulang Tanpa Google Maps" (3D, ~90 s) · set pesisir (opts.penyu)
 * Facts: sea turtles return to nest near the beach where they hatched (natal homing) after decades at sea (maturity
 * ~20–30 years), using geomagnetic imprinting — hatchlings learn the magnetic signature of their home coast
 * (Lohmann lab; Brothers & Lohmann 2018). A clutch is ~100 eggs. Sex is set by nest/sand temperature (warmer →
 * females). In the northern Great Barrier Reef >99% of young green turtles are female (Jensen et al. 2018,
 * Current Biology). Hatchlings crawl toward the brightest horizon (moonlit sea); artificial lights (street lamps,
 * hotels, torches) disorient them inland. Roughly 1 in 1,000 hatchlings survives to adulthood (common estimate).
 * Indonesia hosts six of the world's seven sea-turtle species.
 * Sources: Lohmann lab papers (JEB; Current Biology 2018), Wikipedia (Sea turtle migration), CSIRO (light pollution),
 * Jensen et al. 2018, WWF Indonesia.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'penyu-id', lang: 'id', title: 'Penyu Pulang Tanpa Google Maps',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['penyu-id'],
    world3d: { set: 'pesisir', res: 0.667, bloom: 0.4, opts: { penyu: true } },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#penyu', '#tukik', '#faktaunik', '#lautindonesia', '#konservasi'],
      caption: 'Kamu ke mall aja nyasar. Penyu? Pulang ke pantai tempat dia lahir… 30 tahun kemudian, tanpa HP 🐢🧭\n\nDan senter HP kamu bisa bikin bayinya nyasar.\n\nFollow untuk kisah unik lainnya 👀\n\n#penyu #tukik #faktaunik #lautindonesia #konservasi #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const M = [-1.5, -25], N = [1.5, -21.5];
  const day = (W, lt, tg) => { W.time('day'); W.preset('pagi', lt, tg); };
  const night = (W, lt, tg, o) => { W.time('night'); W.preset('penyu', lt, tg, o); };
  const card = (rows, title) => (ctx, lt) => root.C3D.card(ctx, lt, rows, { title, y0: 330 });

  sc3({ id: 'hook', text: 'Kamu ke mall aja masih nyasar, padahal ada Google Maps. *Penyu*? Pulang ke pantai tempat dia lahir… tanpa HP.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.cam(cam, [k(0, [0.3, 2.4, 7], [0, 1.0, -24], 46), k(sc.dur, [0.2, 2.2, 3], [0, 0.8, -26], 44)], lt); } });
  sc3({ id: 'tahun', text: 'Dan pulangnya bukan seminggu kemudian. Tapi *20 sampai 30 tahun* kemudian.', say: 'Dan pulangnya bukan seminggu kemudian. Tapi dua puluh sampai tiga puluh tahun kemudian.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); const p = W.swim(1, tg); W.cam(cam, [k(0, [p[0] + 3.5, 1.6, p[1] + 5], [p[0], -0.1, p[1]], 46), k(sc.dur, [p[0] + 3, 1.4, p[1] + 4.2], [p[0], -0.1, p[1]], 42)], 0); } });
  sc3({ id: 'ribuan', text: 'Setelah keliling laut lepas ribuan kilometer. Iya, *ribuan*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.cam(cam, [k(0, [0, 22, -14], [0, 0, -140], 46), k(sc.dur, [0, 30, -30], [0, 0, -160], 46)], lt); } });
  sc3({ id: 'netas', text: 'Kok bisa? Waktu baru netas, bayi penyu *ngerekam* medan magnet pantai kelahirannya.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { noCrowd: true }); W.hatch({ t: 1 + lt * 0.8 }); W.cam(cam, [k(0, [N[0] + 1.6, 0.75, N[1] + 1.9], [N[0], 0.05, N[1] - 0.6], 48), k(sc.dur, [N[0] + 1.3, 0.7, N[1] + 1.4], [N[0], 0.05, N[1] - 1.2], 46)], lt); } });
  sc3({ id: 'kompas', text: 'Tiap pantai punya tanda tangan magnet sendiri. Jadi di kepalanya ada *kompas* yang nyimpen alamat rumah.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg); W.hatch({ t: 3 + lt * 0.8 }); W.cam(cam, [k(0, [9, 4.5, -12], [4, 0, -40], 46), k(sc.dur, [8, 4, -15], [4, 0, -44], 46)], lt); },
    overlay: card([['Pantai A', 'magnet kuat, miring'], ['Pantai B', 'magnet lemah, landai'], ['Bayi penyu', 'ngerekam: "RUMAH = A"']], 'ALAMAT RUMAH PENYU') });
  sc3({ id: 'pulang', text: 'Pas udah dewasa, dia tinggal ngikutin sinyal itu. Dan *pulang*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.cam(cam, [k(0, [3, 1.6, -44], [1, 1.5, -18], 46), k(sc.dur, [3, 1.8, -40], [1, 2, -14], 44)], lt); } });
  sc3({ id: 'malam', text: 'Penyu betina naik ke pantai malam-malam, gali lubang, terus bertelur. Bisa *seratus butir* sekali bertelur.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg); W.mom('dig'); W.cam(cam, [k(0, [M[0] + 1.6, 1.0, M[1] + 2.4], [M[0], 0.25, M[1]], 46), k(sc.dur, [M[0] + 1.2, 0.8, M[1] + 1.6], [M[0], 0.2, M[1] - 0.4], 42)], lt); } });
  sc3({ id: 'gila', text: 'Nah, ini *gilanya*.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { flash: 0 }); W.cam(cam, [k(0, [M[0] + 3, 4.2, M[1] + 10.5], [M[0], 0.6, M[1]], 44), k(sc.dur, [M[0] + 2.6, 3.8, M[1] + 9.5], [M[0], 0.6, M[1]], 42)], lt); } });
  sc3({ id: 'suhu', text: 'Jenis kelamin anaknya ditentuin sama *suhu pasir*.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg); W.cam(cam, [k(0, [M[0] + 0.6, 0.9, M[1] + 0.4], [M[0], 0.05, M[1] - 0.9], 46), k(sc.dur, [M[0] + 0.5, 0.75, M[1] + 0.1], [M[0], 0.05, M[1] - 0.9], 42)], lt); } });
  sc3({ id: 'panas', text: 'Pasir panas? Lahir *betina*. Pasir lebih adem? Lahir jantan.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.cam(cam, [k(0, [-8.5, 3.6, -11.5], [-12.5, 0.4, -20.5], 46), k(sc.dur, [-9, 3.2, -12.5], [-12.5, 0.4, -20.5], 44)], lt); },
    overlay: card([['Pasir panas', '→ BETINA', 1, '#ff6a8a'], ['Pasir adem', '→ JANTAN', 0.55, '#5fb8e8']], 'SUHU PASIR NENTUIN') });
  sc3({ id: 'bumi', text: 'Terus bumi makin panas. Coba tebak apa yang *terjadi*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.cam(cam, [k(0, [-20, 9, -10], [0, 0, -30], 46), k(sc.dur, [-16, 7, -13], [0, 0, -30], 46)], lt); } });
  sc3({ id: 'karang', text: 'Di utara Great Barrier Reef, Australia, lebih dari *99 persen* penyu mudanya betina.', say: 'Di utara Great Barrier Reef, Australia, lebih dari sembilan puluh sembilan persen penyu mudanya betina.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); const p = W.swim(2, tg); W.cam(cam, [k(0, [p[0] - 3, 1.8, p[1] + 5], [p[0], -0.1, p[1]], 46), k(sc.dur, [p[0] - 2.6, 1.6, p[1] + 4.2], [p[0], -0.1, p[1]], 42)], 0); },
    overlay: card([['Betina', '99%', 0.99, '#ff6a8a'], ['Jantan', '1%', 0.03, '#5fb8e8']], 'PENYU MUDA DI UTARA GBR') });
  sc3({ id: 'jantan', text: 'Penyu cowok? Makin *langka*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); const p = W.swim(4, tg); W.cam(cam, [k(0, [p[0] + 2.4, 1.3, p[1] + 3.4], [p[0], -0.1, p[1]], 46), k(sc.dur, [p[0] + 2, 1.2, p[1] + 3], [p[0], -0.1, p[1]], 42)], 0); } });
  sc3({ id: 'cahaya', text: 'Belum selesai. Pas netas, bayi penyu lari ke arah *cahaya* paling terang. Harusnya, pantulan bulan di laut.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { noCrowd: true }); W.hatch({ t: 2 + lt }); W.cam(cam, [k(0, [N[0] + 1.4, 0.9, N[1] + 1.6], [N[0], 0.0, N[1] - 3], 46), k(sc.dur, [N[0] + 1.0, 0.8, N[1] - 0.6], [N[0], 0.0, N[1] - 5], 46)], lt); } });
  sc3({ id: 'lampu', text: 'Tapi sekarang? Lampu jalan, lampu hotel, sampai *senter HP* kamu, bisa bikin mereka nyasar ke darat.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg, { flash: lt > sc.wt('senter') - 0.3 ? 5 : 0 }); W.hatch({ t: 2 + lt, lost: 0.45 }); W.cam(cam, [k(0, [N[0] + 1.2, 0.7, N[1] - 3.2], [N[0], 1.2, N[1] + 8], 48), k(sc.dur, [N[0] + 1.0, 0.8, N[1] - 2.4], [N[0], 1.6, N[1] + 10], 48)], lt); } });
  sc3({ id: 'satu', text: 'Dari seribu bayi penyu, kira-kira cuma *satu* yang hidup sampai dewasa.',
    world(W, lt, tg, sc, cam) { night(W, lt, tg); W.hatch({ t: 6 + lt, lost: 0.2 }); W.cam(cam, [k(0, [10, 6, -12], [2, 0, -28], 46), k(sc.dur, [12, 8, -8], [2, 0, -28], 46)], lt); },
    overlay: card([['Bayi penyu', '1.000'], ['Sampai dewasa', '± 1 ekor', 0.02, '#ffd23f']], 'PELUANG HIDUP') });
  sc3({ id: 'indonesia', text: 'Dan Indonesia punya enam dari tujuh jenis penyu di dunia. Pantainya? *Pantai kita*.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.preset('lepas', lt, tg); W.hatch({ t: 4 + lt }); W.cam(cam, [k(0, [4, 2.4, -20], [0, 0.6, -28], 46), k(sc.dur, [8, 6, -12], [0, 0.4, -28], 46)], lt); } });
  sc3({ id: 'punch', text: 'Jadi kalau kamu nonton penyu bertelur, *matiin* senter HP kamu. Dia nyari jalan pulang 30 tahun. Masa kalah sama flash kamu?', say: 'Jadi kalau kamu nonton penyu bertelur, matiin senter HP kamu. Dia nyari jalan pulang tiga puluh tahun. Masa kalah sama flash kamu?',
    world(W, lt, tg, sc, cam) { const off = lt > sc.wt('matiin') + 0.2; night(W, lt, tg, { flash: off ? 0 : 5, stop: !off, say: !off && lt > sc.wt('matiin') - 0.8 ? 'MATIIN!' : null, rangerExpr: off ? 'smile' : 'determined' }); W.mom('dig'); W.cam(cam, [k(0, [M[0] + 3, 2.0, M[1] + 6.2], [M[0] - 1, 1.2, M[1] + 1.5], 44), k(sc.dur, [M[0] + 7, 6, M[1] + 14], [M[0], 0.5, M[1] - 4], 46)], lt); } });

  S.sfx = [{ scene: 'hook', word: 'penyu', type: 'boing', gain: 0.35 }, { scene: 'tahun', at: 0, type: 'waves', dur: 6, gain: 0.5 }, { scene: 'kompas', word: 'kompas', type: 'chime', gain: 0.5 }, { scene: 'malam', word: 'seratus', type: 'pop' }, { scene: 'gila', word: 'gilanya', type: 'thump', gain: 0.5 }, { scene: 'panas', word: 'betina', type: 'pop' }, { scene: 'karang', word: 'persen', type: 'chime', gain: 0.5 }, { scene: 'lampu', word: 'senter', type: 'slideDown', gain: 0.4 }, { scene: 'punch', word: 'matiin', type: 'thump', gain: 0.6 }];
  S.music.mood = { hook: 'light', tahun: 'light', ribuan: 'light', netas: 'calm', kompas: 'calm', pulang: 'light', malam: 'calm', gila: 'tense', suhu: 'tense', panas: 'tense', bumi: 'tense', karang: 'tense', jantan: 'tense', cahaya: 'calm', lampu: 'tense', satu: 'calm', indonesia: 'light', punch: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
