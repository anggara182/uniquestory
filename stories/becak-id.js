/* =========================================================================
 * stories/becak-id.js — "Becak Jakarta Dibuang ke Laut" (3D, ~90 s) · set jakarta
 * Facts: becak were banned in Jakarta by Perda DKI No. 11/1988; from 1990 Governor Wiyogo Atmodarminto's teams seized
 * them in mass raids; >150,000 becak were confiscated and destroyed, most dumped into Jakarta Bay (Teluk Jakarta) as
 * artificial reefs / rumpon for fish. Reasons given: congestion, slowness, "not humane" (exploitation). Many drivers went
 * home to their villages; some hid their becak and played cat-and-mouse with officers; by 1991 they had virtually vanished
 * from the streets. In 2018 Governor Anies Baswedan floated letting becak operate again in some areas — a city-wide row.
 * Sources: ANU/University of Sydney paper on the Jakarta becak ban (1990 elimination teams, dumping in Jakarta Bay),
 * Medcom.id ("Becak Jakarta riwayatmu kini", 150k seized, rumpon), Christian Science Monitor 29 Mar 1990, CNN Indonesia 2018.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'becak-id', lang: 'id', title: 'Becak Jakarta Dibuang ke Laut',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['becak-id'],
    world3d: { set: 'jakarta', res: 0.667, bloom: 0.32, opts: {} },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#becak', '#jakarta', '#sejarahjakarta', '#faktaunik', '#sejarahindonesia'],
      caption: 'Ribuan becak Jakarta sengaja dibuang ke laut… sama pemerintahnya sendiri 😳\n\nAlasannya biar nggak macet. Hasilnya? Kamu tau sendiri.\n\nFollow untuk kisah unik lainnya 👀\n\n#becak #jakarta #sejarahjakarta #faktaunik #sejarahindonesia #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.mystery }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const RF = { x: 4, z: -100 }, PK = { x: 8.3, z: 22 }, TRK = { x: 5.4, z: -14 }, DP = { x: -26, z: -43 }, BG = { x: 22, z: -74 };
  const SB = -13.0;   // ~seabed height at the reef (the set clamps the camera above it)
  const street = (W, lt, tg, o = {}) => { W.preset('jalan', lt, tg, o); W.focus(2, 10, 40); };
  const card = (rows, title) => (ctx, lt) => root.C3D.card(ctx, lt, rows, { title, y0: 330 });
  const label = (ctx, lt, t1, t2) => { const a = clamp(lt / 0.4); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(40,30,20,.86)'; ctx.beginPath(); ctx.roundRect(130, 300, 820, t2 ? 210 : 130, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#f4efe2'; ctx.stroke();
    ctx.textAlign = 'center'; ctx.font = '800 58px Inter, sans-serif'; ctx.lineWidth = 9; ctx.strokeStyle = '#1a1420'; ctx.strokeText(t1, 540, 385); ctx.fillStyle = '#ffd23f'; ctx.fillText(t1, 540, 385); if (t2) { ctx.font = '800 46px Inter, sans-serif'; ctx.strokeText(t2, 540, 465); ctx.fillStyle = '#fff'; ctx.fillText(t2, 540, 465); } ctx.restore(); };

  sc3({ id: 'hook', text: 'Ini bukan bangkai kapal. Coba liat lagi. Roda. Tenda. Sadel. Itu… *becak*.',
    world(W, lt, tg, sc, cam) { W.focus(RF.x, RF.z, 30); W.cam(cam, [k(0, [RF.x - 1.2, SB + 1.7, RF.z + 4.6], [RF.x, SB + 0.75, RF.z], 44), k(sc.dur, [RF.x - 0.8, SB + 1.45, RF.z + 3.4], [RF.x, SB + 0.7, RF.z], 42)], lt); } });
  sc3({ id: 'ribuan', text: 'Dan bukan cuma satu. Puluhan ribu becak Jakarta *sengaja* dicemplungin ke laut. Sama pemerintahnya sendiri.',
    world(W, lt, tg, sc, cam) { W.focus(RF.x, RF.z, 40); W.cam(cam, [k(0, [RF.x - 9, SB + 3.4, RF.z + 9], [RF.x, SB + 0.5, RF.z - 2], 50), k(sc.dur, [RF.x - 13, SB + 5, RF.z + 12], [RF.x, SB + 0.5, RF.z - 3], 52)], lt); } });
  sc3({ id: 'mundur', text: 'Kok bisa? Kita *mundur* dulu ke Jakarta, akhir tahun delapan puluhan.',
    world(W, lt, tg, sc, cam) { street(W, lt, tg); W.focus(0, 30, 70); W.cam(cam, [k(0, [0, 34, -36], [0, 0, 50], 50), k(sc.dur, [-2, 14, -20], [2, 1, 30], 50)], lt); } });
  sc3({ id: 'raja', text: 'Dulu becak itu rajanya jalanan. Ojol zaman itu? Ya *ini*.',
    world(W, lt, tg, sc, cam) { street(W, lt, tg); { const bz = 22.2 + 1.5 * sc.start - 1.5 * 20.1; W.cam(cam, [k(0, [3.5, 2.3, bz - 6.4], [6.0, 1.15, bz + 2.0], 48), k(sc.dur, [3.6, 2.1, bz + 1.5 * sc.dur - 5.4], [6.0, 1.15, bz + 1.5 * sc.dur + 2.0], 46)], lt); } } });
  sc3({ id: 'banyak', text: 'Jumlahnya lebih dari *seratus ribu*. Mangkal di tiap pengkolan, nganter ibu-ibu ke pasar.',
    world(W, lt, tg, sc, cam) { street(W, lt, tg, { pkSay: 'Becak, Bu?' }); W.cam(cam, [k(0, [4.0, 1.7, 12.5], [8.2, 0.95, 24], 46), k(sc.dur, [4.0, 1.6, 14], [8.2, 0.95, 26], 44)], lt); } });
  sc3({ id: 'macet', text: 'Tapi pemerintah nganggep becak bikin *macet*. Lambat. Dan katanya… nggak manusiawi.',
    world(W, lt, tg, sc, cam) { street(W, lt, tg); W.cam(cam, [k(0, [0.3, 1.5, 2], [5, 1.0, 22], 44), k(sc.dur, [0.3, 1.6, 6], [5.4, 1.0, 26], 44)], lt); } });
  sc3({ id: 'perda', text: 'Tahun 1988 keluar perda. Becak resmi *dilarang* di Jakarta.',
    world(W, lt, tg, sc, cam) { street(W, lt, tg); W.focus(0, 30, 60); W.cam(cam, [k(0, [-6, 9, -16], [3, 1, 20], 48), k(sc.dur, [-5, 7.5, -12], [3, 1, 22], 48)], lt); },
    overlay(ctx, lt, p, sc) { label(ctx, lt - sc.wt('perda') + 0.2, 'PERDA DKI No. 11/1988', 'becak dilarang'); } });
  sc3({ id: 'razia', text: 'Terus tahun 1990, Gubernur Wiyogo mulai razia *besar-besaran*.',
    world(W, lt, tg, sc, cam) { street(W, lt, tg); W.preset('razia', lt, tg, { k: 0.2 }); W.focus(TRK.x, TRK.z, 30); W.cam(cam, [k(0, [-4, 4.5, 2], [4.5, 1.2, -12], 48), k(sc.dur, [-3, 3.6, 0], [4.5, 1.2, -12], 46)], lt); } });
  sc3({ id: 'kejar', text: 'Petugas nyegat becak di jalan. Disita. Langsung *dinaikin* truk.',
    world(W, lt, tg, sc, cam) { const u = clamp(lt / sc.dur); street(W, lt, tg); W.preset('razia', lt, tg, { k: 0.2 + u * 0.8, ptSay: lt > sc.wt('Disita') ? 'Sita!' : undefined, point: true, abSay: lt > sc.wt('Langsung') ? 'Pak, jangan, Pak!' : undefined }); W.focus(TRK.x, TRK.z, 25); W.cam(cam, [k(0, [-0.4, 2.7, -0.5], [4.0, 1.2, -11], 46), k(sc.dur, [-0.2, 2.5, -2.0], [4.2, 1.3, -11.5], 44)], lt); } });
  sc3({ id: 'abang', text: 'Coba bayangin kamu abangnya. Satu-satunya alat cari duit kamu… diangkut di depan *mata*.',
    world(W, lt, tg, sc, cam) { street(W, lt, tg); W.preset('razia', lt, tg, { k: 0.9, abExpr: 'cry' }); W.focus(TRK.x, TRK.z, 25); W.cam(cam, [k(0, [0.0, 1.75, -13.8], [TRK.x - 3.2, 1.5, TRK.z + 4.25], 40), k(sc.dur, [0.6, 1.7, -13.0], [TRK.x - 3.2, 1.55, TRK.z + 4.25], 34)], lt); } });
  sc3({ id: 'gudang', text: 'Becak sitaan numpuk. Kayak *gunung*.',
    world(W, lt, tg, sc, cam) { W.preset('depot', lt, tg); W.focus(DP.x, DP.z, 30); W.cam(cam, [k(0, [-6, 6.5, -30], [DP.x, 1.5, DP.z], 46), k(sc.dur, [-8, 9, -26], [DP.x, 1.2, DP.z], 48)], lt); } });
  sc3({ id: 'tebak', text: 'Terus semua becak ini dibuang ke mana? Coba *tebak*.',
    world(W, lt, tg, sc, cam) { W.preset('depot', lt, tg); W.focus(DP.x, DP.z, 30); W.cam(cam, [k(0, [-9.6, 1.8, -36], [DP.x + 14.5, 1.4, DP.z - 3], 44), k(sc.dur, [-9.2, 1.75, -38], [DP.x + 14.8, 1.4, DP.z - 4], 40)], lt); } });
  sc3({ id: 'laut', text: 'Ke *laut*. Diangkut ke tengah, terus dicemplungin ke Teluk Jakarta.',
    world(W, lt, tg, sc, cam) { W.preset('laut', lt, tg); W.focus(BG.x, BG.z, 30); W.cam(cam, [k(0, [38, 4.4, -60], [26.5, -0.3, -75], 46), k(sc.dur, [36.5, 4.0, -62], [26.5, -0.3, -75], 44)], lt); } });
  sc3({ id: 'rumpon', text: 'Alasannya? Biar jadi *rumpon*. Rumah buat ikan.',
    world(W, lt, tg, sc, cam) { W.focus(RF.x, RF.z, 30); const a = 0.8 + lt * 0.08; W.cam(cam, [k(0, [RF.x + Math.cos(a) * 5, SB + 2.2, RF.z + Math.sin(a) * 5], [RF.x, SB + 1.0, RF.z], 46), k(sc.dur, [RF.x + Math.cos(a) * 4.4, SB + 2.0, RF.z + Math.sin(a) * 4.4], [RF.x, SB + 1.0, RF.z], 46)], 0); },
    overlay(ctx, lt, p, sc) { label(ctx, lt - sc.wt('rumpon') + 0.2, 'RUMPON', 'rumah buatan buat ikan'); } });
  sc3({ id: 'ikan', text: 'Becak yang dulu nganter orang ke pasar, sekarang jadi tempat ikan *ngumpet*.',
    world(W, lt, tg, sc, cam) { W.focus(RF.x, RF.z, 30); W.cam(cam, [k(0, [RF.x - 9, SB + 2.0, RF.z - 4], [RF.x - 4, SB + 1.6, RF.z - 3], 46), k(sc.dur, [RF.x - 7.5, SB + 1.8, RF.z - 3.4], [RF.x - 3, SB + 1.6, RF.z - 3], 44)], lt); } });
  sc3({ id: 'ngumpet', text: 'Banyak abang becak pulang kampung. Ada juga yang ngumpetin becaknya, main *kucing-kucingan* sama petugas.',
    world(W, lt, tg, sc, cam) { street(W, lt, tg, { pkSay: 'Sstt… ada petugas!' }); W.sleepy(false); W.cam(cam, [k(0, [4.0, 1.6, 33], [8.2, 1.0, 26], 44), k(sc.dur, [4.0, 1.55, 31], [8.2, 1.0, 25], 40)], lt); } });
  sc3({ id: 'anies', text: 'Tahun 2018, Gubernur Anies sempet mau ngizinin becak balik. Langsung *ribut* se-Jakarta.',
    world(W, lt, tg, sc, cam) { W.era('now'); street(W, lt, tg); W.focus(0, 20, 60); W.cam(cam, [k(0, [-5, 8, -24], [2, 1, 20], 48), k(sc.dur, [-4, 6.5, -20], [2, 1, 22], 48)], lt); },
    overlay(ctx, lt, p, sc) { label(ctx, lt - sc.wt('2018') + 0.2, '2018', 'wacana becak balik → ribut'); } });
  sc3({ id: 'sekarang', text: 'Sekarang jalan gede diisi ojol. Becak? Udah hampir *punah*.',
    world(W, lt, tg, sc, cam) { W.era('now'); street(W, lt, tg); W.cam(cam, [k(0, [-8.0, 1.8, 12], [-4, 1.0, 30], 46), k(sc.dur, [-8.2, 1.7, 16], [-4, 1.0, 34], 44)], lt); } });
  sc3({ id: 'punch', text: 'Becaknya dibuang ke laut biar Jakarta nggak macet. Tiga puluh tahun kemudian? Masih *macet*. Jadi yang salah becaknya… atau mobil kamu?',
    world(W, lt, tg, sc, cam) { W.era('now'); street(W, lt, tg); W.focus(0, 0, 60); W.cam(cam, [k(0, [-1.5, 3.2, -34], [1.5, 1.0, -6], 46), k(sc.dur, [-3, 26, -60], [0, 0, 20], 50)], lt); } });

  S.sfx = [{ scene: 'hook', at: 0, type: 'swell', dur: 3, gain: 0.4 }, { scene: 'hook', word: 'becak', type: 'thump', gain: 0.7 }, { scene: 'ribuan', word: 'sengaja', type: 'thump', gain: 0.5 }, { scene: 'mundur', word: 'mundur', type: 'slideDown', gain: 0.5 },
    { scene: 'raja', word: 'ini', type: 'pop' }, { scene: 'banyak', word: 'seratus', type: 'chime', gain: 0.5 }, { scene: 'macet', word: 'macet', type: 'boing', gain: 0.4 }, { scene: 'perda', word: 'dilarang', type: 'thump', gain: 0.6 },
    { scene: 'razia', word: 'besar', type: 'rumble', dur: 2, gain: 0.5 }, { scene: 'kejar', word: 'Disita', type: 'thump', gain: 0.6 }, { scene: 'gudang', word: 'gunung', type: 'thump', gain: 0.5 }, { scene: 'tebak', word: 'tebak', type: 'pop' },
    { scene: 'laut', at: 0.2, type: 'waves', dur: 4, gain: 0.5 }, { scene: 'laut', word: 'laut', type: 'pour', gain: 0.5 }, { scene: 'rumpon', word: 'rumpon', type: 'pops', gain: 0.4 }, { scene: 'ngumpet', word: 'kucing', type: 'boing', gain: 0.4 },
    { scene: 'anies', word: 'ribut', type: 'thump', gain: 0.5 }, { scene: 'sekarang', word: 'punah', type: 'pop' }, { scene: 'punch', word: 'macet', type: 'thump', gain: 0.7 }];
  S.music.mood = { hook: 'tense', ribuan: 'tense', mundur: 'calm', raja: 'light', banyak: 'light', macet: 'tense', perda: 'tense', razia: 'tense', kejar: 'tense', abang: 'calm', gudang: 'tense', tebak: 'tense', laut: 'tense', rumpon: 'calm', ikan: 'calm', ngumpet: 'light', anies: 'tense', sekarang: 'light', punch: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
