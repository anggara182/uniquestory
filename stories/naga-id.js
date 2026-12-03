/* =========================================================================
 * stories/naga-id.js — "Kampung yang Sengaja Nolak Listrik" (3D, ~90 s) · set desa (sunda)
 * Facts: Kampung Naga (Tasikmalaya, West Java): reached by roughly 400 steps (sources: 439–444). 113 buildings,
 * a number that may not grow (adat + limited land). Uniform houses: bamboo/wood walls, ijuk/palm-fibre roofs, facing
 * north or south. No electricity — residents cite fire danger (wood, bamboo, ijuk) and that it could harm their way of
 * life; they "don't reject progress, as long as it doesn't erase their identity" (Ucu Suherman). Some own phones
 * (2025). Lit by oil lamps at night. A forbidden forest (hutan larangan) is kept across the river.
 * Sources: Mongabay (2020, 2021, 2025), merahputih.com, detik Jabar, GNFI (2025).
 * ========================================================================= */
(function (root) {
  'use strict';
  const { clamp, seg, ease, act } = root.ENG;
  const M = () => root.W3D.mod, k = (t, p, l, f) => root.C3D.k(t, p, l, f);
  const S = {
    ...root.STYLE.base(), id: 'naga-id', lang: 'id', title: 'Kampung yang Sengaja Nolak Listrik',
    packs: ['bean', 'c3d'], voMode: 'continuous', vo: root.VO && root.VO['naga-id'],
    world3d: { set: 'desa', res: 0.667, bloom: 0.34, opts: { style: 'sunda' } },
    caption: { mode: 'swap', size: 78, y: 0.77, lead: 0.13, chunk: 2, chunkChars: 14, stroke: 0.11, weight: 800 },
    transition: { type: 'cut' }, autoWhoosh: false, fadeIn: 0.15, fadeOut: 0.7, vignette: 0.12, pacing: { voOffset: 0.15, cutLead: 0.08, endTail: 1.0 }, light: null,
    post: { tags: ['#kampungnaga', '#tasikmalaya', '#jawabarat', '#kearifanlokal', '#budayasunda'],
      caption: 'Di saat semua orang nggak bisa hidup tanpa colokan, kampung ini sengaja NOLAK listrik ⚡❌\n\nAlasannya masuk akal banget.\n\nFollow untuk kisah unik lainnya 👀\n\n#kampungnaga #tasikmalaya #jawabarat #kearifanlokal #budayasunda #faktaunik #kisahnyata #animasi #edukasi #reels' },
  };
  S.hype = { ...root.STYLE.hype, tempo: 1.0 }; // casual voice at natural pace → ~90 s S.voice = { ...S.voice, speed: 1.15 }; S.music = { ...S.music, ...root.STYLE.music.curious }; S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3 };
  const sc3 = (o) => S.scenes.push({ ...o, draw(ctx, lt, p, sc) { root.W3D.draw(ctx, sc, lt); } });
  const day = (W, lt, tg) => { W.time('day'); W.preset('naga', lt, tg); };

  sc3({ id: 'hook', text: 'Di saat kita nggak bisa hidup tanpa colokan, ada kampung yang *nolak listrik*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(0, 0, 50); W.cam(cam, [k(0, [-60, 52, 70], [0, 0, 0], 46), k(sc.dur, [-48, 42, 58], [0, 0, 0], 46)], lt); } });
  sc3({ id: 'sengaja', text: 'Bukan karena nggak mampu. Mereka *sengaja*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(-5, 10, 30); W.cam(cam, [k(0, [1.5, 2.2, 24], [-7, 2.5, 8], 46), k(sc.dur, [1.0, 2.0, 21], [-7, 2.5, 8], 44)], lt); } });
  sc3({ id: 'nama', text: 'Namanya *Kampung Naga*, di Tasikmalaya, Jawa Barat.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(0, 0, 50); W.cam(cam, [k(0, [60, 30, 70], [0, 0, 0], 46), k(sc.dur, [48, 24, 58], [0, 0, 0], 46)], lt); } });
  sc3({ id: 'tangga', text: 'Mau ke sana? Siap-siap turun sekitar *400 anak tangga*.', say: 'Mau ke sana? Siap-siap turun sekitar empat ratus anak tangga.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(-45, -46, 35); W.cam(cam, [k(0, [-62, 34, -26], [-46, 12, -47], 46), k(sc.dur, [-56, 30, -28], [-42, 9, -47], 46)], lt); } });
  sc3({ id: 'pulang', text: 'Dan pulangnya? Ya *naik lagi*. Lumayan, olahraga gratis.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.preset('naga', lt, tg); W.focus(-50, -46, 35); W.cam(cam, [k(0, [-30, 3, -36], [-60, 14, -48], 48), k(sc.dur, [-32, 4, -34], [-64, 16, -48], 48)], lt); } });
  sc3({ id: 'kembar', text: 'Di bawah, rumahnya *kembar* semua: dinding bambu, atap ijuk, semuanya menghadap *utara atau selatan*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(0, 0, 40); W.cam(cam, [k(0, [-34, 16, 40], [6, 1, -6], 46), k(sc.dur, [-30, 14, 34], [8, 1, -10], 46)], lt); } });
  sc3({ id: 'jumlah', text: 'Jumlah bangunannya *113*. Dan nggak boleh *nambah*.', say: 'Jumlah bangunannya seratus tiga belas. Dan nggak boleh nambah.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(0, 0, 50); W.cam(cam, [k(0, [0, 60, 40], [0, 0, 0], 46), k(sc.dur, [0, 52, 32], [0, 0, 0], 46)], lt); },
    overlay(ctx, lt) { root.C3D.card(ctx, lt, [['Bangunan', '113', 1, '#ffd23f'], ['Boleh nambah?', 'NGGAK', null, '#ff8a76']], { title: 'KAMPUNG NAGA', y0: 330 }); } });
  sc3({ id: 'luar', text: 'Terus kalau ada keluarga baru? Ya, mereka tinggal di *luar kampung*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(-80, 0, 50); W.cam(cam, [k(0, [-40, 20, 30], [-100, 18, 0], 46), k(sc.dur, [-46, 24, 26], [-104, 18, 0], 46)], lt); } });
  sc3({ id: 'kenapa', text: 'Nah, kenapa *nolak listrik*?',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); const { looks } = M(); W.actor('bapak', looks.SUNDA_M[0], -1.5, 9.5, act(lt, [[0, { expr: 'calm' }], [sc.wt('nolak'), { expr: 'smug', armR: 1.4, _d: 0.2 }]]), { h: 1.62 }); W.focus(-2, 9, 20); W.cam(cam, [k(0, [3, 2.0, 14.5], [-1.5, 1.6, 9.5], 40), k(sc.dur, [2.4, 1.9, 13.5], [-1.5, 1.6, 9.5], 38)], lt); } });
  sc3({ id: 'kebakar', text: 'Coba lihat rumahnya. Kayu, bambu, ijuk. Semua *gampang kebakar*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(-1, -12, 20); W.cam(cam, [k(0, [1.0, 3.0, -4.5], [7, 4.2, -14], 46), k(sc.dur, [0.5, 3.6, -5.5], [7, 4.8, -14], 46)], lt); } });
  sc3({ id: 'korslet', text: 'Satu kabel korslet aja, bisa *habis satu kampung*.',
    world(W, lt, tg, sc, cam) { W.time('sepia'); W.preset('naga', lt, tg); W.focus(0, 0, 40); W.cam(cam, [k(0, [30, 16, 34], [0, 2, 0], 46), k(sc.dur, [26, 13, 28], [0, 2, 0], 46)], lt); } });
  sc3({ id: 'adat', text: 'Mereka juga khawatir listrik bawa perubahan yang pelan-pelan *ngikis adat*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(-10, 20, 30); W.cam(cam, [k(0, [-13, 3, 40], [-7, 2, 22], 46), k(sc.dur, [-12.5, 2.6, 36], [-7, 2, 19], 46)], lt); } });
  sc3({ id: 'minyak', text: 'Jadi kalau malam, kampung ini cuma diterangi *lampu minyak*.',
    world(W, lt, tg, sc, cam) { W.time('night'); W.preset('kampung', lt, tg); W.focus(0, 0, 40); W.cam(cam, [k(0, [14, 11, 52], [0, 1, 5], 46), k(sc.dur, [12, 9.5, 46], [0, 1, 5], 46)], lt); } });
  sc3({ id: 'gelap', text: 'Malamnya beneran *gelap*. Cuma bintang, sama nyala api kecil dari rumah-rumah.',
    world(W, lt, tg, sc, cam) { W.time('night'); W.focus(0, 0, 40); W.cam(cam, [k(0, [2, 9, 54], [0, 4, 0], 50), k(sc.dur, [2, 10, 50], [0, 7, -10], 52)], lt); } });
  sc3({ id: 'kontras', text: 'Sementara kota di atas bukit udah *terang benderang*.',
    world(W, lt, tg, sc, cam) { W.time('night'); W.focus(-60, 0, 60); W.cam(cam, [k(0, [30, 12, 30], [-70, 22, 0], 46), k(sc.dur, [26, 14, 26], [-80, 22, 0], 46)], lt); } });
  sc3({ id: 'hp', text: 'Tapi jangan salah, mereka *nggak anti kemajuan*. Sebagian warga udah pegang *HP*.', say: 'Tapi jangan salah, mereka nggak anti kemajuan. Sebagian warga udah pegang ha pe.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); const { looks } = M(); W.actor('pemuda', { ...looks.SUNDA_M[1], robe: '#3a6ab8' }, 0, 14, { expr: 'smile', armR: 2.2, look: 0.3 }, { h: 1.6 }); W.focus(0, 14, 20); W.cam(cam, [k(0, [0.6, 2.0, 19.5], [0, 1.7, 14], 40), k(sc.dur, [0.4, 1.9, 18.5], [0, 1.7, 14], 38)], lt); } });
  sc3({ id: 'prinsip', text: 'Prinsipnya simpel: kemajuan boleh masuk, asal nggak *ngehapus jati diri*.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(0, 0, 45); W.cam(cam, [k(0, [-42, 10, -42], [2, 2, 2], 46), k(sc.dur, [-36, 8.5, -36], [2, 2, 2], 46)], lt); } });
  sc3({ id: 'hutan', text: 'Mereka juga jaga *hutan larangan* di seberang sungai, yang nggak boleh dimasuki sembarangan.',
    world(W, lt, tg, sc, cam) { day(W, lt, tg); W.focus(42, 0, 40); W.cam(cam, [k(0, [28, 3, 20], [60, 8, -10], 46), k(sc.dur, [30, 3.4, 14], [62, 9, -16], 46)], lt); } });
  sc3({ id: 'wisata', text: 'Ironisnya, kampung tanpa listrik ini malah jadi *tujuan wisata* yang didatengin banyak orang.',
    world(W, lt, tg, sc, cam) { W.time('day'); W.preset('naga', lt, tg); W.focus(-30, -40, 40); W.cam(cam, [k(0, [-14, 6, -26], [-40, 8, -46], 46), k(sc.dur, [-16, 7, -24], [-44, 10, -46], 46)], lt); } });
  sc3({ id: 'punch', text: 'Di saat dunia berlomba jadi *terang*, Kampung Naga milih tetap *redup*…',
    world(W, lt, tg, sc, cam) { W.time('night'); W.preset('kampung', lt, tg); W.focus(0, 0, 50); W.cam(cam, [k(0, [20, 8, 34], [0, 1, 0], 46), k(sc.dur, [36, 18, 54], [0, 1, 0], 46)], lt); } });
  sc3({ id: 'bertahan', text: '…dan justru itu yang bikin mereka *bertahan*.',
    world(W, lt, tg, sc, cam) { W.time('night'); W.preset('kampung', lt, tg); W.focus(0, 0, 60); W.cam(cam, [k(0, [36, 18, 54], [0, 1, 0], 46), k(sc.dur, [60, 34, 84], [0, 1, 0], 46)], lt); } });

  S.sfx = [
    { scene: 'hook', word: 'nolak', type: 'powerdown', gain: 0.5 }, { scene: 'nama', at: 0, type: 'cicada', dur: 4, gain: 0.4 }, { scene: 'tangga', at: 0.2, type: 'steps', dur: 3, gain: 0.6 },
    { scene: 'jumlah', word: '113', type: 'pop' }, { scene: 'kenapa', word: 'nolak', type: 'boing', gain: 0.4 }, { scene: 'korslet', word: 'habis', type: 'crumble', gain: 0.5 },
    { scene: 'minyak', at: 0, type: 'cicada', dur: 4, gain: 0.5 }, { scene: 'hp', word: 'hp', type: 'click', gain: 0.6 }, { scene: 'hutan', at: 0, type: 'cicada', dur: 4, gain: 0.4 }, { scene: 'punch', at: 0, type: 'cicada', dur: 5, gain: 0.45 },
  ];
  S.music.mood = { hook: 'light', sengaja: 'light', nama: 'calm', tangga: 'light', kembar: 'calm', jumlah: 'light', luar: 'light', kenapa: 'light', kebakar: 'tense', korslet: 'tense', adat: 'calm', minyak: 'calm', kontras: 'calm', gelap: 'calm', pulang: 'light', wisata: 'light', hp: 'light', prinsip: 'calm', hutan: 'calm', punch: 'calm', bertahan: 'calm' };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
