/* =========================================================================
 * stories/bajo-id.js — "Suku yang Tubuhnya Berevolusi Buat Nyelam" (3D, ~90 s) · set bajo
 * Facts: the Bajau/Bajo ("sea nomads") of Indonesia, Malaysia and the Philippines live in stilt villages over the
 * sea; divers spend hours a day underwater hunting with spears and home-made wooden goggles, to ~70 m. Ilardo et al.
 * (Cell, 2018) measured spleens by ultrasound in Jaya Bakti (Central Sulawesi): the Bajau median spleen was ~50%
 * larger than that of the land-dwelling Saluan; the difference held for non-diving Bajau too → genetic (selection
 * signals incl. PDE10A). During a dive the spleen contracts, releasing oxygen-rich red blood cells.
 * Sources: National Geographic (2018), UC Berkeley News (2018), NPR (2018), Science News (2018).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, seg, ease, act } = root.ENG;
  const M = () => root.W3D.mod, k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'bajo-id', lang: 'id', title: 'Suku yang Tubuhnya Berevolusi Buat Nyelam',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['bajo-id'],
    world3d: { set: 'bajo', res: 0.667, bloom: 0.3 },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#sukubajo', '#bajau', '#pengembaralaut', '#sains', '#wakatobi'],
      caption: 'Ada orang Indonesia yang tubuhnya berevolusi buat nyelam. Serius, limpanya sampai 50% lebih besar 🌊🫁\n\nIni suku Bajo, si pengembara laut.\n\nFollow untuk kisah unik lainnya 👀\n\n#sukubajo #bajau #pengembaralaut #sains #faktaunik #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; // casual voice at natural pace → ~90 s S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });

  sc3({ id: 'hook', text: 'Ada orang Indonesia yang tubuhnya *berevolusi* buat nyelam.',
    world(W, lt, tg, sc, cam) { W.preset('laut', lt, tg); W.focus(0, -30, 30); W.cam(cam, [k(0, [1, -6.0, -19], [0, -7.4, -30], 50), k(sc.dur, [0.5, -6.4, -21.5], [0, -7.6, -30], 50)], lt); } });
  sc3({ id: 'serius', text: 'Serius. Ini bukan soal latihan doang, tapi *beda di tubuhnya*.',
    world(W, lt, tg, sc, cam) { W.preset('laut', lt, tg); W.focus(0, -30, 30); W.cam(cam, [k(0, [-8, -7, -22], [0, -9, -30], 48), k(sc.dur, [-6, -8, -25], [0, -9.5, -30], 48)], lt); } });
  sc3({ id: 'bajo', text: 'Mereka *suku Bajo*, sering dijuluki *pengembara laut*.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.focus(0, -20, 60); W.cam(cam, [k(0, [60, 34, 70], [0, 0, -20], 46), k(sc.dur, [48, 26, 58], [0, 0, -20], 46)], lt); } });
  sc3({ id: 'sebaran', text: 'Tersebar dari Sulawesi sampai *Filipina* dan *Malaysia*.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.focus(0, -20, 60); W.cam(cam, [k(0, [-50, 40, 60], [10, 0, -40], 46), k(sc.dur, [-40, 34, 52], [10, 0, -40], 46)], lt); },
    overlay(ctx, lt) { root.C3D.card(ctx, lt, [['Indonesia', 'Sulawesi, Wakatobi, dll'], ['Malaysia', 'Sabah'], ['Filipina', 'Mindanao, Sulu']], { title: 'WILAYAH SUKU BAJO', y0: 330 }); } });
  sc3({ id: 'rumah', text: 'Rumahnya aja dibangun *di atas laut*, nangkring di tiang-tiang kayu.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.focus(0, 10, 30); W.cam(cam, [k(0, [10, 1.2, 30], [2, 2.5, 14], 46), k(sc.dur, [7, 1.0, 28], [2, 2.8, 14], 46)], lt); } });
  sc3({ id: 'halaman', text: 'Laut itu *halaman rumah* mereka. Main, kerja, cari makan, semua di air.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.focus(-10, 0, 40); W.cam(cam, [k(0, [-30, 8, 30], [0, 1, 0], 46), k(sc.dur, [-24, 6, 24], [0, 1.5, 0], 46)], lt); } });
  sc3({ id: 'anak', text: 'Anak-anaknya udah nyebur ke laut sejak *kecil banget*.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.focus(-5, 16, 25); W.cam(cam, [k(0, [-5, 3.6, 27], [-4.5, 1.6, 16.5], 50), k(sc.dur, [-5.5, 3.3, 25.5], [-4.5, 1.6, 16.5], 50)], lt); } });
  sc3({ id: 'berburu', text: 'Para penyelamnya bisa *berjam-jam* sehari di bawah air, berburu ikan pakai *tombak* dan kacamata kayu buatan sendiri.',
    world(W, lt, tg, sc, cam) { W.preset('laut', lt, tg); W.focus(-4, -28, 30); W.cam(cam, [k(0, [-3, -6.4, -21], [-4, -7.2, -29], 46), k(sc.dur, [1, -6.6, -22], [-2, -7.4, -29], 46)], lt); } });
  sc3({ id: 'dalam', text: 'Dalamnya? Bisa sampai sekitar *70 meter*.', say: 'Dalamnya? Bisa sampai sekitar tujuh puluh meter.',
    world(W, lt, tg, sc, cam) { W.preset('laut', lt, tg); W.focus(0, -40, 30); W.cam(cam, [k(0, [0, -2, -20], [0, -12, -40], 52), k(sc.dur, [0, -4, -24], [0, -14, -44], 54)], lt); } });
  sc3({ id: 'gedung', text: 'Itu kira-kira setinggi *gedung 20 lantai lebih*. Tanpa tabung oksigen.', say: 'Itu kira-kira setinggi gedung dua puluh lantai lebih. Tanpa tabung oksigen.',
    world(W, lt, tg, sc, cam) { W.preset('laut', lt, tg); W.focus(0, -40, 30); W.cam(cam, [k(0, [0, -4, -24], [0, -14, -44], 54), k(sc.dur, [0, -2, -20], [0, -4, -40], 54)], lt); } });
  sc3({ id: 'peneliti', text: 'Tahun 2018, peneliti *Melissa Ilardo* datang ke desa Jaya Bakti, Sulawesi Tengah.', say: 'Tahun dua ribu delapan belas, peneliti Melissa Ilardo datang ke desa Jaya Bakti, Sulawesi Tengah.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.preset('riset', lt, tg); W.focus(4, 16, 25); W.cam(cam, [k(0, [9, 3.6, 24], [5, 2.8, 16.5], 44), k(sc.dur, [8, 3.4, 22.5], [5, 2.8, 16.5], 42)], lt); } });
  sc3({ id: 'usg', text: 'Dia ukur *limpa* warga Bajo pakai alat USG.', say: 'Dia ukur limpa warga Bajo pakai alat u es ge.',
    world(W, lt, tg, sc, cam) { W.preset('riset', lt, tg); W.focus(3, 16, 15); W.cam(cam, [k(0, [4.6, 3.4, 20.5], [3, 3.4, 16.5], 40), k(sc.dur, [4.2, 3.3, 20], [3, 3.4, 16.5], 38)], lt); } });
  sc3({ id: 'hasil', text: 'Hasilnya? Limpa orang Bajo rata-rata sekitar *50 persen lebih besar* dari suku Saluan yang tinggal di darat.', say: 'Hasilnya? Limpa orang Bajo rata-rata sekitar lima puluh persen lebih besar dari suku Saluan yang tinggal di darat.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.focus(0, -10, 50); W.cam(cam, [k(0, [30, 14, 40], [0, 2, 0], 46), k(sc.dur, [24, 11, 34], [0, 2, 0], 46)], lt); },
    overlay(ctx, lt) { root.C3D.card(ctx, lt, [['Saluan (darat)', 'limpa normal', 0.62, '#9fb0c0'], ['Bajo (laut)', '±50% lebih besar', 0.93, '#ffd23f']], { title: 'UKURAN LIMPA', y0: 330 }); } });
  sc3({ id: 'fungsi', text: 'Emang limpa ngapain? Pas nyelam, limpa *nyusut* dan nyemprotin sel darah merah yang kaya *oksigen*.',
    world(W, lt, tg, sc, cam) { W.preset('laut', lt, tg); W.focus(0, -30, 25); W.cam(cam, [k(0, [3, -7.5, -24], [0, -8.5, -30], 44), k(sc.dur, [2, -8, -26], [0, -8.8, -30], 42)], lt); } });
  sc3({ id: 'tabung', text: 'Jadi limpa itu kayak *tabung oksigen cadangan*. Makin gede, makin banyak cadangannya.',
    world(W, lt, tg, sc, cam) { W.preset('laut', lt, tg); W.focus(0, -30, 30); W.cam(cam, [k(0, [-6, -6.2, -22], [0, -7.6, -31], 48), k(sc.dur, [-4, -6.4, -23.5], [0, -7.8, -31], 48)], lt); },
    overlay(ctx, lt) { root.C3D.card(ctx, lt, [['Nyelam →', 'limpa menyusut'], ['Darah kaya O₂', 'dipompa ke tubuh'], ['Limpa besar', 'cadangan lebih banyak']], { title: 'CARA KERJANYA', y0: 330 }); } });
  sc3({ id: 'gen', text: 'Dan ini bukan karena latihan. Bajo yang nggak nyelam pun limpanya tetap besar. Artinya, ini soal *gen*.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.focus(0, 0, 40); W.cam(cam, [k(0, [-14, 3.2, 26], [0, 2.6, 10], 46), k(sc.dur, [-12, 3, 23], [0, 2.6, 10], 46)], lt); } });
  sc3({ id: 'seleksi', text: 'Peneliti nyebut ini contoh *seleksi alam* pada manusia.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.preset('riset', lt, tg); W.focus(4, 16, 25); W.cam(cam, [k(0, [12, 5, 28], [4, 2.6, 16.5], 46), k(sc.dur, [10, 4.4, 26], [4, 2.6, 16.5], 46)], lt); } });
  sc3({ id: 'abad', text: 'Hidup di laut selama *berabad-abad*, pelan-pelan udah ngubah tubuh mereka.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.preset('laut', lt, tg); W.focus(0, -20, 50); W.cam(cam, [k(0, [0, 6, 40], [0, 1, 0], 46), k(sc.dur, [0, -1.5, 24], [0, -8, -20], 52)], lt); } });
  sc3({ id: 'punch', text: 'Buat kita, laut itu *batas*. Buat orang Bajo, laut itu *rumah*.',
    world(W, lt, tg, sc, cam) { W.preset('desa', lt, tg); W.focus(0, -20, 60); W.cam(cam, [k(0, [16, 6, 40], [0, 2, 0], 46), k(sc.dur, [50, 34, 90], [0, 0, -20], 46)], lt); } });

  S.sfx = [
    { scene: 'hook', at: 0, type: 'swell', dur: 3, gain: 0.5 }, { scene: 'bajo', at: 0, type: 'waves', dur: 8, gain: 0.6 }, { scene: 'anak', at: 0.3, type: 'chatter', gain: 0.5 },
    { scene: 'berburu', at: 0, type: 'swell', dur: 3, gain: 0.4 }, { scene: 'dalam', word: '70', type: 'slideDown', dur: 1.2, gain: 0.5 }, { scene: 'peneliti', word: 'melissa', type: 'chime', gain: 0.5 },
    { scene: 'usg', word: 'limpa', type: 'click', gain: 0.6 }, { scene: 'hasil', word: '50', type: 'pop' }, { scene: 'gen', word: 'gen', type: 'chime', gain: 0.6 }, { scene: 'punch', at: 0, type: 'waves', dur: 8, gain: 0.6 },
  ];
  S.music.mood = { hook: 'tense', serius: 'light', bajo: 'light', sebaran: 'light', rumah: 'light', anak: 'light', halaman: 'light', gedung: 'tense', seleksi: 'light', berburu: 'calm', dalam: 'tense', peneliti: 'light', usg: 'light', hasil: 'light', fungsi: 'calm', tabung: 'calm', gen: 'light', abad: 'calm', punch: 'calm' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
