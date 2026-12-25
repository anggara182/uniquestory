/* =========================================================================
 * stories/pulo-id.js — "Habis Nikah, Pergi" (format v4, series "Aturan Nusantara" #2: Kampung Pulo, Garut)
 * Pictures: ink/worlds/pulo.js (one function per scene id). This file = words, timing, sound.
 * Facts (checked 2026-12-25):
 *   6 houses + 1 mosque, number fixed; one household per house; married children leave within ±2 weeks and may return
 *     when the parents have died ("ngaplus"); houses pass to a daughter: Fitriani e.a. 2025 (Jurnal Jamasan 1(1)),
 *     Syukur 2016 (Sasdaya UGM 1(1)), Emilda & Rohaeni 2019 (Jurnal Atrat V7/N3).
 *   23 residents in 2019 and 5 of 6 houses no longer in the original materials: Atrat 2019.
 *   Arif Muhammad: Mataram soldier under Sultan Agung, attack on the VOC in Batavia (1628-29) failed, ashamed / afraid to
 *     go home, stayed and taught Islam; 6 daughters + 1 son; the son died in a storm during his circumcision parade
 *     (local tradition, hence "menurut cerita"); taboos on big gongs, jure (palanquin-shaped) roofs, four-legged
 *     livestock; cats are the exception: Syukur 2016, Jamasan 2025.
 *   Not used (sources differ): whether only sons or every married child must go. Script says "yang udah nikah".
 * ========================================================================= */
(function (root) {
  'use strict';
  const S = {
    ...root.STYLE.base(), id: 'pulo-id', lang: 'id', title: 'Habis Nikah, Cuma Dikasih Dua Minggu',
    packs: [], voMode: 'continuous', vo: root.VO && root.VO['pulo-id'],
    world3d: { engine: 'ink', world: 'pulo' },
    caption: { mode: 'phrase', size: 66, y: 0.745, lead: 0.1, chunk: 6, chunkChars: 30, weight: 800 },
    transition: { type: 'cut' }, fadeIn: 0, fadeOut: 0, vignette: 0,
    pacing: { voOffset: 0.0, cutLead: 0.1, endTail: 0.45 },
  };
  S.post = { line: 'Kampung Pulo di Garut dari dulu cuma enam rumah. Kalau kampung kamu punya aturan begini, kamu tim pamitan atau tim betah?', tags: ['#kampungpulo', '#garut', '#situcangkuang'] };
  S.hype = { ...root.STYLE.hype, tempo: 1.15, chars: 0 };
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0 };
  const W = (id, text, o = {}) => S.scenes.push({ id, text, draw: (ctx, lt, p, sc) => root.W3D && root.W3D.draw(ctx, sc, lt), ...o });

  W('hook', 'Di kampung ini, habis nikah, kamu dikasih waktu paling lama *dua minggu*. Buat *pergi*.');
  W('bukan', 'Bukan diusir. Rumahnya emang cuma *enam*.');
  W('nama', 'Namanya Kampung *Pulo*, di tengah danau, di Garut, Jawa Barat.');
  W('jumlah', 'Enam rumah, satu masjid. Nggak boleh *nambah*, nggak boleh *kurang*.');
  W('jiwa', 'Tahun dua ribu sembilan belas, penduduknya cuma dua puluh tiga orang.');
  W('kelas', 'Masih kalah rame sama satu *kelas* di sekolah kamu.');
  W('perang', 'Ceritanya mulai hampir empat ratus tahun lalu. Arif Muhammad, prajurit *Mataram*, ikut nyerang Belanda di Batavia. Dan *kalah*.');
  W('malu', 'Mau pulang, *malu*. Takut juga sama *rajanya*.');
  W('netap', 'Jadi dia nggak pulang. Dia *netap* di sini, dan ngajarin Islam.');
  W('anak', 'Anaknya tujuh. Enam perempuan, satu laki-laki. Enam rumah ini, buat enam anak *perempuannya*.');
  W('arak', 'Nah, yang laki-laki mau disunat. Diarak naik tandu, diiringi *gong* gede.');
  W('badai', 'Menurut cerita, tiba-tiba *badai* dateng. Tandunya kebawa angin.');
  W('jatuh', 'Anak itu jatuh, dan meninggal.');
  W('masjid', 'Masjid kecil ini, jadi *lambangnya*.');
  W('gong', 'Sejak itu, di sini gong *dilarang*.');
  W('atap', 'Atap yang mirip tandu, *dilarang*.');
  W('ternak', 'Kambing sama sapi, juga *dilarang*. Kucing? *Boleh*.');
  W('satu', 'Dan satu rumah, cuma boleh satu *keluarga*. Makanya yang udah nikah harus *keluar*.');
  W('balik', 'Baru boleh balik kalau orang tuanya udah nggak ada. Dan yang dapet rumahnya, anak *perempuan*.');
  W('ubah', 'Di sekelilingnya, semua berubah. Ada rumah yang udah direnovasi juga. Tapi jumlahnya? Tetap *enam*.');
  W('lain', 'Di tempat lain, tiap ada yang nikah, kampungnya makin *rame*.');
  W('akhir', 'Di sini, tiap ada yang nikah, malah *pamitan*.');

  const c = (scene, word, type, gain, o = {}) => ({ scene, word, type, gain, ...o });
  S.sfx = [c('hook', 'dua', 'pop', 0.5), c('hook', 'pergi', 'thump', 0.55), c('bukan', 'enam', 'pops', 0.5, { dur: 0.8, offset: -0.2 }), c('nama', 'Pulo', 'thump', 0.6), c('nama', 'danau', 'waves', 0.35, { dur: 3 }), c('jumlah', 'nambah', 'pop', 0.5, { offset: -0.35 }), c('jumlah', 'nambah', 'slideDown', 0.35, { offset: 0.25 }), c('jumlah', 'kurang', 'boing', 0.4), c('jiwa', 'penduduknya', 'pops', 0.45, { dur: 1 }), c('kelas', 'kelas', 'scamper', 0.5, { dur: 1.1 }),
    c('perang', 'nyerang', 'boom', 0.5), c('perang', 'Belanda', 'boom', 0.45), c('perang', 'kalah', 'powerdown', 0.4), c('malu', 'rajanya', 'bang', 0.4), c('netap', 'netap', 'thump', 0.45), c('anak', 'Enam', 'pops', 0.5, { dur: 0.9 }), c('arak', 'gong', 'gong', 0.55), c('badai', 'badai', 'rumble', 0.7), c('badai', 'Tandunya', 'whoosh', 0.55), c('jatuh', 'jatuh', 'thump', 0.35),
    c('gong', 'gong', 'gong', 0.3, { offset: -0.1 }), c('gong', 'dilarang', 'click', 0.5), c('atap', 'mirip', 'pop', 0.4), c('atap', 'dilarang', 'slideDown', 0.4), c('ternak', 'dilarang', 'bang', 0.35), c('ternak', 'Boleh', 'chime', 0.45), c('satu', 'keluar', 'slideUp', 0.35, { n: 1 }), c('balik', 'perempuan', 'chime', 0.45), c('ubah', 'sekelilingnya', 'pops', 0.55, { dur: 2.8 }), c('ubah', 'enam', 'thump', 0.55), c('lain', 'rame', 'pops', 0.5, { dur: 1, offset: -0.4 }), c('akhir', 'pamitan', 'waves', 0.45, { dur: 2 }), c('akhir', 'pamitan', 'chime', 0.45)];
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
