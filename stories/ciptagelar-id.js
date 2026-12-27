/* =========================================================================
 * stories/ciptagelar-id.js — "Stok Beras 95 Tahun, Nggak Boleh Dijual" (format v4, series "Aturan Nusantara")
 * Pictures: ink/worlds/ciptagelar.js (one function per scene id). This file = words and sound.
 * Facts (checked 2026-12-27):
 *   Kasepuhan Ciptagelar, Sukabumi (Halimun). Reserve said to last 95 years, about 8,000 leuit: merdeka.com, telisik.id, GNFI 2023 quoting Abah Ugi (community's own
 *     estimate, hence "hitungan mereka"). No sale of rice in any form, no electric rice cooker; "menjual padi sama saja dengan menjual nyawa"; money runs out, grain
 *     keeps for years: Tribun Jabar 14 Jan 2022, detikJabar d-6123621. Planted once a year by the stars, no tractor, no chemical fertiliser: Wikipedia, jurnal Nalar.
 *   Leuit Si Jimat lends rice to those in need: jurnal Nalar. CIGA TV since 2008, villagers are the crew; micro-hydro power: liputan6, merdeka, Mongabay 2020. Since 1368: same.
 * ========================================================================= */
(function (root) {
  'use strict';
  root.STYLE.aturan({
    id: 'ciptagelar-id', world: 'ciptagelar', music: 'curious', title: 'Stok Beras 95 Tahun, Nggak Boleh Dijual',
    post: { line: 'Kampung Ciptagelar punya cadangan padi yang katanya cukup 95 tahun, tapi pantang dijual. Beras di rumah kamu cukup buat berapa hari?', tags: ['#ciptagelar', '#sukabumi', '#kampungadat'] },
    lines: [
      ['hook', 'Kampung ini punya stok beras, buat *sembilan puluh lima* tahun. Tapi dijual sebutir pun, *nggak boleh*.'],
      ['nama', 'Namanya *Ciptagelar*. Di pegunungan Halimun, *Sukabumi*.'],
      ['leuit', 'Padinya disimpen di lumbung, namanya *leuit*. Jumlahnya, katanya sampai *delapan ribu*.'],
      ['hitung', 'Jadi kalau mulai hari ini mereka berhenti panen, menurut hitungan mereka, berasnya baru abis tahun *dua ribu seratus dua puluh satu*.'],
      ['kenapa', 'Kenapa nggak dijual aja? Katanya padi itu *kehidupan*. Jual padi, sama aja jual *nyawa*.'],
      ['abah', 'Pemimpinnya, Abah Ugi, punya alasan yang lebih simpel. Duit, cepet *abis*. Padi di lumbung, *awet*.'],
      ['jimat', 'Ada yang kekurangan? Boleh *pinjem*. Ada lumbung bersama, namanya Si *Jimat*.'],
      ['tanam', 'Nanemnya, cuma setahun *sekali*. Waktunya, dibaca dari *bintang*.'],
      ['traktor', 'Traktor? Nggak boleh. Pupuk *kimia*? Nggak boleh. Penanak nasi *listrik*? Itu juga, nggak boleh.'],
      ['gelap', 'Kamu pasti ngebayangin kampungnya *gelap* gulita.'],
      ['listrik', 'Salah. Listriknya bikin sendiri, dari *sungai*.'],
      ['tv', 'Mereka malah punya *stasiun TV* sendiri. Dari dua ribu delapan. Kameramennya, ya warganya.'],
      ['tungku', 'Jadi di sini, nonton TV boleh. Main HP *boleh*. Tapi nasinya, tetep dimasak di *tungku*.'],
      ['umur', 'Katanya udah begini dari tahun seribu tiga ratus enam puluh *delapan*.'],
      ['kita', 'Kita, harga beras naik dikit, langsung *panik*.'],
      ['akhir', 'Mereka? Baru panik *sembilan puluh lima* tahun lagi.'],
    ],
    sfx: [
      ['hook', 'sembilan', 'pops', 0.5, { dur: 1.1 }],
      ['hook', 'nggak', 'bang', 0.45],
      ['nama', 'Ciptagelar', 'thump', 0.5],
      ['leuit', 'leuit', 'pop', 0.45],
      ['leuit', 'delapan', 'pops', 0.5, { dur: 1.1 }],
      ['hitung', 'seratus', 'tick', 0.45],
      ['kenapa', 'nyawa', 'thump', 0.4],
      ['abah', 'abis', 'whoosh', 0.4],
      ['abah', 'awet', 'chime', 0.4],
      ['jimat', 'Jimat', 'chime', 0.45],
      ['tanam', 'sekali', 'click', 0.4],
      ['tanam', 'bintang', 'chime', 0.45],
      ['traktor', 'Traktor', 'bang', 0.35],
      ['traktor', 'kimia', 'bang', 0.35],
      ['traktor', 'listrik', 'bang', 0.4],
      ['gelap', 'gelap', 'powerdown', 0.45],
      ['listrik', 'Salah', 'click', 0.5],
      ['listrik', 'sungai', 'waves', 0.4, { dur: 2 }],
      ['tv', 'stasiun', 'pop', 0.45],
      ['tungku', 'tungku', 'swell', 0.35],
      ['umur', 'seribu', 'gong', 0.35],
      ['kita', 'panik', 'scamper', 0.5],
      ['akhir', 'sembilan', 'chime', 0.45],
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
