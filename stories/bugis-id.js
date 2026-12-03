/* =========================================================================
 * stories/bugis-id.js — "Pindahan, Rumahnya Ikut Dibawa" (3D, ~90 s) · set desa (bugis)
 * Facts: Mappalette Bola (Bugis, South Sulawesi): a wooden stilt house is moved whole to a new plot by communal
 * labour — dozens, sometimes hundreds of residents. Long bamboo poles are lashed to the posts as handles; for short
 * moves a house may be pushed. Reasons: the land was sold / the owner moves to another plot; moving it whole honours
 * the house's cultural and spiritual value. Called Marakka' Bola in Barru, Masoppo Bola in Bone. Bugis houses are
 * framed from posts and beams joined with wooden pegs. Sources: GNFI (2017), detik properti (2023), p2k Marakka' Bola.
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, seg, ease, act } = root.ENG;
  const M = () => root.W3D.mod, k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'bugis-id', lang: 'id', title: 'Pindahan, Rumahnya Ikut Dibawa',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['bugis-id'],
    world3d: { set: 'desa', res: 0.667, bloom: 0.3, opts: { style: 'bugis' } },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#mappalettebola', '#bugis', '#sulawesiselatan', '#gotongroyong', '#budayaindonesia'],
      caption: 'Bayangin pindahan… tapi rumahnya ikut dibawa. Utuh. Diangkat ramai-ramai satu kampung 😳🏠\n\nIni Mappalette Bola, tradisi suku Bugis.\n\nFollow untuk kisah unik lainnya 👀\n\n#mappalettebola #bugis #sulawesiselatan #gotongroyong #budayaindonesia #faktaunik #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; // casual voice at natural pace → ~90 s S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.bright }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const H = (W, kk) => W.house(kk);   // house position along A→B
  const camOn = (W, kk, off, look = [0, 2.5, 0], f = 44) => { const h = H(W, kk); return k(0, [h.x + off[0], off[1], h.z + off[2]], [h.x + look[0], look[1], h.z + look[2]], f); };

  sc3({ id: 'hook', text: 'Bayangin kamu pindahan, terus… *rumahnya ikut dibawa*. Utuh.',
    world(W, lt, tg, sc, cam) { const kk = 0.15 + 0.1 * clamp(lt / sc.dur); W.preset('angkat', lt, tg, { k: kk, lift: 1 }); W.preset('kampung', lt, tg); const h = H(W, kk); W.focus(h.x, h.z, 45); W.cam(cam, [k(0, [h.x + 34, 24, h.z - 26], [h.x, 2, h.z], 46), k(sc.dur, [h.x + 24, 16, h.z - 18], [h.x, 2.5, h.z], 44)], lt); } });
  sc3({ id: 'nama', text: 'Ini beneran ada. Namanya *Mappalette Bola*, tradisi suku Bugis di Sulawesi Selatan.',
    world(W, lt, tg, sc, cam) { const kk = 0.25 + 0.08 * clamp(lt / sc.dur); W.preset('angkat', lt, tg, { k: kk, lift: 1 }); W.preset('kampung', lt, tg); const h = H(W, kk); W.focus(h.x, h.z, 30); W.cam(cam, [k(0, [h.x - 10, 2.2, h.z + 12], [h.x, 3, h.z], 46), k(sc.dur, [h.x - 12, 2.6, h.z + 9], [h.x, 3.2, h.z], 46)], lt); } });
  sc3({ id: 'utuh', text: 'Rumahnya *nggak dibongkar*. Satu rumah kayu, diangkat *ramai-ramai*.',
    world(W, lt, tg, sc, cam) { const kk = 0.33 + 0.08 * clamp(lt / sc.dur); W.preset('angkat', lt, tg, { k: kk, lift: 1 }); const h = H(W, kk); W.focus(h.x, h.z, 25); W.cam(cam, [k(0, [h.x + 8.5, 1.3, h.z + 2], [h.x, 2.4, h.z], 50), k(sc.dur, [h.x + 7.5, 1.2, h.z - 2], [h.x, 2.6, h.z], 50)], lt); } });
  sc3({ id: 'pasak', text: 'Kok bisa? Rumah panggung Bugis dirakit dari *tiang dan balok kayu*, disambung pakai *pasak*.',
    world(W, lt, tg, sc, cam) { W.preset('angkat', lt, tg, { k: 0, lift: 0, walking: false, leader: false, empty: true }); W.preset('kampung', lt, tg); const h = H(W, 0); W.focus(h.x, h.z, 25); W.cam(cam, [k(0, [h.x - 3, 3.6, h.z + 9], [h.x, 2.4, h.z], 46), k(sc.dur, [h.x - 5.5, 3.4, h.z + 7], [h.x, 2.4, h.z], 46)], lt); } });
  sc3({ id: 'kerangka', text: 'Jadi dia kayak satu kerangka utuh. Bisa diangkat *sekaligus*.',
    world(W, lt, tg, sc, cam) { W.preset('angkat', lt, tg, { k: 0, lift: 0, walking: false, leader: false }); W.preset('kampung', lt, tg); const h = H(W, 0), a = lt * 0.25; W.focus(h.x, h.z, 25); W.cam(cam, [k(0, [h.x + Math.cos(a) * 14, 6, h.z + Math.sin(a) * 14], [h.x, 3, h.z], 46), k(sc.dur, [h.x + Math.cos(a + 0.6) * 14, 6.5, h.z + Math.sin(a + 0.6) * 14], [h.x, 3, h.z], 46)], 0); } });
  sc3({ id: 'bambu', text: 'Pertama, bambu-bambu panjang diikat ke tiang rumah. Itu *pegangannya*.',
    world(W, lt, tg, sc, cam) { W.preset('angkat', lt, tg, { k: 0, lift: 0, walking: false, leader: false }); const h = H(W, 0); W.focus(h.x, h.z, 20); W.cam(cam, [k(0, [h.x + 6.5, 1.5, h.z + 4.5], [h.x + 4, 1.6, h.z + 1], 50), k(sc.dur, [h.x + 7, 1.6, h.z + 3], [h.x + 4, 1.7, h.z + 0.5], 48)], lt); } });
  sc3({ id: 'warga', text: 'Terus warga sekampung datang. *Puluhan*, kadang sampai *ratusan* orang.',
    world(W, lt, tg, sc, cam) { W.preset('angkat', lt, tg, { k: 0, lift: 0, walking: false }); W.preset('kampung', lt, tg); const h = H(W, 0); W.focus(h.x, h.z, 35); W.cam(cam, [k(0, [h.x - 18, 9, h.z + 16], [h.x, 1.5, h.z], 46), k(sc.dur, [h.x - 22, 12, h.z + 20], [h.x, 1.5, h.z], 46)], lt); } });
  sc3({ id: 'gratis', text: 'Nggak ada yang dibayar. Ini murni *gotong royong*.',
    world(W, lt, tg, sc, cam) { W.preset('angkat', lt, tg, { k: 0, lift: 0, walking: false }); const h = H(W, 0); W.focus(h.x, h.z, 25); W.cam(cam, [k(0, [h.x - 9, 1.7, h.z - 1], [h.x - 4, 1.8, h.z], 46), k(sc.dur, [h.x - 9.5, 1.7, h.z - 2.5], [h.x - 4, 1.8, h.z], 46)], lt); } });
  sc3({ id: 'aba', text: 'Satu orang kasih *aba-aba*…',
    world(W, lt, tg, sc, cam) { W.preset('angkat', lt, tg, { k: 0, lift: 0, walking: false, shout: lt > sc.wt('aba') - 0.1 ? 'ANGKAT!' : null }); const h = H(W, 0); W.focus(h.x, h.z, 25); W.cam(cam, [k(0, [h.x - 11, 1.8, h.z + 5], [h.x - 7.5, 1.9, h.z + 2], 40), k(sc.dur, [h.x - 10.5, 1.8, h.z + 4.4], [h.x - 7.5, 1.9, h.z + 2], 38)], lt); } });
  sc3({ id: 'naik', text: '…dan rumahnya *naik*!',
    world(W, lt, tg, sc, cam) { const lf = ease.outBack(seg(lt, sc.wt('naik') - 0.2, sc.wt('naik') + 0.4)); W.preset('angkat', lt, tg, { k: 0, lift: lf, walking: false }); const h = H(W, 0); W.focus(h.x, h.z, 25); W.cam(cam, [k(0, [h.x + 12, 2.0, h.z + 9], [h.x, 3, h.z], 46), k(sc.dur, [h.x + 11, 1.6, h.z + 8], [h.x, 3.6, h.z], 48)], lt); } });
  sc3({ id: 'lipan', text: 'Puluhan pasang kaki melangkah barengan, kayak *lipan raksasa*.',
    world(W, lt, tg, sc, cam) { const kk = 0.02 + 0.06 * clamp(lt / sc.dur); W.preset('angkat', lt, tg, { k: kk, lift: 1 }); const h = H(W, kk); W.focus(h.x, h.z, 25); W.cam(cam, [k(0, [h.x + 1, 0.9, h.z + 9], [h.x, 1.0, h.z], 52), k(sc.dur, [h.x - 2, 0.9, h.z + 8.5], [h.x, 1.1, h.z], 52)], lt); } });
  sc3({ id: 'jalan', text: 'Pelan-pelan, rumah itu *jalan* nyeberangin kampung ke lahan barunya.',
    world(W, lt, tg, sc, cam) { const kk = 0.02 + 0.5 * ease.inOut(clamp(lt / sc.dur)); W.preset('angkat', lt, tg, { k: kk, lift: 1 }); W.preset('kampung', lt, tg); const h = H(W, kk); W.focus(h.x, h.z, 35); W.cam(cam, [k(0, [h.x + 2, 14, h.z - 26], [h.x, 2, h.z], 46), k(sc.dur, [h.x + 6, 10, h.z - 20], [h.x, 2.5, h.z], 46)], 0); } });
  sc3({ id: 'dorong', text: 'Kalau jaraknya deket, kadang rumahnya cukup *didorong*.',
    world(W, lt, tg, sc, cam) { const kk = 0.5 + 0.04 * clamp(lt / sc.dur); W.preset('angkat', lt, tg, { k: kk, lift: 1 }); W.preset('kampung', lt, tg); const h = H(W, kk); W.focus(h.x, h.z, 35); W.cam(cam, [k(0, [h.x - 20, 6, h.z + 4], [h.x, 2.5, h.z], 46), k(sc.dur, [h.x - 18, 5, h.z + 8], [h.x, 2.5, h.z], 46)], lt); } });
  sc3({ id: 'masak', text: 'Sementara itu, ibu-ibu sibuk masak buat *semua yang bantu*.',
    world(W, lt, tg, sc, cam) { const kk = 0.55; W.preset('angkat', lt, tg, { k: kk, lift: 1 }); W.focus(-10, 31, 20); W.cam(cam, [k(0, [-3, 2.2, 36], [-10, 1.3, 30.5], 46), k(sc.dur, [-2.5, 2.0, 35], [-10, 1.3, 30.5], 44)], lt); } });
  sc3({ id: 'kenapa', text: 'Kenapa repot-repot? Biasanya karena *tanahnya dijual*, atau pemiliknya mau pindah ke lahan lain.',
    world(W, lt, tg, sc, cam) { const kk = 0.6 + 0.12 * clamp(lt / sc.dur); W.preset('angkat', lt, tg, { k: kk, lift: 1 }); W.preset('kampung', lt, tg); const h = H(W, kk); W.focus(h.x, h.z, 35); W.cam(cam, [k(0, [h.x + 3, 9, h.z - 19], [h.x, 2.5, h.z], 46), k(sc.dur, [h.x + 6, 8, h.z - 17], [h.x, 2.5, h.z], 46)], lt); } });
  sc3({ id: 'hormat', text: 'Tapi lebih dari itu, mindahin rumah utuh dianggap cara *menghormati* nilai budaya dan spiritual rumah adat.',
    world(W, lt, tg, sc, cam) { const kk = 0.72 + 0.14 * clamp(lt / sc.dur); W.preset('angkat', lt, tg, { k: kk, lift: 1 }); W.preset('kampung', lt, tg); const h = H(W, kk); W.focus(h.x, h.z, 35); W.cam(cam, [k(0, [h.x + 7, 5.5, h.z + 12], [h.x, 3, h.z], 48), k(sc.dur, [h.x + 5, 4.8, h.z + 10], [h.x, 3.2, h.z], 48)], lt); } });
  sc3({ id: 'daerah', text: "Di Barru namanya *Marakka' Bola*. Di Bone, *Masoppo Bola*.", say: 'Di Barru namanya Marakka Bola. Di Bone, Masoppo Bola.',
    world(W, lt, tg, sc, cam) { const kk = 0.88; W.preset('angkat', lt, tg, { k: kk, lift: 1, walking: false }); W.preset('kampung', lt, tg); const h = H(W, kk); W.focus(h.x, h.z, 45); W.cam(cam, [k(0, [h.x + 30, 30, h.z + 30], [h.x, 0, h.z], 46), k(sc.dur, [h.x + 26, 26, h.z + 26], [h.x, 0, h.z], 46)], lt); },
    overlay(ctx, lt) { root.C3D.card(ctx, lt, [['Barru', "Marakka' Bola"], ['Bone', 'Masoppo Bola'], ['Umum', 'Mappalette Bola']], { title: 'SATU TRADISI, BANYAK NAMA' }); } });
  sc3({ id: 'turun', text: 'Sampai di tempat baru, rumahnya diturunin *pelan-pelan*.',
    world(W, lt, tg, sc, cam) { const lf = 1 - ease.inOut(seg(lt, 0.3, sc.dur * 0.8)); W.preset('angkat', lt, tg, { k: 1, lift: lf, walking: false }); const h = H(W, 1); W.focus(h.x, h.z, 25); W.cam(cam, [k(0, [h.x + 10, 2.0, h.z - 8], [h.x, 2.6, h.z], 46), k(sc.dur, [h.x + 9, 1.8, h.z - 7], [h.x, 2.4, h.z], 46)], lt); } });
  sc3({ id: 'kota', text: 'Coba bayangin di kota: mau pindahan, *ngundang satu RT* buat ngangkat rumah.', say: 'Coba bayangin di kota: mau pindahan, ngundang satu er te buat ngangkat rumah.',
    world(W, lt, tg, sc, cam) { W.preset('angkat', lt, tg, { k: 1, lift: 0, walking: false }); W.preset('kampung', lt, tg); const h = H(W, 1); W.focus(h.x, h.z, 30); W.cam(cam, [k(0, [h.x - 9, 2.0, h.z - 4], [h.x - 3, 1.8, h.z], 46), k(sc.dur, [h.x - 10, 2.0, h.z - 6], [h.x - 3, 1.8, h.z], 46)], lt); } });
  sc3({ id: 'punch', text: 'Jadi di sini, pindahan itu bukan urusan satu keluarga. Tapi urusan *satu kampung*.',
    world(W, lt, tg, sc, cam) { W.preset('angkat', lt, tg, { k: 1, lift: 0, walking: false, shout: lt > sc.wt('satu') ? 'HOREE!' : null }); W.preset('kampung', lt, tg); const h = H(W, 1); W.focus(h.x, h.z, 45); W.cam(cam, [k(0, [h.x + 9, 2.2, h.z + 10], [h.x, 2.4, h.z], 46), k(sc.dur, [h.x + 34, 26, h.z + 36], [h.x, 1, h.z], 48)], lt); } });

  S.sfx = [
    { scene: 'hook', at: 0, type: 'chatter', gain: 0.5 }, { scene: 'nama', word: 'mappalette', type: 'chime', gain: 0.5 }, { scene: 'utuh', at: 0.1, type: 'steps', dur: 3, gain: 0.6 },
    { scene: 'pasak', word: 'pasak', type: 'click', gain: 0.6 }, { scene: 'bambu', word: 'pegangannya', type: 'pop' }, { scene: 'warga', at: 0, type: 'chatter', gain: 0.6 },
    { scene: 'aba', word: 'aba', type: 'whistle', gain: 0.6 }, { scene: 'naik', word: 'naik', type: 'boom', gain: 0.6 }, { scene: 'naik', word: 'naik', type: 'chatter', gain: 0.7 },
    { scene: 'jalan', at: 0, type: 'steps', dur: 5, gain: 0.7 }, { scene: 'masak', at: 0, type: 'pour', gain: 0.5 }, { scene: 'lipan', at: 0, type: 'steps', dur: 3, gain: 0.8 }, { scene: 'kota', word: 'ngundang', type: 'boing', gain: 0.4 }, { scene: 'turun', word: 'pelan', type: 'thump', gain: 0.5 }, { scene: 'punch', word: 'satu', type: 'chatter', gain: 0.7 },
  ];
  S.music.mood = { hook: 'light', nama: 'light', utuh: 'light', pasak: 'calm', kerangka: 'calm', bambu: 'light', warga: 'light', gratis: 'light', aba: 'tense', naik: 'action', jalan: 'action', lipan: 'action', dorong: 'light', kota: 'light', masak: 'light', kenapa: 'calm', hormat: 'calm', daerah: 'light', turun: 'calm', punch: 'light' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
