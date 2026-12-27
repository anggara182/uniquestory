/* =========================================================================
 * stories/tenganan-id.js — "Durian Sendiri, Nggak Boleh Dipetik" (format v4, series "Aturan Nusantara")
 * Pictures: ink/worlds/tenganan.js (one function per scene id). This file = words and sound.
 * Facts (checked 2026-12-27):
 *   Tenganan Pegringsingan, Karangasem, Bali. Durian, kemiri, pangi, tehep may not be picked, also on one's own land; fallen fruit may be taken by any villager;
 *     outsiders only eat it on the spot; fine 10 catu ≈ 25 kg of rice; "bentuk pemerataan"; no land sale to outsiders: detikBali d-6390624, Bali Express, Sarad Bali.
 *   Huts under the trees in the durian season (Dec–Feb): Sarad Bali; children and teenagers sleep in the forest: Mongabay 13 Jul 2016.
 *   Tree felling only after a village meeting: Sarad Bali, Mongabay. Awig-awig 61 articles, rewritten in 1842: Epistema Institute. Customary forest decree 2019 (SK 1546).
 *   Legend: land given by Indra, bounds marked with parts of his horse: Mongabay 2016.
 * ========================================================================= */
(function (root) {
  'use strict';
  root.STYLE.aturan({
    id: 'tenganan-id', world: 'tenganan', music: 'curious', title: 'Durian Sendiri, Nggak Boleh Dipetik',
    post: { line: 'Di Tenganan, durian di tanah sendiri pun nggak boleh dipetik. Kamu tahan berapa jam nungguin durian jatuh?', tags: ['#tenganan', '#bali', '#durian'] },
    lines: [
      ['hook', 'Kamu nanem durian di tanah kamu sendiri. Buahnya mateng. Tapi kamu, nggak boleh *metik*.'],
      ['jatuh', 'Harus nunggu dia *jatuh*. Dan pas jatuh? Warga mana pun yang nemu, boleh *ambil*.'],
      ['nama', 'Namanya desa *Tenganan* Pegringsingan, di Karangasem, *Bali*.'],
      ['buah', 'Yang nggak boleh dipetik ada empat. *Durian*, kemiri, pangi, sama tehep.'],
      ['denda', 'Nekat metik? Dendanya, dua puluh lima kilo *beras*.'],
      ['malam', 'Makanya tiap musim durian, warganya bikin *pondok* di bawah pohon. Nginep. Nungguin suara.'],
      ['gedebuk', '*Gedebuk*.'],
      ['lari', 'Nah, di situ. Siapa *cepet*, dia dapet.'],
      ['luar', 'Orang luar juga boleh ngambil yang jatuh. Tapi syaratnya satu. Harus dimakan di *tempat*. Nggak boleh dibawa *pulang*.'],
      ['tiga', 'Jadi kalau kamu nemu tiga, ya abisin *tiga-tiganya*.'],
      ['kenapa', 'Kenapa seribet itu? Biar *rata*. Yang nggak punya pohon, tetep kebagian.'],
      ['pohon', 'Nebang pohon juga nggak bisa sembarangan. Harus lewat *rapat* desa.'],
      ['tanah', 'Tanahnya? Nggak boleh dijual ke orang *luar*.'],
      ['kuda', 'Soalnya menurut cerita, tanah ini hadiah dari Dewa *Indra*. Batas-batasnya, ditandai bagian tubuh *kudanya*.'],
      ['tulis', 'Aturannya ada enam puluh satu pasal. Disalin ulang tahun seribu delapan ratus empat puluh dua, dan masih *dipakai*.'],
      ['hutan', 'Hasilnya, hutannya masih ada. Tahun dua ribu sembilan belas, resmi jadi hutan *adat*.'],
      ['akhir', 'Di tempat lain, dapet durian runtuh itu cuma *peribahasa*. Di sini, itu jadwal *ronda*.'],
    ],
    sfx: [
      ['hook', 'mateng', 'chime', 0.4],
      ['hook', 'metik', 'bang', 0.45],
      ['jatuh', 'jatuh', 'thump', 0.55],
      ['jatuh', 'ambil', 'scamper', 0.45],
      ['nama', 'Tenganan', 'thump', 0.5],
      ['buah', 'Durian', 'pop', 0.45],
      ['buah', 'kemiri', 'pop', 0.4],
      ['buah', 'pangi', 'pop', 0.4],
      ['buah', 'tehep', 'pop', 0.4],
      ['denda', 'beras', 'thump', 0.55],
      ['malam', 'Nginep', 'cicada', 0.45, { dur: 2.5 }],
      ['gedebuk', 'Gedebuk', 'boom', 0.6],
      ['lari', 'cepet', 'scamper', 0.55],
      ['luar', 'tempat', 'click', 0.45],
      ['luar', 'pulang', 'slideDown', 0.4],
      ['tiga', 'tiga', 'pops', 0.45, { dur: 0.8 }],
      ['kenapa', 'rata', 'chime', 0.45],
      ['pohon', 'rapat', 'gong', 0.35],
      ['tanah', 'luar', 'bang', 0.4],
      ['kuda', 'Indra', 'swell', 0.4],
      ['kuda', 'kudanya', 'gallop', 0.45],
      ['tulis', 'enam', 'scratch', 0.45],
      ['hutan', 'adat', 'thump', 0.45],
      ['akhir', 'peribahasa', 'pop', 0.4],
      ['akhir', 'ronda', 'chime', 0.45],
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
