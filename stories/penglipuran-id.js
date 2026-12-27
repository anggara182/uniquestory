/* =========================================================================
 * stories/penglipuran-id.js — "Poligami di Sini Dikasih Rumah Gratis" (format v4, series "Aturan Nusantara")
 * Pictures: ink/worlds/penglipuran.js (one function per scene id). This file = words and sound.
 * Facts (checked 2026-12-27):
 *   Karang Memadu: fixed plot at the south end of Penglipuran (Bangli, Bali) for whoever breaks the ban on polygamy in the awig-awig; 3 stages
 *     (summoned and told the consequences → villagers build the hut → the family is moved in); shunned, no temple, no village services; lasts until he
 *     ends the polygamy: Sriyani & Pinasti 2022 (Dimensia UNY 11/2). Size 9 x 21 m: ISI Denpasar paper (via search excerpt).
 *   Never occupied up to the study: Kertha Wicaksana (Univ. Warmadewa) 2021. "Karang = tempat, memadu = mendua": Dimensia 2022.
 *   76 house plots + 1 karang memadu: Wikipedia (Penglipuran). No motor vehicles on the main lane, uniform gates (angkul-angkul): Mongabay 2016.
 *   867 polygamy requests granted by religious courts in Indonesia in one year: quoted in Dimensia 2022 (year not repeated in the script).
 * ========================================================================= */
(function (root) {
  'use strict';
  root.STYLE.aturan({
    id: 'penglipuran-id', world: 'penglipuran', music: 'curious', title: 'Poligami di Sini Dikasih Rumah Gratis',
    post: { line: 'Desa Penglipuran di Bali nyediain satu lahan khusus buat yang poligami. Tag temen kamu yang suka bercanda soal nambah istri.', tags: ['#penglipuran', '#bali', '#bangli'] },
    lines: [
      ['hook', 'Di desa ini, kalau kamu poligami, kamu dikasih *rumah*. *Gratis*.'],
      ['tapi', 'Yang bangun, warga sedesa. Buat *ngasingin* kamu.'],
      ['nama', 'Namanya Penglipuran, di Bangli, *Bali*.'],
      ['bersih', 'Gerbang rumahnya seragam semua. Motor nggak boleh lewat. Bersihnya sampai terkenal ke luar negeri.'],
      ['petak', 'Di sini ada tujuh puluh enam pekarangan buat warga. Sama satu lagi, di pojok *selatan*. *Kosong*.'],
      ['papan', 'Namanya Karang *Memadu*. Karang artinya tempat. Memadu, artinya *mendua*.'],
      ['luas', 'Luasnya sembilan kali dua puluh satu meter. Lebih gede dikit dari lapangan *voli*.'],
      ['panggil', 'Aturannya begini. Ada suami yang mau nambah istri? Dia *dipanggil* dulu. Dijelasin semua akibatnya.'],
      ['gubuk', 'Masih ngotot? Oke. Warga gotong royong, bikinin dia *gubuk*.'],
      ['pindah', 'Terus dia sama istri-istrinya, *pindah* ke situ.'],
      ['sanksi', 'Habis itu, dia *dikucilin*. Nggak boleh masuk pura. Nggak dapet layanan apa pun dari desa.'],
      ['sampai', 'Sampai kapan? Sampai dia *mutusin* poligaminya.'],
      ['hitung', 'Terus, udah berapa orang yang pernah tinggal di situ?'],
      ['nol', '*Nol*.'],
      ['riset', 'Sampai diteliti tahun dua ribu dua puluh satu, belum pernah ada yang *nempatin*.'],
      ['banding', 'Padahal di Indonesia, dalam setahun, pengadilan agama pernah ngizinin delapan ratus enam puluh tujuh *poligami*.'],
      ['mungkin', 'Jadi hukumannya nggak pernah kepake. Bukan karena orang lupa. Tapi karena semua orang *lewat* situ tiap hari, dan *inget*.'],
      ['akhir', 'Satu-satunya rumah gratis di desa ini. Dan nggak ada satu pun suami yang *berani* minta.'],
    ],
    sfx: [
      ['hook', 'rumah', 'pop', 0.5],
      ['hook', 'Gratis', 'chime', 0.45],
      ['tapi', 'ngasingin', 'thump', 0.55],
      ['nama', 'Penglipuran', 'thump', 0.5],
      ['bersih', 'Motor', 'screech', 0.3],
      ['petak', 'tujuh', 'pops', 0.5, { dur: 1.4 }],
      ['petak', 'Kosong', 'creak', 0.45],
      ['papan', 'Memadu', 'thump', 0.5],
      ['luas', 'voli', 'whistle', 0.35],
      ['panggil', 'dipanggil', 'gong', 0.35],
      ['gubuk', 'gotong', 'clacks', 0.5],
      ['pindah', 'pindah', 'steps', 0.45],
      ['sanksi', 'dikucilin', 'slideDown', 0.4],
      ['sanksi', 'pura', 'click', 0.5],
      ['sampai', 'mutusin', 'zip', 0.4],
      ['nol', 'Nol', 'bang', 0.55],
      ['banding', 'delapan', 'pops', 0.5, { dur: 1.6 }],
      ['mungkin', 'lewat', 'steps', 0.35],
      ['akhir', 'berani', 'chime', 0.4],
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
