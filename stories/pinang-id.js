/* =========================================================================
 * stories/pinang-id.js — "Panjat Pinang Dulu Tontonan Belanda" (3D, ~90 s) · set desa (bugis) + opts.pinang
 * Facts: in the colonial era panjat pinang was staged at Dutch festivities; only natives climbed, for prizes such as
 * cheese, sugar and shirts (luxuries for them then) while the Dutch watched and laughed (historian Asvi Warman Adam,
 * LIPI; Fandy Hutari dates it to at least the 1930s). Some sources trace a similar pole-climbing game to China
 * (Ming dynasty), so the colonial origin is disputed. After independence it became a 17 August staple and is now read
 * as teamwork/gotong royong: nobody reaches the top alone; the people at the bottom carry the rest.
 * Sources: detik (2019, sejarawan), Kompas TV, Bisnis/Kabar24 (2022), GNFI (2025), RRI, Antara.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp } = root.ENG;
  const k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'pinang-id', lang: 'id', title: 'Panjat Pinang Dulu Tontonan Belanda',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['pinang-id'],
    world3d: { set: 'desa', res: 0.667, bloom: 0.34, opts: { style: 'bugis', pinang: true } },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#panjatpinang', '#17agustus', '#sejarahindonesia', '#hutri', '#faktaunik'],
      caption: 'Kamu ketawa nonton panjat pinang tiap 17-an… dulu yang ketawa paling kenceng itu Belanda 😶\n\nTapi maknanya sekarang dibalik total.\n\nFollow untuk kisah unik lainnya 👀\n\n#panjatpinang #17agustus #sejarahindonesia #hutri #faktaunik #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const P = { x: 14, z: 2 };
  const at = (dx, y, dz) => [P.x + dx, y, P.z + dz];
  const now = (W, lt, tg, o = {}) => { W.time('day'); W.preset('kampung', lt, tg); W.preset('pinang', lt, tg, o); };
  const old = (W, lt, tg, o = {}) => { W.time('sepia'); W.preset('kampung', lt, tg); W.preset('pinang', lt, tg, o); };
  const TRIB = [P.x + 9.4, 2.9, P.z + 0.5];

  sc3({ id: 'hook', text: 'Tiap 17-an kamu pasti ketawa nonton panjat pinang. Licin, merosot, *jatuh*. Lucu banget.',
    world(W, lt, tg, sc, cam) { const s = clamp((lt - sc.wt('jatuh') + 0.6) / 1.2); now(W, lt, tg, { tiers: 2, climb: 0.55, slip: s }); W.focus(P.x, P.z, 25); W.cam(cam, [k(0, at(-9, 3.4, 7), at(0, 4.0, 0), 46), k(sc.dur, at(-7.5, 3.3, 6), at(0, 4.2, 0), 44)], lt); } });
  sc3({ id: 'belanda', text: 'Tapi tau nggak? Dulu yang ketawa paling kenceng itu… *orang Belanda*.',
    world(W, lt, tg, sc, cam) { old(W, lt, tg, { tiers: 2, climb: 0.3 }); W.focus(P.x + 8, P.z, 20); W.cam(cam, [k(0, at(3.5, 2.6, 4.5), TRIB, 44), k(sc.dur, at(4.6, 2.7, 3.6), TRIB, 40)], lt); } });
  sc3({ id: 'tontonan', text: 'Zaman kolonial, panjat pinang itu *tontonan* di pesta-pesta orang Belanda.',
    world(W, lt, tg, sc, cam) { old(W, lt, tg, { tiers: 3, climb: 0.2 }); W.focus(P.x, P.z, 35); W.cam(cam, [k(0, at(-24, 15, 20), at(2, 2, 0), 46), k(sc.dur, at(-19, 12, 16), at(2, 2.5, 0), 46)], lt); } });
  sc3({ id: 'pribumi', text: 'Yang manjat? *Pribumi*. Yang nonton sambil duduk santai? Belanda.',
    world(W, lt, tg, sc, cam) { old(W, lt, tg, { tiers: 3, climb: 0.4 }); W.focus(P.x + 4, P.z, 25); const u = clamp((lt - sc.wt('nonton')) / 1.4); W.cam(cam, [k(0, at(-6, 2.0, 6.5), at(0, 3.4, 0), 44), k(1, at(-6, 2.4, 6.5), at(9.2, 2.8, 0.5), 44)], u); } });
  sc3({ id: 'hadiah', text: 'Hadiahnya apa? Bukan motor. Bukan kulkas. Tapi *keju*, *gula*, sama kemeja.',
    world(W, lt, tg, sc, cam) { old(W, lt, tg, { tiers: 3, climb: 0.5, top: false }); W.focus(P.x, P.z, 15); const a = 0.6 + lt * 0.12; W.cam(cam, [k(0, [P.x + Math.cos(a) * 3.6, 8.2, P.z + Math.sin(a) * 3.6], at(0, 8.25, 0), 46), k(sc.dur, [P.x + Math.cos(a) * 3.2, 8.3, P.z + Math.sin(a) * 3.2], at(0, 8.25, 0), 46)], 0); } });
  sc3({ id: 'mewah', text: 'Buat kamu itu belanjaan minimarket. Buat rakyat zaman itu? *Barang mewah*.',
    world(W, lt, tg, sc, cam) { old(W, lt, tg, { tiers: 3, climb: 0.5 }); W.focus(P.x, P.z, 20); W.cam(cam, [k(0, at(-2.6, 0.7, 2.6), at(0, 7.6, 0), 52), k(sc.dur, at(-2.3, 0.8, 2.2), at(0, 8.0, 0), 50)], lt); } });
  sc3({ id: 'licin', text: 'Tiangnya dilumurin *oli*. Makin licin, makin lucu… buat yang nonton.',
    world(W, lt, tg, sc, cam) { const s = clamp((lt - sc.wt('licin')) / 1.6); old(W, lt, tg, { tiers: 3, climb: 0.7, slip: s }); W.focus(P.x, P.z, 15); W.cam(cam, [k(0, at(-2.4, 5.6, 2.4), at(0, 5.6, 0), 46), k(sc.dur, at(-2.6, 4.6, 2.2), at(0, 4.4, 0), 46)], lt); } });
  sc3({ id: 'rebut', text: 'Mereka berebut, jatuh bangun, ketimpa temen… demi *sekilo gula*.',
    world(W, lt, tg, sc, cam) { const s = clamp((lt - sc.wt('jatuh')) / 1.2) * (1 - clamp((lt - sc.wt('demi')) / 1.0)); old(W, lt, tg, { tiers: 3, climb: 0.4 + 0.3 * clamp(lt / sc.dur), slip: s }); W.focus(P.x, P.z, 20); W.cam(cam, [k(0, at(6, 2.2, -6), at(0, 3.6, 0), 46), k(sc.dur, at(5, 2.4, -5.2), at(0, 4.0, 0), 44)], lt); } });
  sc3({ id: 'ketawa', text: 'Dan orang Belanda? Nonton dari tribun sambil *ketawa-ketawa*.',
    world(W, lt, tg, sc, cam) { old(W, lt, tg, { tiers: 3, climb: 0.3, slip: 0.6 }); W.focus(P.x + 8, P.z, 18); W.cam(cam, [k(0, at(5.5, 2.4, 5.5), TRIB, 42), k(sc.dur, at(6.2, 2.5, 4.4), TRIB, 38)], lt); } });
  sc3({ id: 'nyesek', text: 'Coba bayangin kamu yang di bawah. Jatuh, diketawain, demi sepotong keju. *Nyesek* nggak?',
    world(W, lt, tg, sc, cam) { old(W, lt, tg, { tiers: 2, climb: 0.2 }); W.focus(P.x, P.z, 15); W.cam(cam, [k(0, at(-2.8, 1.3, 1.9), at(0, 1.4, 0), 46), k(sc.dur, at(-2.5, 1.2, 1.6), at(0, 1.5, 0), 42)], lt); } });
  sc3({ id: 'tiongkok', text: 'Eits, ada juga sejarawan yang bilang lomba kayak gini aslinya dari *Tiongkok*. Zaman Dinasti Ming.',
    world(W, lt, tg, sc, cam) { old(W, lt, tg, { tiers: 3, climb: 0.5 }); W.focus(0, 0, 50); W.cam(cam, [k(0, [-40, 28, -30], [10, 0, 4], 46), k(sc.dur, [-34, 24, -26], [10, 0, 4], 46)], lt); } });
  sc3({ id: 'rame', text: 'Tapi di negeri kita, yang bikin rame ya zaman *Belanda*.',
    world(W, lt, tg, sc, cam) { old(W, lt, tg, { tiers: 3, climb: 0.5 }); W.focus(P.x + 8, P.z, 20); W.cam(cam, [k(0, at(0, 6, -9), at(10, 3.5, 0), 44), k(sc.dur, at(1, 5.5, -8), at(10, 3.5, 1), 42)], lt); } });
  sc3({ id: 'merdeka', text: 'Terus Indonesia merdeka. Lomba ini nggak dibuang. Malah *wajib ada* tiap 17-an.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { tiers: 3, climb: 0.3 }); W.focus(0, 0, 60); W.cam(cam, [k(0, [-6, 12, -48], [2, 3, 0], 46), k(sc.dur, [-4, 9, -34], [2, 3, 0], 46)], lt); } });
  sc3({ id: 'sepeda', text: 'Hadiahnya sekarang sepeda, TV, rice cooker. Tapi rebutannya? *Sama*.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { tiers: 3, climb: 0.5, top: false }); W.focus(P.x, P.z, 15); const a = 2.4 + lt * 0.12; W.cam(cam, [k(0, [P.x + Math.cos(a) * 3.8, 8.0, P.z + Math.sin(a) * 3.8], at(0, 8.2, 0), 46), k(sc.dur, [P.x + Math.cos(a) * 3.3, 8.2, P.z + Math.sin(a) * 3.3], at(0, 8.2, 0), 46)], 0); } });
  sc3({ id: 'dibalik', text: 'Nah, ini gilanya. Maknanya *dibalik* total.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { tiers: 3, climb: 0.5, mc: 'AYO TERUS!' }); W.focus(P.x, P.z, 20); W.cam(cam, [k(0, at(-3, 2.2, -11.5), at(-2, 2.0, -10.4), 44), k(sc.dur, at(-4.5, 2.6, -14), at(0, 3.5, 0), 46)], lt); } });
  sc3({ id: 'sendiri', text: 'Coba kamu manjat sendirian. Nggak bakal *nyampe*. Sumpah.',
    world(W, lt, tg, sc, cam) { const s = clamp(((lt % 2.6) - 1.4) / 1.0); now(W, lt, tg, { tiers: 0, climb: 0.18 * (1 - s), slip: s > 0 ? s : 0 }); W.focus(P.x, P.z, 15); W.cam(cam, [k(0, at(-4.2, 1.8, 3.4), at(0, 2.2, 0), 46), k(sc.dur, at(-3.8, 1.7, 3.0), at(0, 2.2, 0), 44)], lt); } });
  sc3({ id: 'bawah', text: 'Harus ada yang jadi pijakan paling bawah. Diinjek. Kena oli. Dan dia *nggak dapet* hadiah.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { tiers: 4, climb: 0.3 }); W.focus(P.x, P.z, 15); W.cam(cam, [k(0, at(-2.9, 0.9, 1.7), at(0, 1.6, 0), 48), k(sc.dur, at(-2.6, 1.0, 1.4), at(0, 2.2, 0), 46)], lt); } });
  sc3({ id: 'nopang', text: 'Yang di atas bisa nyampe cuma karena ada yang *nopang* di bawah.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { tiers: 4, climb: 0.5 + 0.5 * clamp(lt / sc.dur) }); W.focus(P.x, P.z, 20); W.cam(cam, [k(0, at(-2.5, 1.0, 2.6), at(0, 2.5, 0), 50), k(sc.dur, at(-2.6, 1.0, 2.5), at(0, 7.5, 0), 50)], lt); } });
  sc3({ id: 'menang', text: 'Dan pas hadiahnya kesampean… semua *teriak* bareng.',
    world(W, lt, tg, sc, cam) { const win = lt > sc.wt('teriak') - 0.3; now(W, lt, tg, { tiers: 4, climb: 1, win, say: win ? 'DAPET!' : null }); W.focus(P.x, P.z, 25); W.cam(cam, [k(0, at(-8, 3.0, 6), at(0, 6.2, 0), 46), k(sc.dur, at(-10, 3.4, 7.5), at(0, 5.8, 0), 46)], lt); } });
  sc3({ id: 'gotong', text: 'Dulu tontonan buat penjajah. Sekarang simbol *gotong royong*.',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { tiers: 4, climb: 1, win: true }); W.focus(P.x, P.z, 40); W.cam(cam, [k(0, at(-14, 6, 12), at(0, 4, 0), 46), k(sc.dur, at(-22, 12, 18), at(0, 3, 0), 46)], lt); } });
  sc3({ id: 'punch', text: 'Jadi 17-an nanti, jangan cuma ketawa. Coba jadi yang paling bawah. *Berani nggak?*',
    world(W, lt, tg, sc, cam) { now(W, lt, tg, { tiers: 4, climb: 0.4 }); W.focus(P.x, P.z, 20); W.cam(cam, [k(0, at(-2.9, 0.9, 1.7), at(0, 1.5, 0), 48), k(sc.dur, at(-3.4, 1.4, 2.4), at(0, 6.5, 0), 50)], lt); } });

  S.sfx = [{ scene: 'hook', word: 'jatuh', type: 'slideDown', gain: 0.5 }, { scene: 'belanda', word: 'orang', type: 'thump', gain: 0.5 }, { scene: 'hadiah', word: 'keju', type: 'pop' }, { scene: 'licin', word: 'licin', type: 'slideDown', gain: 0.4 }, { scene: 'ketawa', word: 'ketawa', type: 'pops', dur: 0.6, gain: 0.4 }, { scene: 'dibalik', word: 'dibalik', type: 'boing', gain: 0.4 }, { scene: 'sendiri', word: 'nyampe', type: 'slideDown', gain: 0.4 }, { scene: 'menang', word: 'teriak', type: 'chime', gain: 0.6 }];
  S.music.mood = { hook: 'light', belanda: 'tense', tontonan: 'tense', pribumi: 'tense', hadiah: 'tense', mewah: 'tense', licin: 'tense', rebut: 'tense', ketawa: 'tense', nyesek: 'calm', tiongkok: 'calm', rame: 'calm', merdeka: 'light', sepeda: 'light', dibalik: 'light', sendiri: 'light', bawah: 'calm', nopang: 'light', menang: 'light', gotong: 'light', punch: 'calm' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
