/* =========================================================================
 * stories/golan-id.js — "Dua Desa yang Nggak Boleh Nikah" (format v4, series "Aturan Nusantara")
 * Pictures: ink/worlds/golan.js (one function per scene id). This file = words and sound.
 * Facts (checked 2026-12-27):
 *   Marriage ban between Golan and Mirah (dusun Mirah, desa Nambangrejo), Kec. Sukorejo, Ponorogo; people do not dare to marry; under Islamic law they may:
 *     Hasim 2017 (skripsi UIN Sunan Kalijaga, digilib 28440). Goods must not be mixed; Golan no straw roofs, Mirah no soybeans; legend (cockfight,
 *     kitchen, two conditions, crocodiles lined up, sacks that walk by themselves, straw, oath): GNFI (Kisah Cinta Tragis…). Names differ per version, so
 *     only Joko Lancur is named. Food that would not cook / motorbike that could not be opened: Sudirman, detikJatim 23 Jan 2022.
 *   The lover's death is told softly on purpose.
 * ========================================================================= */
(function (root) {
  'use strict';
  root.STYLE.aturan({
    id: 'golan-id', world: 'golan', music: 'mystery', title: 'Dua Desa yang Nggak Boleh Nikah',
    post: { line: 'Golan dan Mirah di Ponorogo, tetanggaan tapi nggak boleh besanan. Ada yang dari Ponorogo? Kamu Golan atau Mirah?', tags: ['#ponorogo', '#golanmirah', '#ceritarakyat'] },
    lines: [
      ['hook', 'Dua desa ini *tetanggaan*. Tapi warganya nggak boleh *nikah* satu sama lain.'],
      ['barang', 'Bukan cuma orangnya. *Barangnya* aja, nggak boleh dicampur.'],
      ['nama', 'Namanya *Golan*, dan *Mirah*. Di Ponorogo, Jawa Timur.'],
      ['adu', 'Menurut cerita, semuanya gara-gara *ayam*. Joko Lancur, anak tokoh Golan, nonton adu ayam di Mirah.'],
      ['kabur', 'Ayamnya kalah, terus kabur. Masuk ke *dapur* orang.'],
      ['gadis', 'Di dapur itu, ada seorang gadis. Ayamnya ketangkep. *Hatinya* yang nggak balik.'],
      ['lamar', 'Bapaknya dateng ngelamar. Bapak si gadis nggak setuju. Jadi dia ngasih dua *syarat*, yang mustahil.'],
      ['syarat', 'Satu. Sawah Mirah harus keairan, di musim *kemarau*.'],
      ['buaya', 'Katanya, buaya sampai disuruh *baris*, buat ngebendung airnya. Lolos.'],
      ['jalan', 'Dua. Padi sama kedelai, harus *jalan* sendiri dari Golan ke Mirah.'],
      ['karung', 'Dan karungnya, beneran *jalan*.'],
      ['jerami', 'Tapi pas dibuka, isinya cuma *jerami*. Lamaran *ditolak*.'],
      ['duka', 'Si gadis patah hati, sampai meninggal. Nggak lama, Joko Lancur *nyusul*.'],
      ['sumpah', 'Bapaknya marah, dan *bersumpah*. Golan sama Mirah, nggak boleh bersatu. Sampai anak cucu.'],
      ['pantang', 'Sejak itu, orang Golan pantang pakai atap jerami. Orang Mirah, pantang nanem *kedelai*.'],
      ['masak', 'Warga sana masih punya ceritanya. Pernah ada hajatan di Golan, masakannya nggak *mateng-mateng*.'],
      ['tamu', 'Ternyata, ada tamu dari *Mirah*. Tamunya pulang. Baru *mateng*.'],
      ['jujur', 'Padahal secara agama, kata peneliti, mereka *boleh* nikah. Tapi sampai sekarang, banyak yang tetep nggak *berani*.'],
      ['akhir', 'Jadi kalau kamu naksir orang Ponorogo, jangan tanya zodiaknya. Tanya dulu. Golan, apa *Mirah*?'],
    ],
    sfx: [
      ['hook', 'tetanggaan', 'pop', 0.45],
      ['hook', 'nikah', 'bang', 0.45],
      ['barang', 'Barangnya', 'click', 0.5],
      ['nama', 'Golan', 'thump', 0.5],
      ['nama', 'Mirah', 'thump', 0.5],
      ['adu', 'ayam', 'scamper', 0.45],
      ['kabur', 'kabur', 'scamper', 0.5],
      ['gadis', 'Hatinya', 'chime', 0.45],
      ['lamar', 'syarat', 'gong', 0.35],
      ['syarat', 'kemarau', 'cicada', 0.4],
      ['buaya', 'baris', 'pops', 0.5, { dur: 0.9 }],
      ['buaya', 'Lolos', 'chime', 0.4],
      ['jalan', 'jalan', 'steps', 0.4],
      ['karung', 'jalan', 'steps', 0.5],
      ['jerami', 'jerami', 'slideDown', 0.45],
      ['jerami', 'ditolak', 'bang', 0.5],
      ['duka', 'nyusul', 'powerdown', 0.3],
      ['sumpah', 'bersumpah', 'rumble', 0.6],
      ['pantang', 'atap', 'click', 0.45],
      ['pantang', 'kedelai', 'click', 0.45],
      ['masak', 'mateng', 'tick', 0.4],
      ['tamu', 'Mirah', 'thump', 0.5],
      ['tamu', 'Baru', 'chime', 0.45],
      ['jujur', 'boleh', 'pop', 0.4],
      ['akhir', 'Golan', 'pop', 0.45],
      ['akhir', 'Mirah', 'thump', 0.5],
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
